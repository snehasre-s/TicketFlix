import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../../movies/services/movie.service';
import { Movie } from '../../../movies/models/movie.model';

@Component({
    selector: 'app-movie-list-admin',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './movie-list-admin.component.html',
    styleUrls: ['./movie-list-admin.component.scss']
})
export class MovieListAdminComponent implements OnInit {
    movies: Movie[] = [];
    filteredMovies: Movie[] = [];
    loading = true;
    searchTerm = '';
    filterActive: string = 'all';

    constructor(
        private movieService: MovieService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadMovies();
    }

    loadMovies(): void {
        this.loading = true;
        this.movieService.getAllMoviesForAdmin().subscribe({
            next: (movies) => {
                this.movies = movies;
                this.applyFilters();
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading movies:', error);
                this.loading = false;
            }
        });
    }

    applyFilters(): void {
        this.filteredMovies = this.movies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                movie.genre?.toLowerCase().includes(this.searchTerm.toLowerCase());
            const matchesActive = this.filterActive === 'all' ||
                (this.filterActive === 'active' && movie.isActive) ||
                (this.filterActive === 'inactive' && !movie.isActive);
            return matchesSearch && matchesActive;
        });
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    addMovie(): void {
        this.router.navigate(['/admin/movies/add']);
    }

    editMovie(id: number): void {
        this.router.navigate(['/admin/movies/edit', id]);
    }

    deleteMovie(movie: Movie): void {
        if (confirm(`Are you sure you want to delete "${movie.title}"?`)) {
            this.movieService.deleteMovie(movie.id).subscribe({
                next: () => {
                    this.loadMovies();
                },
                error: (error) => {
                    console.error('Error deleting movie:', error);
                    alert('Failed to delete movie. Please try again.');
                }
            });
        }
    }

    permanentDeleteMovie(movie: Movie): void {
        if (confirm(`Are you sure you want to PERMANENTLY delete "${movie.title}"? This action cannot be undone.`)) {
            this.movieService.permanentDeleteMovie(movie.id).subscribe({
                next: () => {
                    this.loadMovies();
                },
                error: (error) => {
                    console.error('Error permanently deleting movie:', error);
                    alert('Failed to permanently delete movie. Please try again.');
                }
            });
        }
    }

    onImageError(event: any): void {
        event.target.src = 'https://via.placeholder.com/100x150/6366f1/ffffff?text=No+Poster';
    }
}
