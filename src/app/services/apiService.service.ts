import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })

export class ApiService {
  private apiBase = environment.apiBase;

  constructor(private http: HttpClient) { }

  // ----- LOGIN -----
  login(username: string, password: string): Observable<any> {
    debugger
    return this.http.post(`${this.apiBase}/GithubSearchApi/Login/login`, { username, password });
  }

  // ----- SEARCH -----
  searchRepositories(query: string, token: string): Observable<any> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.apiBase}/GithubSearchApi/GithubSearch/search?q=${query}`, { headers });
  }

  // ----- BOOKMARKS -----
  // getBookmarks(token: string): Observable<any> {
  //   const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  //   return this.http.get(`${this.apiBase}/GithubSearchApi/Bookmarks/getBookmark`, { headers });
  // }

  // addBookmark(repo: any, token: string): Observable<any> {
  //   const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  //   return this.http.post(`${this.apiBase}/GithubSearchApi/Bookmarks/addBookmark`, repo, { headers });
  // }

  getBookmarks(token?: string): Observable<any> {
    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;
    return this.http.get(`${this.apiBase}/GithubSearchApi/Bookmarks/getBookmark`, {
      headers,
      withCredentials: true
    })
    // .pipe(
    //   tap(bookmarks => localStorage.setItem('bookmarks', JSON.stringify(bookmarks)))
    // );
  }

  addBookmark(repo: any, token?: string): Observable<any> {
    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;

    return this.http.post<any[]>(`${this.apiBase}/GithubSearchApi/Bookmarks/addBookmark`, repo, {
      headers,
      withCredentials: true
    }).pipe(
      tap(updatedBookmarks => {
        // שמירה ב־LocalStorage
        localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
      })
    );
  }
}
