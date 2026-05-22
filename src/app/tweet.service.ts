import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Tweet {
  id?: number;
  author: string;
  content: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class TweetService {
  private readonly apiUrl = window.__env?.API_URL ?? 'http://localhost:8080/api/tweets';

  constructor(private http: HttpClient) {}

  list(): Observable<Tweet[]> {
    return this.http.get<Tweet[]>(this.apiUrl);
  }

  create(tweet: Tweet): Observable<Tweet> {
    return this.http.post<Tweet>(this.apiUrl, tweet);
  }

  update(id: number, tweet: Tweet): Observable<Tweet> {
    return this.http.put<Tweet>(`${this.apiUrl}/${id}`, tweet);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
