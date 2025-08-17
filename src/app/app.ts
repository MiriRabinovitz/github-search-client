import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from "./login/login";
import { SearchComponent } from './search/search';
import { BookmarksComponent } from './bookmarks/bookmarks';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent, SearchComponent, BookmarksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('github-search-test');

  isLoggedIn = false;
  showBookmarks = false;

  onLoginSuccess(username: string) {
    this.isLoggedIn = true;
    localStorage.setItem('username', username); // שמירת המשתמש
  }

  toggleBookmarks() {
    this.showBookmarks = !this.showBookmarks;
  }
}
