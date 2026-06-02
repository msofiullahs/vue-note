# Notes App — Vue 3 Frontend

A Vue 3 frontend for the [note-api](https://github.com/msofiullahs/note-api) Laravel backend. Lets a user register / sign in and manage their personal notes.

## Features

- Register and sign in (Laravel Sanctum bearer tokens)
- Token persisted to `localStorage`, attached to every request via an axios interceptor
- Protected routes — unauthenticated users are redirected to `/login`
- List notes with search + pagination
- Create, view, edit, delete a note (with confirmation)
- Inline error messages on auth/CRUD failures, plus toast notifications

## Tech stack

- Vue 3 + Vite
- Vue Router 4 (with navigation guards)
- Pinia for state management
- Axios for HTTP
- PrimeVue (Aura theme) + PrimeIcons for UI

## Setup

```sh
npm install
cp .env.example .env
# edit .env if the API base URL differs
```

### Environment

| Variable             | Default                       | Notes                       |
| -------------------- | ----------------------------- | --------------------------- |
| `VITE_API_BASE_URL`  | `https://note-api.test/api`   | Base URL of the Laravel API |

### Development

```sh
npm run dev
```

### Production build

```sh
npm run build
npm run preview
```

## Project structure

```
src/
├── components/      # Reusable UI components (AppHeader, ...)
├── router/          # Vue Router config + auth guards
├── services/        # Axios instance with auth interceptor
├── stores/          # Pinia stores (auth, notes)
├── views/           # Route-level views (Login, Register, Notes, ...)
├── App.vue          # Root layout + global Toast / ConfirmDialog
├── main.js          # App bootstrap (Pinia, Router, PrimeVue)
└── style.css        # Base styles
```

## API endpoints used

| Method | Endpoint            | Purpose                |
| ------ | ------------------- | ---------------------- |
| POST   | `/register`         | Create account         |
| POST   | `/login`            | Sign in                |
| POST   | `/logout`           | Sign out (revoke token)|
| GET    | `/me`               | Fetch current user     |
| GET    | `/notes`            | List notes (paginated) |
| POST   | `/notes`            | Create note            |
| GET    | `/notes/{id}`       | View note              |
| PUT    | `/notes/{id}`       | Update note            |
| DELETE | `/notes/{id}`       | Delete note            |

The API base URL and headers are configured in [`src/services/api.js`](src/services/api.js).
