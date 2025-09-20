import { createAction, props } from '@ngrx/store';

// =====================
// Posts List
// =====================
export const loadPosts = createAction(
    '[Posts List] Load Posts',
    props<{ limit?: number; offset?: number }>()
);

export const loadPostsSuccess = createAction(
    '[Posts List] Load Posts Success',
    props<{ posts: any[]; total: number }>()
);

export const loadPostsFailure = createAction(
    '[Posts List] Load Posts Failure',
    props<{ error: any }>()
);

// =====================
// Single Post (Detail)
// =====================
export const loadPost = createAction(
    '[Post Detail] Load Post',
    props<{ slug: string }>()
);

export const loadPostSuccess = createAction(
    '[Post Detail] Load Post Success',
    props<{ post: any }>()
);

export const loadPostFailure = createAction(
    '[Post Detail] Load Post Failure',
    props<{ error: any }>()
);

// =====================
// Comments (attached to selectedPost)
// =====================
export const loadComments = createAction(
    '[Post Detail] Load Comments',
    props<{ slug: string }>()
);

export const loadCommentsSuccess = createAction(
    '[Post Detail] Load Comments Success',
    props<{ comments: any[] }>()
);

export const loadCommentsFailure = createAction(
    '[Post Detail] Load Comments Failure',
    props<{ error: any }>()
);
