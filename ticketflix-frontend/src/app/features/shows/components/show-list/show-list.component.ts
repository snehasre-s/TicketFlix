import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ShowService } from '../../services/show.service';
import { MovieService } from '../../../movies/services/movie.service';
import { Movie } from '../../../movies/models/movie.model';
import { Show } from '../../models/show.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { forkJoin } from 'rxjs';

interface DateOption {
  value: string;
  day: string;
  dateStr: string;
}

interface TheaterGroup {
  theaterId: number;
  theaterName: string;
  theaterLocation: string;
  theaterCity: string;
  shows: Show[];
}

@Component({
  selector: 'app-show-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './show-list.component.html',
  styleUrls: ['./show-list.component.scss']
})
export class ShowListComponent implements OnInit {
  movie: Movie | null = null;
  shows: Show[] = [];
  groupedShows: TheaterGroup[] = [];
  cities: string[] = [];
  availableDates: DateOption[] = [];
  selectedCity: string = '';
  selectedDate: string = '';
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private showService: ShowService,
    private movieService: MovieService
  ) { }

  ngOnInit(): void {
    const movieId = this.route.snapshot.paramMap.get('movieId');
    if (movieId) {
      this.loadMovie(+movieId);
      this.generateDates();
      this.selectedDate = this.availableDates[0].value;
      this.loadShowsWithFallback(+movieId);
    }
  }

  loadMovie(movieId: number): void {
    this.movieService.getMovieById(movieId).subscribe({
      next: (movie) => {
        this.movie = movie;
      },
      error: (error) => {
        console.error('Error loading movie:', error);
      }
    });
  }

  generateDates(): void {
    const dates: DateOption[] = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      dates.push({
        value: date.toISOString().split('T')[0],
        day: i === 0 ? 'TODAY' : i === 1 ? 'TOMORROW' : days[date.getDay()],
        dateStr: `${date.getDate()} ${months[date.getMonth()]}`
      });
    }

    this.availableDates = dates;
  }

  loadShowsWithFallback(movieId: number): void {
    this.isLoading = true;


    const requests = this.availableDates.map(dateOption =>
      this.showService.getShowsByMovieAndDate(movieId, dateOption.value)
    );

    forkJoin(requests).subscribe({
      next: (results) => {

        let foundShows = false;
        for (let i = 0; i < results.length; i++) {
          if (results[i].length > 0) {
            this.selectedDate = this.availableDates[i].value;
            this.shows = results[i];
            foundShows = true;
            console.log(`Auto-selected ${this.availableDates[i].day} (${this.selectedDate}) - found ${results[i].length} shows`);
            break;
          }
        }

        if (!foundShows) {
          console.log('No shows found for any date in the next 7 days');
          this.shows = [];
        }

        this.groupShowsByTheater();
        this.extractCities();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading shows:', error);
        this.isLoading = false;
      }
    });
  }

  loadShows(movieId: number): void {
    this.isLoading = true;

    if (this.selectedCity) {
      this.showService.getShowsByMovieCityAndDate(movieId, this.selectedCity, this.selectedDate).subscribe({
        next: (shows) => {
          this.shows = shows;
          this.groupShowsByTheater();
          this.extractCities();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading shows:', error);
          this.isLoading = false;
        }
      });
    } else {
      this.showService.getShowsByMovieAndDate(movieId, this.selectedDate).subscribe({
        next: (shows) => {
          this.shows = shows;
          this.groupShowsByTheater();
          this.extractCities();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading shows:', error);
          this.isLoading = false;
        }
      });
    }
  }

  groupShowsByTheater(): void {
    const theaterMap = new Map<number, TheaterGroup>();

    this.shows.forEach(show => {
      if (!theaterMap.has(show.theaterId)) {
        theaterMap.set(show.theaterId, {
          theaterId: show.theaterId,
          theaterName: show.theaterName,
          theaterLocation: show.theaterLocation,
          theaterCity: show.theaterCity,
          shows: []
        });
      }
      theaterMap.get(show.theaterId)!.shows.push(show);
    });

    this.groupedShows = Array.from(theaterMap.values());


    this.groupedShows.forEach(group => {
      group.shows.sort((a, b) => a.showTime.localeCompare(b.showTime));
    });
  }

  extractCities(): void {
    const citySet = new Set(this.shows.map(show => show.theaterCity));
    this.cities = Array.from(citySet).sort();
  }

  selectDate(date: string): void {
    this.selectedDate = date;
    if (this.movie) {
      this.loadShows(this.movie.id);
    }
  }

  onCityChange(): void {
    if (this.movie) {
      this.loadShows(this.movie.id);
    }
  }

  selectShow(show: Show): void {
    this.router.navigate(['/bookings/seats', show.id]);
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/300x450/6366f1/ffffff?text=No+Poster';
  }
}
