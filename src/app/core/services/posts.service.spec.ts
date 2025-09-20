import { TestBed } from '@angular/core/testing';
import {
    provideHttpClientTesting,
    HttpTestingController,
} from '@angular/common/http/testing';
import { PostsService } from './posts.service';
import { API_URL, API_TOKEN } from '../tokens';

describe('PostsService', () => {
    let service: PostsService;
    let httpMock: HttpTestingController;

    const baseUrl = 'https://api.example.com';
    const token = 'test-token';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClientTesting(),
                PostsService,
                { provide: API_URL, useValue: baseUrl },
                { provide: API_TOKEN, useValue: token },
            ],
        });

        service = TestBed.inject(PostsService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('getPosts() should GET articles with default params and headers', (done) => {
        const mock = {
            "articles": [
                {
                    "slug": "Test-Article-1",
                    "title": "Test Article",
                    "description": "Test description",
                    "body": "Article content here",
                    "tagList": [
                        "api",
                        "test"
                    ],
                    "createdAt": "2025-09-19T11:48:31.431Z",
                    "updatedAt": "2025-09-19T11:48:31.431Z",
                    "favorited": false,
                    "favoritesCount": 0,
                    "author": {
                        "username": "testuser",
                        "bio": '',
                        "image": "https://api.realworld.io/images/smiley-cyrus.jpeg",
                        "following": false
                    }
                },
                {
                    "slug": "My-First-Post-1",
                    "title": "My First Post",
                    "description": "Exploring the RealWorld API",
                    "body": "This is the content of my first post using the RealWorld API.",
                    "tagList": [
                        "coding",
                        "api",
                        "backend"
                    ],
                    "createdAt": "2025-09-19T11:46:14.775Z",
                    "updatedAt": "2025-09-19T11:46:14.775Z",
                    "favorited": false,
                    "favoritesCount": 0,
                    "author": {
                        "username": "testuser",
                        "bio": '',
                        "image": "https://api.realworld.io/images/smiley-cyrus.jpeg",
                        "following": false
                    }
                }
            ],
            "articlesCount": 2
        }

        service.getPosts().subscribe((res) => {
            expect(res).toEqual(mock);
            done();
        });

        const req = httpMock.expectOne((r) => r.method === 'GET' && r.url === `${baseUrl}/articles`);
        expect(req.request.params.get('limit')).toBe('10');
        expect(req.request.params.get('offset')).toBe('0');
        expect(req.request.headers.get('Authorization')).toBe(`Token ${token}`);
        expect(req.request.headers.get('Content-Type')).toBe('application/json');
        req.flush(mock);
    });

    it('getPosts() should GET articles with custom params', (done) => {
        const mock = { articles: [], articlesCount: 0 };

        service.getPosts(5, 15).subscribe((res) => {
            expect(res).toEqual(mock);
            done();
        });

        const req = httpMock.expectOne((r) => r.method === 'GET' && r.url === `${baseUrl}/articles`);
        expect(req.request.params.get('limit')).toBe('5');
        expect(req.request.params.get('offset')).toBe('15');
        req.flush(mock);
    });

    it('getPost() should GET single article and include headers', (done) => {
        const article = {
            "slug": "My-First-Post-1",
            "title": "My First Post",
            "description": "Exploring the RealWorld API",
            "body": "This is the content of my first post using the RealWorld API.",
            "tagList": [
                "coding",
                "api",
                "backend"
            ],
            "createdAt": "2025-09-19T11:46:14.775Z",
            "updatedAt": "2025-09-19T11:46:14.775Z",
            "favorited": false,
            "favoritesCount": 0,
            "author": {
                "username": "testuser",
                "bio": '',
                "image": "https://api.realworld.io/images/smiley-cyrus.jpeg",
                "following": false
            }
        };

        service.getPost('my-slug').subscribe((res) => {
            expect(res).toEqual({ article });
            done();
        });

        const req = httpMock.expectOne(`${baseUrl}/articles/my-slug`);
        expect(req.request.method).toBe('GET');
        expect(req.request.headers.get('Authorization')).toBe(`Token ${token}`);
        req.flush({ article });
    });

    it('getPost() should propagate 404 error when not found', (done) => {
        service.getPost('not-found').subscribe({
            next: () => fail('expected error'),
            error: (err) => {
                expect(err.status).toBe(404);
                done();
            },
        });

        const req = httpMock.expectOne(`${baseUrl}/articles/not-found`);
        req.flush({ message: 'Not Found' }, { status: 404, statusText: 'Not Found' });
    });

    it('getComments() should GET comments for article', (done) => {
        const comments = [{ id: 1, body: 'c' }];

        service.getComments('slug-1').subscribe((res) => {
            expect(res).toEqual({ comments });
            done();
        });

        const req = httpMock.expectOne(`${baseUrl}/articles/slug-1/comments`);
        expect(req.request.method).toBe('GET');
        req.flush({ comments });
    });
});
