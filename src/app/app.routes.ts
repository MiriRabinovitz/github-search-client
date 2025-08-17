import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { SearchComponent } from './search/search';
import { BookmarksComponent } from './bookmarks/bookmarks';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'search', component: SearchComponent },
    { path: 'bookmarks', component: BookmarksComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];