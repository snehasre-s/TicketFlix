import { Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { MovieListAdminComponent } from './components/movie-list-admin/movie-list-admin.component';
import { MovieFormComponent } from './components/movie-form/movie-form.component';
import { ShowListAdminComponent } from './components/show-list-admin/show-list-admin.component';
import { ShowFormComponent } from './components/show-form/show-form.component';

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: AdminDashboardComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'movies',
        component: MovieListAdminComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'movies/add',
        component: MovieFormComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'movies/edit/:id',
        component: MovieFormComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'shows',
        component: ShowListAdminComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'shows/add',
        component: ShowFormComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'shows/edit/:id',
        component: ShowFormComponent,
        canActivate: [AuthGuard]
    }
];
