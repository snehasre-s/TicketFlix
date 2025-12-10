import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { AuthService } from '../../../auth/services/auth.service';
import { ShowService } from '../../../shows/services/show.service';
import { Movie } from '../../models/movie.model';
import { Show } from '../../../shows/models/show.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | null = null;
  shows: Show[] = [];
  isLoading = true;
  isLoadingShows = false;
  error: string = '';
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private showService: ShowService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('MovieDetailComponent constructor called');
  }

  ngOnInit(): void {
    console.log('MovieDetailComponent ngOnInit called');
    this.isLoggedIn = this.authService.isLoggedIn();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMovieDetails(+id);
    }
  }

  loadMovieDetails(id: number): void {
    console.log('Loading movie details for ID:', id);
    this.isLoading = true;
    this.cdr.detectChanges();

    this.movieService.getMovieById(id).subscribe({
      next: (movie) => {
        console.log('Movie details loaded:', movie);
        this.movie = movie;
        this.isLoading = false;
        this.cdr.detectChanges();


        this.loadShows(id);
      },
      error: (error) => {
        console.error('Error loading movie details:', error);
        this.error = 'Unable to load movie details. Please try again later.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadShows(movieId: number): void {
    console.log('Loading shows for movie:', movieId);
    this.isLoadingShows = true;
    this.cdr.detectChanges();

    this.showService.getShowsByMovie(movieId).subscribe({
      next: (shows) => {
        console.log('Shows loaded:', shows);
        this.shows = shows;
        this.isLoadingShows = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading shows:', error);
        this.isLoadingShows = false;
        this.cdr.detectChanges();
      }
    });
  }

  bookShow(showId: number): void {
    if (!this.isLoggedIn) {
      this.router.navigate(['/auth/login']);
      return;
    }
    this.router.navigate(['/bookings/seats', showId]);
  }

  watchTrailer(): void {
    if (this.movie?.trailerUrl) {
      window.open(this.movie.trailerUrl, '_blank');
    }
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/400x600/6366f1/ffffff?text=No+Poster';
  }
}