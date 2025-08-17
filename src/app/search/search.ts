import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';

import { ApiService } from '../services/apiService.service';
import { RepositoryModel } from '../models/RepositoryModel';

@Component({
  selector: 'search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class SearchComponent {

  searchControl = new FormControl('');
  results$: Observable<RepositoryModel[]> | undefined;
  bookmarks: RepositoryModel[] = [];

  constructor(private service: ApiService, private router: Router) {}

  onSearch() {
    const token = localStorage.getItem('token');
    if (!token) return alert('You must login first');

    const query = this.searchControl.value || '';
    this.results$ = this.service.searchRepositories(query, token).pipe(
      map((res: any[]) => res.map((r: any): RepositoryModel => ({
        name: r.name,
        ownerAvatarUrl: r.ownerAvatarUrl,
        htmlUrl: r.htmlUrl,
        bookmarked: this.bookmarks.some(b => b.htmlUrl === r.htmlUrl)
      })))
    );
  }

  toggleBookmark(repo: RepositoryModel) {
    const token = localStorage.getItem('token');
    if (!token) return alert('You must login first');

    repo.bookmarked = !repo.bookmarked;
    this.service.addBookmark(repo, token).subscribe((updatedBookmarks) => {
      this.bookmarks = updatedBookmarks;
      // אם רוצים לעדכן גם את results$
      this.onSearch(); // רענון התוצאות כדי לעדכן מצב כוכב
    });
  }

  showBookmarks() {
    this.router.navigate(['/bookmarks']);
  }
}
