import { createReducer, on } from '@ngrx/store';
import * as PostsActions from './posts.actions';

export interface PostsState {
    posts: any[];
    total: number;
    selectedPost: any | null; // will also hold comments[]
    loading: boolean;
    error: any;
}

export const initialState: PostsState = {
    posts: [],
    total: 0,
    selectedPost: null,
    loading: false,
    error: null
};

export const postsReducer = createReducer(
    initialState,

    // =====================
    // Posts List
    // =====================
    on(PostsActions.loadPosts, state => ({
        ...state,
        loading: true,
        error: null
    })),
    on(PostsActions.loadPostsSuccess, (state, { posts, total }) => ({
        ...state,
        loading: false,
        posts,
        total
    })),
    on(PostsActions.loadPostsFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // =====================
    // Single Post
    // =====================
    on(PostsActions.loadPost, state => ({
        ...state,
        loading: true,
        error: null
    })),
    on(PostsActions.loadPostSuccess, (state, { post }) => ({
        ...state,
        loading: false,
        selectedPost: { ...post, comments: [] }
    })),
    on(PostsActions.loadPostFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    })),

    // =====================
    // Comments
    // =====================
    on(PostsActions.loadComments, state => ({
        ...state,
        loading: true,
        error: null
    })),
    on(PostsActions.loadCommentsSuccess, (state, { comments }) => ({
        ...state,
        loading: false,
        selectedPost: state.selectedPost
            ? { ...state.selectedPost, comments }
            : null
    })),
    on(PostsActions.loadCommentsFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error
    }))
);
