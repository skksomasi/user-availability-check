# User Identity Verification — Angular 21

A production-ready **User Availability Checker** built as part of a Lead Frontend Developer assessment.

---

## Screenshots

**Form — Idle**
![Idle](screenshots/Idle.png)

**Checking...**
![Checking](screenshots/Checking.png)

**Available**
![Available](screenshots/Available.png)

**Taken**
![Taken](screenshots/Taken.png)

**Error**
![Error](screenshots/Error.png)

---

## What This App Does

A single-page form where a user types a **username** and gets instant feedback on whether it is available or already taken — without hitting a real backend.

States the UI reflects:

- **Idle** — page just loaded, nothing typed yet
- **Checking...** — user has typed 3+ characters and the app is querying (debounced)
- **Available** — username is free to use (green pill)
- **Taken** — username already exists (red pill)
- **Error** — simulated network failure with a retry link (yellow pill)

On submit, the final payload is logged to the browser console.

---

## Tech Stack

| Technology      | Version  | Why it's here                                                                      |
| --------------- | -------- | ---------------------------------------------------------------------------------- |
| Angular         | 21       | Latest stable — standalone components, new control flow (`@if`, `@for`, `@switch`) |
| NgRx Store      | 19       | Global state for check status, error message, checked username                     |
| NgRx Effects    | 19       | Handles the async service call, cancels in-flight requests via `switchMap`         |
| RxJS            | 7        | `debounceTime`, `distinctUntilChanged`, `switchMap`, `catchError`, `filter`        |
| Angular Signals | built-in | Local UI state — `signal()` for focus, success, submitted flags                    |
| Reactive Forms  | built-in | `FormBuilder`, sync validators, async validator                                    |

---

## Project Structure

```
src/app/
├── core/
│   └── services/
│       └── username-check.service.ts     ← mock HTTP with delay + random error
├── shared/
│   └── validators/
│       └── username-async.validator.ts   ← reusable async validator factory
├── features/
│   └── user-identity/
│       ├── store/
│       │   ├── user-identity.actions.ts  ← NgRx action group
│       │   ├── user-identity.reducer.ts  ← status state machine
│       │   ├── user-identity.selectors.ts
│       │   └── user-identity.effects.ts  ← async check + save side effects
│       ├── user-identity.component.ts
│       ├── user-identity.component.html
│       └── user-identity.component.scss
└── app.config.ts                         ← provideStore, provideEffects
```

---

## How to Run

```bash
npm install
ng serve
```

Open `http://localhost:4200`

---

## Key Technical Decisions

### Debounce — no API call on every keystroke

```
valueChanges → debounceTime(400) → distinctUntilChanged() → filter(len >= 3)
```

The app waits 400ms after the user stops typing before dispatching. Typing quickly fires only one check, not one per character.

### switchMap — cancels stale requests

Inside the NgRx effect, `switchMap` automatically cancels any in-flight observable when a new username arrives. No race conditions, no stale results.

### catchError inside switchMap — stream stays alive

```ts
switchMap(({ username }) =>
  service.checkAvailability(username).pipe(
    map(...),
    catchError(...) // ← inside, not outside
  )
)
```

If `catchError` were outside `switchMap`, one network error would kill the entire effect permanently. Placing it inside means each request fails independently and the stream keeps listening.

### Reusable async validator

`usernameAvailabilityValidator()` is a plain factory function in `shared/validators`. Any `FormControl` anywhere in the app can use it with one line — no component coupling.

### Signals for local state

`saveSuccess`, `usernameFocused`, and `submitted` are local to the component and don't belong in the global store. Angular Signals handle this cleanly without `BehaviorSubject` boilerplate.

---

## Testing the States

Use the clickable chips at the bottom of the form:

| Chip           | Expected result |
| -------------- | --------------- |
| `admin`        | Taken           |
| `root`         | Taken           |
| `test`         | Taken           |
| `angular`      | Taken           |
| `newuser_42 ✓` | Available       |

Or type any username not in that list to see the Available state.
The Error state appears randomly (~10% of checks) to simulate network failures.
