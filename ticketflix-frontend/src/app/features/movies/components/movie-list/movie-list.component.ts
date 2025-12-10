import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie, MovieFilters } from '../../models/movie.model';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  genres: string[] = [];
  languages: string[] = [];
  isLoading = false;
  activeTab: 'all' | 'now-showing' | 'upcoming' = 'all';
  
  filters: MovieFilters = {
    title: '',
    genre: '',
    language: ''
  };

  constructor(
    private movieService: MovieService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    console.log('MovieListComponent constructor called');
  }

  ngOnInit(): void {
    console.log('MovieListComponent ngOnInit called');
    this.loadMovies();
    this.loadGenres();
    this.loadLanguages();
  }

  loadMovies(): void {
    console.log('Loading movies...');
    this.isLoading = true;
    this.cdr.detectChanges();
    
    this.movieService.getAllMovies().subscribe({
      next: (movies) => {
        console.log('Movies loaded:', movies);
        this.movies = movies;
        this.filteredMovies = movies;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading movies:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadGenres(): void {
    this.movieService.getAllGenres().subscribe({
      next: (genres) => {
        console.log('Genres loaded:', genres);
        this.genres = genres;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading genres:', error);
      }
    });
  }

  loadLanguages(): void {
    this.movieService.getAllLanguages().subscribe({
      next: (languages) => {
        console.log('Languages loaded:', languages);
        this.languages = languages;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading languages:', error);
      }
    });
  }

  setActiveTab(tab: 'all' | 'now-showing' | 'upcoming'): void {
    this.activeTab = tab;
    this.isLoading = true;
    this.cdr.detectChanges();

    switch (tab) {
      case 'all':
        this.loadMovies();
        break;
      case 'now-showing':
        this.movieService.getNowShowingMovies().subscribe({
          next: (movies) => {
            this.movies = movies;
            this.applyFilters();
            this.isLoading = false;
            this.cdr.detectChanges();
          },
          error: (error) => {
            console.error('Error loading now showing movies:', error);
            this.isLoading = false;
            this.cdr.detectChanges();
          }
        });
        break;
      case 'upcoming':
        this.movieService.getUpcomingMovies().subscribe({
          next: (movies) => {
            this.movies = movies;
            this.applyFilters();
            this.isLoading = false;
            this.cdr.detectChanges();
          },
          error: (error) => {
            console.error('Error loading upcoming movies:', error);
            this.isLoading = false;
            this.cdr.detectChanges();
          }
        });
        break;
    }
  }

  onFilterChange(): void {
    this.applyFilters();
    this.cdr.detectChanges();
  }

  applyFilters(): void {
    this.filteredMovies = this.movies.filter(movie => {
      const matchesTitle = !this.filters.title || 
        movie.title.toLowerCase().includes(this.filters.title.toLowerCase());
      
      const matchesGenre = !this.filters.genre || 
        movie.genre === this.filters.genre;
      
      const matchesLanguage = !this.filters.language || 
        movie.language === this.filters.language;
      
      return matchesTitle && matchesGenre && matchesLanguage;
    });
    console.log('Filtered movies:', this.filteredMovies.length);
  }

  clearFilters(): void {
    this.filters = {
      title: '',
      genre: '',
      language: ''
    };
    this.applyFilters();
    this.cdr.detectChanges();
  }

  hasActiveFilters(): boolean {
    return !!(this.filters.title || this.filters.genre || this.filters.language);
  }

  viewMovieDetails(id: number): void {
    console.log('Navigating to movie:', id);
    this.router.navigate(['/movies', id]);
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/300x450/6366f1/ffffff?text=No+Poster';
  }
}