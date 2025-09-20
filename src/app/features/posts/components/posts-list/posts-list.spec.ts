import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostsList } from './posts-list';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { selectAllPosts, selectPostsTotal, selectPostsLoading } from '../../store/posts.selectors';
import * as PostsActions from '../../store/posts.actions';
import { By } from '@angular/platform-browser';
import { PageEvent } from '@angular/material/paginator';
import { RouterTestingModule } from '@angular/router/testing';

describe('PostsList', () => {
  let component: PostsList;
  let fixture: ComponentFixture<PostsList>;
  let store: MockStore;
  let dispatchSpy: jasmine.Spy;

  const mockPosts = [
    {
      slug: 'post-1',
      description: 'Description 1',
      author: { username: 'alice', image: 'alice.jpg' },
      createdAt: '2021-01-01',
      favoritesCount: 3,
      tagList: ['tag1', 'tag2']
    },
    {
      slug: 'post-2',
      description: 'Description 2',
      author: { username: 'bob', image: 'bob.jpg' },
      createdAt: '2021-02-01',
      favoritesCount: 1,
      tagList: []
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsList, RouterTestingModule],
      providers: [provideMockStore()]
    }).compileComponents();

    store = TestBed.inject(MockStore);

    // Override selectors before creating component so initial emissions are available in ngOnInit
    store.overrideSelector(selectAllPosts, mockPosts);
    store.overrideSelector(selectPostsTotal, 20);
    store.overrideSelector(selectPostsLoading, false);
    store.refreshState();

    fixture = TestBed.createComponent(PostsList);
    component = fixture.componentInstance;
    dispatchSpy = spyOn(store, 'dispatch');
    fixture.detectChanges(); // triggers ngOnInit and renders
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadPosts on init with offset 0', () => {
    expect(dispatchSpy).toHaveBeenCalled();
    const expectedAction = PostsActions.loadPosts({ limit: component.pageSize, offset: 0 });
    expect(dispatchSpy).toHaveBeenCalledWith(expectedAction);
  });

  it('should render posts list when not loading', () => {
    // confirm number of rendered article previews equals mockPosts length
    const articles = fixture.debugElement.queryAll(By.css('article.article-preview'));
    expect(articles.length).toBe(mockPosts.length);

    const first = articles[0].nativeElement;
    expect(first.querySelector('.author').textContent).toContain('alice');
    expect(first.querySelector('h1').textContent).toContain('post-1');
    expect(first.querySelector('p').textContent).toContain('Description 1');

    const tags = articles[0].nativeElement.querySelectorAll('.tag-list li');
    expect(tags.length).toBe(2);
    expect(tags[0].textContent).toContain('tag1');
  });

  it('should show paginator when total >= pageSize', () => {
    const paginator = fixture.debugElement.query(By.css('mat-paginator'));
    expect(paginator).toBeTruthy();
  });

  it('onPageChange should dispatch loadPosts with correct offset', () => {
    dispatchSpy.calls.reset();
    const pageEvent: PageEvent = { pageIndex: 2, pageSize: component.pageSize, length: 20 };
    component.onPageChange(pageEvent);
    const expectedOffset = pageEvent.pageIndex * pageEvent.pageSize;
    expect(dispatchSpy).toHaveBeenCalledWith(PostsActions.loadPosts({ limit: component.pageSize, offset: expectedOffset }));
  });

  it('trackBySlug should return slug', () => {
    const result = component.trackBySlug(0, mockPosts[0] as any);
    expect(result).toBe('post-1');
  });

  it('should render loading state when loading selector is true', () => {
    // set loading true and ensure view updates
    store.overrideSelector(selectPostsLoading, true);
    store.refreshState();
    fixture.detectChanges();

    const loadingEl = fixture.debugElement.query(By.css('.posts-container p'));
    expect(loadingEl).toBeTruthy();
    expect(loadingEl.nativeElement.textContent).toContain('Loading posts...');
  });
});
