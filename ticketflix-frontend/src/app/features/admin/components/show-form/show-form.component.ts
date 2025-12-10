import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ShowService } from '../../../shows/services/show.service';
import { MovieService } from '../../../movies/services/movie.service';
import { AdminService } from '../../services/admin.service';
import { Movie } from '../../../movies/models/movie.model';
import { Theater, Screen, ShowRequest } from '../../models/admin.model';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-show-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './show-form.component.html',
    styleUrls: ['./show-form.component.scss']
})
export class ShowFormComponent implements OnInit {
    showForm: FormGroup;
    isEditMode = false;
    showId?: number;
    loading = false;
    submitting = false;

    movies: Movie[] = [];
    theaters: Theater[] = [];
    screens: Screen[] = [];
    filteredScreens: Screen[] = [];

    constructor(
        private fb: FormBuilder,
        private showService: ShowService,
        private movieService: MovieService,
        private adminService: AdminService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.showForm = this.fb.group({
            movieId: ['', Validators.required],
            theaterId: ['', Validators.required],
            screenId: ['', Validators.required],
            showDate: ['', Validators.required],
            showTime: ['', Validators.required],
            basePrice: ['', [Validators.required, Validators.min(0)]],
            isActive: [true]
        });
    }

    ngOnInit(): void {
        this.loadInitialData();

        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.showId = +params['id'];
                this.loadShow();
            }
        });


        this.showForm.get('theaterId')?.valueChanges.subscribe(theaterId => {
            this.onTheaterChange(theaterId);
        });
    }

    loadInitialData(): void {
        this.loading = true;
        forkJoin({
            movies: this.movieService.getAllMoviesForAdmin(),
            theaters: this.adminService.getAllTheaters()
        }).subscribe({
            next: (data) => {
                this.movies = data.movies.filter(m => m.isActive);
                this.theaters = data.theaters.filter(t => t.isActive);
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading initial data:', error);
                alert('Failed to load required data.');
                this.router.navigate(['/admin/shows']);
                this.loading = false;
            }
        });
    }

    onTheaterChange(theaterId: string): void {
        if (!theaterId) {
            this.filteredScreens = [];
            this.showForm.patchValue({ screenId: '' });
            return;
        }


        const theater = this.theaters.find(t => t.id.toString() === theaterId);
        if (theater) {


            this.filteredScreens = [];
            this.showForm.patchValue({ screenId: '' });
        }
    }

    loadShow(): void {
        if (!this.showId) return;

        this.showService.getShowById(this.showId).subscribe({
            next: (show) => {
                this.showForm.patchValue({
                    movieId: show.movieId,
                    theaterId: show.theaterId,
                    screenId: show.screenId,
                    showDate: show.showDate,
                    showTime: show.showTime,
                    basePrice: show.basePrice,
                    isActive: show.isActive
                });
            },
            error: (error) => {
                console.error('Error loading show:', error);
                alert('Failed to load show details.');
                this.router.navigate(['/admin/shows']);
            }
        });
    }

    onSubmit(): void {
        if (this.showForm.invalid) {
            this.showForm.markAllAsTouched();
            return;
        }

        this.submitting = true;
        const showData: ShowRequest = {
            movieId: +this.showForm.value.movieId,
            screenId: +this.showForm.value.screenId,
            showDate: this.showForm.value.showDate,
            showTime: this.showForm.value.showTime,
            basePrice: +this.showForm.value.basePrice,
            isActive: this.showForm.value.isActive
        };

        const request = this.isEditMode && this.showId
            ? this.showService.updateShow(this.showId, showData)
            : this.showService.createShow(showData);

        request.subscribe({
            next: () => {
                alert(`Show ${this.isEditMode ? 'updated' : 'created'} successfully!`);
                this.router.navigate(['/admin/shows']);
            },
            error: (error) => {
                console.error('Error saving show:', error);
                alert(`Failed to ${this.isEditMode ? 'update' : 'create'} show. Please try again.`);
                this.submitting = false;
            }
        });
    }

    cancel(): void {
        this.router.navigate(['/admin/shows']);
    }

    get f() {
        return this.showForm.controls;
    }
}
