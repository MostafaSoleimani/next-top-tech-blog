import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import * as PostsActions from './posts.actions';
import { PostsService } from '../../../core/services/posts.service';

@Injectable()
export class PostsEffects {
    private actions$ = inject(Actions);
    private postsService = inject(PostsService);

    // =====================
    // Posts List
    // =====================
    loadPosts$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.loadPosts),
            switchMap(({ limit = 10, offset = 0 }) =>
                this.postsService.getPosts(limit, offset).pipe(
                    tap(res => console.log('Loaded posts:', res)),
                    map(res =>
                        PostsActions.loadPostsSuccess({
                            posts: res.articles,
                            total: res.articlesCount
                        })
                    ),
                    catchError(error => of(PostsActions.loadPostsFailure({ error })))
                )
            )
        )
    );

    // =====================
    // Single Post
    // =====================
    loadPost$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.loadPost),
            switchMap(({ slug }) =>
                this.postsService.getPost(slug).pipe(
                    tap(res => console.log('Loaded post:', res)),
                    map(res => PostsActions.loadPostSuccess({ post: res.article })),
                    catchError(error => of(PostsActions.loadPostFailure({ error })))
                )
            )
        )
    );

    // =====================
    // Comments
    // =====================
    loadComments$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.loadComments),
            switchMap(({ slug }) =>
                this.postsService.getComments(slug).pipe(
                    map(res => PostsActions.loadCommentsSuccess({ comments: res.comments })),
                    catchError(error => of(PostsActions.loadCommentsFailure({ error })))
                )
            )
        )
    );
}
