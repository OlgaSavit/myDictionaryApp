# My Dictionary

A mobile app for learning English vocabulary: organize words into topics, practise them in a study mode, and track your progress.

Built with React Native (Expo) and TypeScript.

## Features

- **Topics** — create, edit, delete and pin topics; paginated list with an "only mine" filter; share topics with other users
- **Words** — add words with phonetics, translation and emoji; automatic translation via the API; search by words inside a topic; pronunciation playback; favorites
- **Progress statuses** — every word moves through `new` → `translate` → `write` → `done`, with optimistic updates
- **Study mode** — learn, translate and write stages with swipe navigation, status and favorites filters
- **Home** — personal progress card and a leaderboard of top users
- **Profile** — user profile screen
- **Auth** — sign up and sign in with email and password; the JWT is persisted between sessions
- **Themes** — Material Design 3 with light and dark mode

## Tech stack

| Area | Tools |
|---|---|
| App | React Native 0.81, Expo SDK 54 (New Architecture), React 19, TypeScript |
| Navigation | React Navigation 7 (bottom tabs, native stack, drawer) |
| State | Zustand (persisted with AsyncStorage) |
| Forms | React Hook Form + Yup |
| UI | React Native Paper (Material 3), Reanimated 4 |
| Networking | Axios with a single client and interceptors |
| Testing | Jest, React Native Testing Library |
| Quality | ESLint (typescript-eslint, react-hooks), Prettier, GitHub Actions |
| Builds | EAS Build |

## Project structure

```
src/
  api/          HTTP client, request functions, response normalization and error helpers
  app/          navigators
  features/     feature modules (auth, home, topics, words, study): components, hooks, pure logic
  screens/      screens wired to navigation
  components/   shared UI components
  store/        Zustand stores and middleware
  theme/, providers/, hooks/   theming and shared hooks
```

Business logic lives in pure functions next to each feature (for example `features/study/studySessionReducer.ts`, `filterWords.ts`, `checkWrittenAnswer.ts`). Hooks only connect state and side effects, and API responses are normalized once in `src/api`.

## Getting started

Requirements: Node.js 24, pnpm 9, Xcode (iOS) or Android Studio (Android).

```bash
pnpm install
pnpm start          # Expo dev server
pnpm ios            # build and run on the iOS simulator
pnpm android        # build and run on an Android emulator
```

The app talks to a separate backend; its base URL is set in `src/config/env.ts`.

## Scripts

| Command | What it does |
|---|---|
| `pnpm test` | run all tests |
| `pnpm coverage` | tests with a coverage report |
| `pnpm lint` | ESLint |
| `pnpm format` / `pnpm format:check` | Prettier |
| `npx tsc --noEmit` | type check |

CI runs install, lint, format check, type check and tests on every pull request.

## Testing approach

- Pure logic (reducers, filters, answer checking, normalizers) is tested directly.
- Hooks are tested through their public result with `renderHook`, including race conditions such as a stale response arriving after the user switched topics.
- Components are tested by what the user sees (`render`, `fireEvent`, `findByText`), not by snapshots.
- The network is mocked at the `src/api` boundary.

happens on feature branches with small commits, and every PR goes through CI and code review (including automated review) before merging.