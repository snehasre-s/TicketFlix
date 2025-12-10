import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ShowService } from '../../../shows/services/show.service';
import { MovieService } from '../../../movies/services/movie.service';
import { Show } from '../../../shows/models/show.model';
import { Movie } from '../../../movies/models/movie.model';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-show-list-admin',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './show-list-admin.component.html',
    styleUrls: ['./show-list-admin.component.scss']
})
export class ShowListAdminComponent implements OnInit {
    shows: Show[] = [];
    filteredShows: Show[] = [];
    movies: Movie[] = [];
    loading = true;
    searchTerm = '';
    filterMovieId: string = 'all';
    filterActive: string = 'all';

    constructor(
        private showService: ShowService,
        private movieService: MovieService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadData();
    }

    loadData(): void {
        this.loading = true;
        forkJoin({
            movies: this.movieService.getAllMoviesForAdmin()
        }).subscribe({
            next: (data) => {
                this.movies = data.movies;


                this.loadAllShows();
            },
            error: (error) => {
                console.error('Error loading data:', error);
                this.loading = false;
            }
        });
    }

    loadAllShows(): void {

        const showRequests = this.movies.map(movie =>
            this.showService.getShowsByMovie(movie.id)
        );

        if (showRequests.length === 0) {
            this.loading = false;
            return;
        }

        forkJoin(showRequests).subscribe({
            next: (results) => {
                this.shows = results.flat();
                this.applyFilters();
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading shows:', error);
                this.loading = false;
            }
        });
    }

    applyFilters(): void {
        this.filteredShows = this.shows.filter(show => {
            const matchesSearch = show.movieTitle.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                show.theaterName.toLowerCase().includes(this.searchTerm.toLowerCase());
            const matchesMovie = this.filterMovieId === 'all' || show.movieId.toString() === this.filterMovieId;
            const matchesActive = this.filterActive === 'all' ||
                (this.filterActive === 'active' && show.isActive) ||
                (this.filterActive === 'inactive' && !show.isActive);
            return matchesSearch && matchesMovie && matchesActive;
        });
    }

    onSearchChange(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    addShow(): void {
        this.router.navigate(['/admin/shows/add']);
    }

    editShow(id: number): void {
        this.router.navigate(['/admin/shows/edit', id]);
    }

    deleteShow(show: Show): void {
        if (confirm(`Are you sure you want to delete the show for "${show.movieTitle}" at ${show.formattedShowTime}?`)) {
            this.showService.deleteShow(show.id).subscribe({
                next: () => {
                    this.loadData();
                },
                error: (error) => {
                    console.error('Error deleting show:', error);
                    alert('Failed to delete show. Please try again.');
                }
            });
        }
    }
}
