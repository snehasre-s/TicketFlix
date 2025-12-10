package com.example.ticketflix_backend.services;

import com.example.ticketflix_backend.dtos.request.BookingRequest;
import com.example.ticketflix_backend.dtos.response.BookingResponse;
import com.example.ticketflix_backend.dtos.response.SeatAvailabilityResponse;
import com.example.ticketflix_backend.entities.*;
import com.example.ticketflix_backend.exceptions.ResourceNotFoundException;
import com.example.ticketflix_backend.repositories.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.ticketflix_backend.exceptions.BadRequestException;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final PaymentRepository paymentRepository;
    private final ShowRepository showRepository;
    private final SeatRepository seatRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public SeatAvailabilityResponse getSeatAvailability(Long showId) {
        Show show = showRepository.findById(showId)
                .orElseThrow(() -> new ResourceNotFoundException("Show not found with id: " + showId));

        Screen screen = show.getScreen();
        List<Seat> allSeats = seatRepository.findByScreenIdAndIsActiveTrue(screen.getId());
        List<Long> bookedSeatIds = bookingSeatRepository.findBookedSeatIdsByShow(showId);

        List<SeatAvailabilityResponse.SeatDetail> seatDetails = allSeats.stream()
                .map(seat -> SeatAvailabilityResponse.SeatDetail.builder()
                        .id(seat.getId())
                        .seatRow(seat.getSeatRow())
                        .seatNumber(seat.getSeatNumber())
                        .seatLabel(seat.getSeatLabel())
                        .seatType(seat.getSeatType())
                        .price(seat.getPrice())
                        .isAvailable(!bookedSeatIds.contains(seat.getId()))
                        .isActive(seat.getIsActive())
                        .build())
                .collect(Collectors.toList());

        long bookedCount = seatDetails.stream().filter(s -> !s.getIsAvailable()).count();

        return SeatAvailabilityResponse.builder()
                .screenId(screen.getId())
                .screenName(screen.getName())
                .totalSeats(allSeats.size())
                .availableSeats((int) (allSeats.size() - bookedCount))
                .bookedSeats((int) bookedCount)
                .seats(seatDetails)
                .build();
    }

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        try {

            UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext()
                    .getAuthentication().getPrincipal();
            User user = userRepository.findById(userDetails.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("User not found"));


            Show show = showRepository.findById(request.getShowId())
                    .orElseThrow(() -> new ResourceNotFoundException("Show not found with id: " + request.getShowId()));

            if (!show.isBookable()) {
                throw new BadRequestException("This show is not available for booking");
            }

            List<Seat> seats = seatRepository.findAllById(request.getSeatIds());
            if (seats.size() != request.getSeatIds().size()) {
                throw new BadRequestException("Some seats are invalid");
            }


            Long screenId = show.getScreen().getId();
            boolean allSeatsValid = seats.stream()
                    .allMatch(seat -> seat.getScreen().getId().equals(screenId));
            if (!allSeatsValid) {
                throw new BadRequestException("Some seats do not belong to this show's screen");
            }


            for (Seat seat : seats) {
                if (bookingSeatRepository.isSeatBookedForShow(seat.getId(), show.getId())) {
                    throw new BadRequestException("Seat " + seat.getSeatLabel() + " is already booked");
                }
            }


            if (show.getAvailableSeats() < seats.size()) {
                throw new BadRequestException("Not enough seats available");
            }


            BigDecimal totalAmount = seats.stream()
                    .map(Seat::getPrice)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);


            Booking booking = Booking.builder()
                    .user(user)
                    .show(show)
                    .totalSeats(seats.size())
                    .totalAmount(totalAmount)
                    .bookingStatus(Booking.BookingStatus.CONFIRMED)
                    .paymentStatus(Booking.PaymentStatus.PAID)
                    .build();

            booking.generateBookingNumber();

            for (Seat seat : seats) {
                BookingSeat bookingSeat = BookingSeat.builder()
                        .booking(booking)
                        .seat(seat)
                        .price(seat.getPrice())
                        .build();
                booking.addBookingSeat(bookingSeat);
            }


            Booking savedBooking = bookingRepository.save(booking);

            show.setAvailableSeats(show.getAvailableSeats() - seats.size());
            showRepository.save(show);


            try {
                Payment payment = Payment.builder()
                        .booking(savedBooking)
                        .paymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "CASH")
                        .transactionId("TXN" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase())
                        .amount(savedBooking.getTotalAmount())
                        .paymentStatus(Payment.PaymentStatus.SUCCESS)
                        .build();
                paymentRepository.save(payment);
            } catch (Exception e) {

                log.warn("Payment record creation failed for booking {}: {}", savedBooking.getBookingNumber(), e.getMessage());
            }

            log.info("Booking confirmed: {} for user: {}", savedBooking.getBookingNumber(), user.getUsername());
            return convertToResponse(savedBooking);

        } catch (BadRequestException | ResourceNotFoundException e) {

            throw e;
        } catch (Exception e) {
            // Log unexpected errors
            log.error("Unexpected error during booking creation", e);
            throw new BadRequestException("Booking failed due to an unexpected error. Please try again.");
        }
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getUserBookings() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        return bookingRepository.findByUserIdOrderByBookingDateDesc(userDetails.getId())
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));


        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        if (!booking.getUser().getId().equals(userDetails.getId())) {
            throw new BadRequestException("You don't have permission to view this booking");
        }

        return convertToResponse(booking);
    }

    @Transactional(readOnly = true)
    public BookingResponse getBookingByNumber(String bookingNumber) {
        Booking booking = bookingRepository.findByBookingNumber(bookingNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with number: " + bookingNumber));

        return convertToResponse(booking);
    }

    @Transactional
    public void cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));


        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        if (!booking.getUser().getId().equals(userDetails.getId())) {
            throw new BadRequestException("You don't have permission to cancel this booking");
        }

        if (booking.getBookingStatus() != Booking.BookingStatus.CONFIRMED) {
            throw new BadRequestException("Only confirmed bookings can be cancelled");
        }


        booking.setBookingStatus(Booking.BookingStatus.CANCELLED);
        booking.setPaymentStatus(Booking.PaymentStatus.REFUNDED);


        Show show = booking.getShow();
        show.setAvailableSeats(show.getAvailableSeats() + booking.getTotalSeats());
        showRepository.save(show);

        bookingRepository.save(booking);
        log.info("Booking cancelled: {}", booking.getBookingNumber());
    }

    private BookingResponse convertToResponse(Booking booking) {
        Show show = booking.getShow();
        Movie movie = show.getMovie();
        Screen screen = show.getScreen();
        Theater theater = screen.getTheater();

        List<BookingResponse.SeatInfo> seatInfos = booking.getBookingSeats().stream()
                .map(bs -> BookingResponse.SeatInfo.builder()
                        .seatId(bs.getSeat().getId())
                        .seatLabel(bs.getSeat().getSeatLabel())
                        .seatType(bs.getSeat().getSeatType())
                        .price(bs.getPrice())
                        .build())
                .collect(Collectors.toList());

        return BookingResponse.builder()
                .id(booking.getId())
                .bookingNumber(booking.getBookingNumber())
                .userId(booking.getUser().getId())
                .userName(booking.getUser().getFullName())
                .userEmail(booking.getUser().getEmail())
                .showId(show.getId())
                .showDate(show.getShowDate())
                .showTime(show.getShowTime())
                .movieId(movie.getId())
                .movieTitle(movie.getTitle())
                .moviePosterUrl(movie.getPosterUrl())
                .movieDuration(movie.getDuration())
                .movieGenre(movie.getGenre())
                .movieLanguage(movie.getLanguage())
                .theaterId(theater.getId())
                .theaterName(theater.getName())
                .theaterLocation(theater.getLocation())
                .theaterCity(theater.getCity())
                .screenId(screen.getId())
                .screenName(screen.getName())
                .screenType(screen.getScreenType())
                .totalSeats(booking.getTotalSeats())
                .totalAmount(booking.getTotalAmount())
                .bookingStatus(booking.getBookingStatus().name())
                .paymentStatus(booking.getPaymentStatus().name())
                .bookingDate(booking.getBookingDate())
                .seats(seatInfos)
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .build();
    }
}
