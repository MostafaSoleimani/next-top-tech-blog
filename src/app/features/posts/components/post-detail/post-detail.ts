import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import * as PostsActions from '../../store/posts.actions';
import {
  selectPostsLoading,
  selectSelectedPost
} from '../../store/posts.selectors';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  defaultImage = 'https://static.productionready.io/images/smiley-cyrus.jpg';

  post$ = this.store.select(selectSelectedPost);
  loading$ = this.store.select(selectPostsLoading);

  ngOnInit(): void {

    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.store.dispatch(PostsActions.loadPost({ slug }));
      this.store.dispatch(PostsActions.loadComments({ slug }));
    }
  }
}