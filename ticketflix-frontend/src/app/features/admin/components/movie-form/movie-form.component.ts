import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../../movies/services/movie.service';
import { MovieRequest } from '../../../movies/models/movie.model';

@Component({
    selector: 'app-movie-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './movie-form.component.html',
    styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {
    movieForm: FormGroup;
    isEditMode = false;
    movieId?: number;
    loading = false;
    submitting = false;

    constructor(
        private fb: FormBuilder,
        private movieService: MovieService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.movieForm = this.fb.group({
            title: ['', Validators.required],
            description: [''],
            duration: ['', [Validators.required, Validators.min(1)]],
            genre: [''],
            language: [''],
            releaseDate: [''],
            rating: ['', [Validators.min(0), Validators.max(10)]],
            posterUrl: ['', Validators.required],
            trailerUrl: [''],
            isActive: [true]
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.movieId = +params['id'];
                this.loadMovie();
            }
        });
    }

    loadMovie(): void {
        if (!this.movieId) return;

        this.loading = true;
        this.movieService.getMovieById(this.movieId).subscribe({
            next: (movie) => {
                this.movieForm.patchValue({
                    title: movie.title,
                    description: movie.description,
                    duration: movie.duration,
                    genre: movie.genre,
                    language: movie.language,
                    releaseDate: movie.releaseDate,
                    rating: movie.rating,
                    posterUrl: movie.posterUrl,
                    trailerUrl: movie.trailerUrl,
                    isActive: movie.isActive
                });
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading movie:', error);
                alert('Failed to load movie details.');
                this.router.navigate(['/admin/movies']);
                this.loading = false;
            }
        });
    }

    onSubmit(): void {
        if (this.movieForm.invalid) {
            this.movieForm.markAllAsTouched();
            return;
        }

        this.submitting = true;
        const movieData: MovieRequest = this.movieForm.value;

        const request = this.isEditMode && this.movieId
            ? this.movieService.updateMovie(this.movieId, movieData)
            : this.movieService.createMovie(movieData);

        request.subscribe({
            next: () => {
                alert(`Movie ${this.isEditMode ? 'updated' : 'created'} successfully!`);
                this.router.navigate(['/admin/movies']);
            },
            error: (error) => {
                console.error('Error saving movie:', error);
                alert(`Failed to ${this.isEditMode ? 'update' : 'create'} movie. Please try again.`);
                this.submitting = false;
            }
        });
    }

    cancel(): void {
        this.router.navigate(['/admin/movies']);
    }

    get f() {
        return this.movieForm.controls;
    }
}
