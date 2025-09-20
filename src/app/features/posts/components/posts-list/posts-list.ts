import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Post } from '../../../../shared/models/post.model';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';

import * as PostsActions from '../../store/posts.actions';
import { selectAllPosts, selectPostsTotal, selectPostsLoading } from '../../store/posts.selectors';

@Component({
  selector: 'app-posts-list',
  standalone: true,
  imports: [
    AsyncPipe,
    MatListModule,
    MatPaginatorModule,
    RouterModule
  ],
  templateUrl: './posts-list.html',
  styleUrls: ['./posts-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostsList implements OnInit {
  posts$!: Observable<Post[]>;
  total$!: Observable<number>;
  loading$!: Observable<boolean>;
  defaultImage = 'https://static.productionready.io/images/smiley-cyrus.jpg';

  pageSize = 10;
  pageIndex = 0;

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.posts$ = this.store.select(selectAllPosts);
    this.total$ = this.store.select(selectPostsTotal);
    this.loading$ = this.store.select(selectPostsLoading);

    this.loadPage(0);
  }

  loadPage(offset: number) {
    this.store.dispatch(PostsActions.loadPosts({ limit: this.pageSize, offset }));
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    const offset = event.pageIndex * event.pageSize;
    this.loadPage(offset);
  }

  trackBySlug(index: number, item: Post): string {
    return item.slug;
  }
}
