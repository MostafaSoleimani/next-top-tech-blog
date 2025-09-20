
# 📝 Next Top Tech Blog – Code Challenge

This project is an **Angular 20** implementation of the RealWorld Blog (Conduit) spec.  
It covers posts listing, post detail (with comments), and PWA support.  

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
By default, the app connects to the **RealWorld demo API** (`https://api.realworld.io/api`).  
If you want to run against a local backend (`http://localhost:3000`), configure `proxy.conf.json`.  

```bash
ng serve --proxy-config proxy.conf.json
```

App will be available at:  
👉 [http://localhost:4200](http://localhost:4200)

### 3. Build for production
```bash
ng build --configuration production
```

This builds with Angular **Service Worker** enabled for PWA features.

---

## 🔑 Backend & Authentication Notes

This frontend follows the RealWorld API specification.
To use it fully (e.g. comments, creating posts), you must serve the RealWorld backend as documented here:
👉 RealWorld backend docs

Since login/register is not implemented in this challenge, you need a JWT token manually:

Use Postman (or curl) to create a new user or log in:

```bash
curl -X POST https://api.realworld.io/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"user":{"email":"your@email.com","password":"yourpassword"}}'
```

The response includes a token.

Copy that token into your Angular app config.
In app.config.ts add a provider like this:

```
{ provide: 'API_TOKEN', useValue: 'PASTE_YOUR_TOKEN_HERE' }
```

In PostsService, you can inject this token and add it to request headers for authenticated requests (comments, posting, etc.).

## 🏗️ Architecture Overview

### Features
- **Posts List** – shows articles with pagination, tags, and metadata.  
- **Post Detail** – shows a single post, its author, tags, and comments.  
- **Comments** – fetched separately from `GET /api/articles/:slug/comments`.  
- **PWA Support** – caches posts, post detail, and comments for offline reading.  

### Code structure
```
src/app/
 ├─ core/               # Core services & tokens (API_URL, interceptors)
 ├─ features/
 │   └─ posts/          # Posts feature (components, store, service)
 │       ├─ components/ # List & Detail standalone components
 │       ├─ store/      # NgRx actions, reducer, effects, selectors
 │       └─ posts.service.ts
 └─ app.config.ts       # Angular 20 application providers
```

### State management
- Used **NgRx** for predictable, testable state (posts list, selected post, comments).  
- `PostsState` holds:  
  - `posts[]` (list)  
  - `selectedPost` (detail + comments)  
  - `loading` + `error` flags  

### API integration
- Base URL is provided via **Angular InjectionToken** (`API_URL`) – modern Angular approach.  
- Service methods:  
  - `getPosts(limit, offset)`  
  - `getPost(slug)`  
  - `getComments(slug)`  

---

## ⚙️ Technical Decisions

### Why NgRx?
- Predictable state management for posts & comments.  
- Easy to extend (e.g., adding "favorites" or "author profile").  
- Shows senior-level knowledge of Angular ecosystem.  

### Why InjectionToken instead of `environment.ts`?
- Angular 20 no longer uses `environment.ts` by default.  
- `API_URL` InjectionToken makes the app configurable and testable.  
- Cleaner than hardcoding endpoints.  

### Why PWA + Service Worker?
- Requirement of the challenge.  
- Added caching for:  
  - `/api/articles?*` → posts list  
  - `/api/articles/:slug` → single post  
  - `/api/articles/:slug/comments` → comments  
- Strategy: **freshness** (network first, fallback to cache for offline).  
- Timeout: `10s` before falling back to cache.  

### Styling decisions
- Followed **RealWorld template spec** ([link](https://realworld-docs.netlify.app/specifications/frontend/templates/)).  
- Banner, post cards, tags, and comments styled to match reference implementation.  
- Used modern Angular control flow (`@if`, `@for`) instead of legacy `*ngIf`, `*ngFor`.  

---

## 🔮 Possible Improvements

- Add authentication (login, register, JWT storage).  
- Allow adding/editing posts (currently only list & detail are implemented).  
- Offline **background sync** for posting comments when offline.  
- More unit tests for store & effects.  

---

## 📌 Notes for Reviewers

- Code uses **Angular 20 standalone APIs** (`provideStore`, `provideEffects`, InjectionTokens).  
- State is organized per feature (`posts`) → easy to scale.  
- API URLs can be swapped easily by changing the `API_URL` provider.  
- PWA config caches exactly the 3 required endpoints.  
- Fallback images are supported for missing author avatars.  

---

## 📖 داکیومنتیشن (توضیح معماری و تصمیمات فنی)

این پروژه بر اساس **Angular 20** و الگوی **RealWorld** پیاده‌سازی شده است.  
معماری به صورت **feature-based** طراحی شده تا مقیاس‌پذیر باشد.  

- **State Management**: از NgRx برای مدیریت state (لیست پست‌ها، پست انتخاب شده، کامنت‌ها) استفاده شده تا کد پیش‌بینی‌پذیر و تست‌پذیر باشد.  
- **API Config**: به جای `environment.ts` از **InjectionToken (API_URL)** استفاده شد تا پروژه مدرن و قابل پیکربندی در محیط‌های مختلف باشد.  
- **PWA**: برای کش شدن درخواست‌ها در حالت آفلاین از Angular Service Worker استفاده شد. سه endpoint اصلی (`getPosts`، `getPost`، `getComments`) کش می‌شوند.  
- **Styling**: بر اساس مستندات RealWorld template، طراحی رابط کاربری با استفاده از control flow جدید Angular (`@if`, `@for`) انجام شده است.  

### دلایل تصمیمات فنی
- NgRx انتخاب شد چون معماری پروژه را مقیاس‌پذیر و قابل تست می‌کند.  
- InjectionToken به جای environment استفاده شد چون Angular 20 دیگر environment.ts ندارد و این روش بهترین Practice جدید است.  
- Service Worker اضافه شد تا قابلیت PWA و کار در حالت آفلاین فراهم شود.  
- ساختار پوشه‌ها feature-based است تا اضافه کردن فیچرهای جدید ساده باشد.  

---

✍️ Author: Mostafa Soleimani  
