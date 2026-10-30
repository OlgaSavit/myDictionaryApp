# myDictionaryApp

React Native app (TypeScript). Source code lives in `src/`.

## Project structure

- `src/api/` — HTTP client (`api/index.ts`) and request functions (`api/requests/*`)
- `src/features/<feature>/` — feature modules: components, hooks, utils
- `src/screens/` — screen components wired to navigation
- `src/components/ui/` — shared UI components
- `src/app/navigation/` — navigators
- `src/store/` — state and middleware
- `src/theme/`, `src/providers/`, `src/hooks/` — theming and shared hooks

## Commands

- Tests: `npm test`
- Coverage (LCOV → `coverage/lcov.info`): `npm run coverage`
- Type check: `npx tsc --noEmit`

## Quality gates (for /ub-mode)

Tools are installed in `~/tools/` (crapper, dryer, mutator side by side).
Always pass source paths explicitly. Never analyze `android/`, `ios/`, `node_modules/`.

| Gate | Command | Pass condition |
|------|---------|----------------|
| CRAP | `npm run q:crap:changed` | exit 0, every changed function CRAP < 10 |
| CRAP (full) | `npm run coverage && npm run q:crap` | exit 0 |
| Duplication | `npm run q:dry` | no new pair with score >= 0.8 |
| Mutation | `npm run q:mutate -- <file>` | exit 0, no surviving mutants |

Raw commands if the npm scripts are missing:

```bash
~/tools/crapper/crapper --use-existing-coverage --threshold 10 src
~/tools/dryer/dryer --threshold 0.8 src
~/tools/mutator/mutator --max-workers 2 --test-command "npx jest --ci --silent --maxWorkers=1" <file>
```

Rules for the gates:
- Run mutator on ONE file at a time, never on the whole tree. Prefer pure modules (utils, normalizers, API helpers).
- If almost all mutants survive in a file imported via a path alias, stop and report it: the mutation overlay may not resolve aliased imports. Do not "fix" tests to chase that result.
- Reports are written to `.metrics/` (git-ignored). Do not commit them.

## Testing

- Use `@testing-library/react-native`: render, `fireEvent`, `findByText`. Test behavior the user sees.
- Test hooks through their public result (`renderHook`), not their internals.
- No snapshot tests for logic. Never run `jest -u` to make a failing test pass.
- Mock the network at the `src/api` boundary, not inside hooks.

## Architecture rules

- Business logic goes into pure functions (`utils.ts` next to the feature); hooks only wire state and effects.
- Parse and validate API responses once, in `src/api` or a `normalize*` function. Inside the app, trust the types.
- No `any`, no `@ts-ignore`, no non-null `!` to silence the compiler.
- Keep platform files (`*.ios.tsx` / `*.android.tsx`) as thin as possible. Ask before merging such pairs even if dryer flags them.

## Known hotspots (baseline, before ub-mode)

Do not refactor these unless the task touches them. When a task does, split before adding.

- High complexity: `useWordForm` (CC 43), `useTopicForm` (30), `useCurrentTopic` (28), `useLogin` (22), `TopicsListView` (17), `usePaginatedTopics` (16).
- Duplicated decision: `getMessage` exists in `useLogin`, `useRegistration`, `useTopicForm`, `useWordForm` → candidate for one shared `src/api/getErrorMessage.ts`.
- Duplicated decision: `normalizeTopicsResponse` exists in both `features/topics/utils` and `features/topics/hooks/useFastenedTopics`.
- dryer: `src/api/requests/topic.ts` lines 25–32 and 34–41 are structurally identical (score 1.00).

## Git

- Work on a feature branch. Small ordered commits: why, what changed, how it was proven.
- Push the branch and open a PR. Never push to `main`.
- Never delete files, branches or worktrees without asking first.
