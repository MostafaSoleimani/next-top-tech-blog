import { Routes } from '@angular/router';
import { PostsList } from './features/posts/components/posts-list/posts-list';
import { PostDetail } from './features/posts/components/post-detail/post-detail';

export const routes: Routes = [
    { path: '', redirectTo: 'posts', pathMatch: 'full' },
    { path: 'posts', component: PostsList },
    { path: 'posts/:slug', component: PostDetail },
    { path: '**', redirectTo: 'posts' }
];
