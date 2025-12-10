import { Routes } from '@angular/router';
import { ShowListComponent } from './components/show-list/show-list.component';

export const SHOW_ROUTES: Routes = [
  { path: 'movie/:movieId', component: ShowListComponent }
];