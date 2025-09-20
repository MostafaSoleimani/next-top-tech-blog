import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideServiceWorker } from '@angular/service-worker';
import { postsReducer } from './features/posts/store/posts.reducer';
import { PostsEffects } from './features/posts/store/posts.effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { API_TOKEN, API_URL } from './core/tokens';

const apiUrl = isDevMode()
  ? 'http://127.0.0.1:3000/api'
  : 'https://api.realworld.io/api';

const apiToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoxfSwiaWF0IjoxNzU4Mjc2NzgxLCJleHAiOjE3NjM0NjA3ODF9.CTzCE3ihVaCwTGNNUQDbicwh16qT6u09XdZWTjRAxms"

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideStore({ posts: postsReducer }),
    provideEffects(PostsEffects),
    provideStoreDevtools({ maxAge: 25 }),
    { provide: API_URL, useValue: apiUrl },
    { provide: API_TOKEN, useValue: apiToken },
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    })
  ]
};
