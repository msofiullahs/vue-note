# Notes App — Vue 3 Frontend

A Vue 3 single-page app that talks to the [note-api](https://github.com/msofiullahs/note-api) Laravel backend. Users can register, sign in, and manage a personal list of notes — create, view, edit, search, paginate, and delete.

Built as the frontend counterpart to the Notes API challenge.

## Features

- Register and sign in (Laravel Sanctum bearer tokens)
- Token persisted to `localStorage`, attached to every request via an axios interceptor
- Protected routes — unauthenticated users are redirected to `/login`, and signed-in users on `/login` are sent to `/notes`
- Auto-verifies the saved token on app boot and clears stale sessions
- List notes with debounced search and server-side pagination
- Create, view, edit, and delete a note (with a confirm dialog before delete)
- Inline error messages on auth/CRUD failures, plus toast notifications on success/failure

## Tech stack

- [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/)
- [Vue Router 4](https://router.vuejs.org/) (with navigation guards)
- [Pinia](https://pinia.vuejs.org/) for state management
- [Axios](https://axios-http.com/) for HTTP
- [PrimeVue 4](https://primevue.org/) (Aura theme) + [PrimeIcons](https://primevue.org/icons/) for UI

## Prerequisites

- **Node.js** ≥ 18 (built/tested on Node 20)
- **npm** ≥ 9
- A running instance of [note-api](https://github.com/msofiullahs/note-api) — by default the app expects it at `https://note-api.test/`

## Install & run

### 1. Clone

```sh
git clone <your-repo-url> vue-note
cd vue-note
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure the API base URL

```sh
cp .env.example .env
```

Then edit `.env`:

```env
VITE_API_BASE_URL=https://note-api.test/api
```

Point this at wherever your `note-api` is running, e.g. `http://localhost:8000/api` if you're using `php artisan serve`.

### 4. Start the dev server

```sh
npm run dev
```

The app will be available at the URL Vite prints (typically <http://localhost:5173>).

### 5. Build for production

```sh
npm run build       # outputs to dist/
npm run preview     # serve the production build locally
```

## NPM scripts

| Script            | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR      |
| `npm run build`   | Build for production into `dist/`       |
| `npm run preview` | Preview the production build locally    |

## Environment variables

| Variable             | Default                       | Notes                       |
| -------------------- | ----------------------------- | --------------------------- |
| `VITE_API_BASE_URL`  | `https://note-api.test/api`   | Base URL of the Laravel API |

Variables are read at build time. Restart the dev server after changing `.env`.

## Routes

| Path                | Name           | Auth?    | Purpose                  |
| ------------------- | -------------- | -------- | ------------------------ |
| `/login`            | `login`        | Guest    | Sign in                  |
| `/register`         | `register`     | Guest    | Create account           |
| `/notes`            | `notes`        | Required | List of the user's notes |
| `/notes/new`        | `note-create`  | Required | Create a new note        |
| `/notes/:id`        | `note-detail`  | Required | View a note              |
| `/notes/:id/edit`   | `note-edit`    | Required | Edit a note              |

Anything unknown is redirected to `/notes`.

## How it works

1. **Auth** — `LoginView` / `RegisterView` POST to `/login` or `/register`. The returned token is stored in `localStorage` and put on Pinia's `useAuthStore`.
2. **API client** — [`src/services/api.js`](src/services/api.js) creates a single axios instance, attaches `Authorization: Bearer <token>` on every request, and on a `401` response wipes the session and bounces to `/login`.
3. **Guarded navigation** — [`src/router/index.js`](src/router/index.js) uses `meta.requiresAuth` / `meta.guest` flags + a `beforeEach` guard to redirect appropriately.
4. **Notes store** — [`src/stores/notes.js`](src/stores/notes.js) wraps the CRUD endpoints, normalizes Laravel's paginator shape, and exposes `loading` / `saving` / `error` flags consumed by the views.

## Project structure

```
src/
├── components/      # Reusable UI components (AppHeader)
├── router/          # Vue Router config + auth guards
├── services/        # Axios instance with auth interceptor
├── stores/          # Pinia stores (auth, notes)
├── views/           # Route-level views (Login, Register, Notes, NoteForm, NoteDetail)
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

See the [note-api README](https://github.com/msofiullahs/note-api) for full request/response payloads.

## Troubleshooting

- **CORS errors** — make sure `note-api` allows the dev origin (`http://localhost:5173`) in its CORS config.
- **`Network Error` on every request** — double-check `VITE_API_BASE_URL` in `.env` and that the backend is reachable (`curl https://note-api.test/api/notes`).
- **401 loop** — clear `localStorage` (`auth_token`, `auth_user`) and sign in again. This usually means the saved token was revoked server-side.
