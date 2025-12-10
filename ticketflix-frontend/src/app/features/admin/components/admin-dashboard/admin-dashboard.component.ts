import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MovieService } from '../../../movies/services/movie.service';
import { ShowService } from '../../../shows/services/show.service';
import { DashboardStats } from '../../models/admin.model';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
    stats: DashboardStats = {
        totalMovies: 0,
        activeMovies: 0,
        totalShows: 0,
        activeShows: 0
    };
    loading = true;

    constructor(
        private movieService: MovieService,
        private showService: ShowService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadStats();
    }

    loadStats(): void {
        this.loading = true;

        forkJoin({
            movies: this.movieService.getAllMoviesForAdmin()
        }).subscribe({
            next: (data) => {
                this.stats.totalMovies = data.movies.length;
                this.stats.activeMovies = data.movies.filter(m => m.isActive).length;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading stats:', error);
                this.loading = false;
            }
        });
    }

    navigateToMovies(): void {
        this.router.navigate(['/admin/movies']);
    }

    navigateToShows(): void {
        this.router.navigate(['/admin/shows']);
    }
}
