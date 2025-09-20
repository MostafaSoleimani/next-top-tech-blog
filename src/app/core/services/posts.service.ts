import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../../shared/models/post.model';
import { API_TOKEN, API_URL } from '../tokens';

@Injectable({ providedIn: 'root' })
export class PostsService {
    private readonly baseUrl = inject<string>(API_URL);
    private readonly token = inject<string>(API_TOKEN);

    constructor(private http: HttpClient) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'Authorization': `Token ${this.token}`,
            'Content-Type': 'application/json'
        });
    }

    getPosts(limit = 10, offset = 0): Observable<{ articles: Post[]; articlesCount: number }> {
        const params = new HttpParams()
            .set('limit', limit)
            .set('offset', offset);
        return this.http.get<{ articles: Post[]; articlesCount: number }>(`${this.baseUrl}/articles`, { params, headers: this.getHeaders() });
    }

    getPost(slug: string): Observable<{ article: Post }> {
        return this.http.get<{ article: Post }>(`${this.baseUrl}/articles/${slug}`, { headers: this.getHeaders() });
    }

    getComments(slug: string): Observable<{ comments: any[] }> {
        return this.http.get<{ comments: any[] }>(`${this.baseUrl}/articles/${slug}/comments`, { headers: this.getHeaders() });
    }
}
