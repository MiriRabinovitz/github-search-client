import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../services/apiService.service';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { RepositoryModel } from '../models/RepositoryModel';

@Component({
  selector: 'bookmarks',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './bookmarks.html',
  styleUrls: ['./bookmarks.css']
})
export class BookmarksComponent {

  bookmarks$: Observable<RepositoryModel[]> | undefined;

  constructor(private service: ApiService) { }

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.bookmarks$ = this.service.getBookmarks(token).pipe(
      map((res: any[]) => res.map((r: any): RepositoryModel => ({
        name: r.name,
        ownerAvatarUrl: r.ownerAvatarUrl,
        htmlUrl: r.htmlUrl,
        bookmarked: false
      })))
    );
  }
}
