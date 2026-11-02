# Study Feature — Implementation Plan (bottom-up, TDD)

## Architecture principle
Pure logic first → thin hook → components → navigation wiring.
Each layer tested before the next is built.

---

## Step 1 — Navigation setup ✅
- [x] Add `study` to `APP_ROUTER_PATH` in `src/constants/router.ts`
- [x] Add `StudyScreen` params to `TopicStackParamList` in `src/types/navigation.ts`
- [x] Register `StudyScreen` in `BottomTabs/index.tsx` (TopicTabStack)
- [x] Wire `bell-check-outline` button in `TopicScreen` to navigate to StudyScreen

---

## Step 2 — Data model & types ✅
- [x] Create `src/features/study/types.ts`:
  ```ts
  type Stage = "learn" | "translate" | "write"
  type StatusFilter = "all" | "new" | "translate" | "write" | "done"

  type StudySessionState = {
    stage: Stage
    statusFilter: StatusFilter
    favoritesOnly: boolean
    currentIndex: number
  }

  type StudySessionAction =
    | { type: "SET_STAGE"; stage: Stage }
    | { type: "SET_STATUS_FILTER"; filter: StatusFilter }
    | { type: "TOGGLE_FAVORITES" }
    | { type: "GO_NEXT"; total: number }
    | { type: "GO_PREV" }
    | { type: "RESET_INDEX" }
  ```

---

## Step 3 — Pure functions + tests (TDD) ✅

### 3a — `studySessionReducer`
- [x] Create `src/features/study/studySessionReducer.ts`
- [ ] Create `src/features/study/studySessionReducer.test.ts`
- [ ] Cases to test:
  - SET_STAGE changes stage, resets currentIndex to 0
  - SET_STATUS_FILTER changes filter, resets currentIndex to 0
  - TOGGLE_FAVORITES flips boolean, resets currentIndex to 0
  - GO_NEXT increments index, clamps at total-1
  - GO_NEXT when total=0 keeps index at 0
  - GO_PREV decrements index, clamps at 0
  - RESET_INDEX sets currentIndex to 0

### 3b — `filterWords`
- [ ] Create `src/features/study/filterWords.ts`
- [ ] Create `src/features/study/filterWords.test.ts`
- [ ] Cases to test:
  - statusFilter "all" returns all words
  - statusFilter "new" returns only words with status "new"
  - favoritesOnly filters by marker "star-yellow"
  - combined filter (status + favorites)
  - **edge case**: returns [] when no words match — consumers must handle 0-length

### 3c — `buildOptions`
- [ ] Create `src/features/study/buildOptions.ts`
- [ ] Signature: `buildOptions(correct: WordItemType, pool: WordItemType[], random?: () => number): string[]`
  - inject `random` for deterministic tests (default `Math.random`)
- [ ] Returns array of 4 UA translations, shuffled, always includes correct
- [ ] Create `src/features/study/buildOptions.test.ts`
- [ ] Cases to test:
  - always contains correct answer
  - returns exactly 4 items when pool has ≥ 4 words
  - **edge case**: pool has 2 words → returns 2 items (all available), no duplicates
  - **edge case**: pool has 1 word (correct only) → returns ["correct"] — UI must handle
  - deduplication: never repeats same translation
  - deterministic with injected random

### 3d — `checkWrittenAnswer`
- [ ] Create `src/features/study/checkWrittenAnswer.ts`
- [ ] Create `src/features/study/checkWrittenAnswer.test.ts`
- [ ] Logic: trim + lowercase + normalize apostrophes + compare
- [ ] Cases to test:
  - exact match → true
  - leading/trailing whitespace ignored
  - case insensitive
  - **edge case**: straight apostrophe `'` (U+0027) vs curly `'` (U+2019) → both match
  - **edge case**: empty input → false
  - **edge case**: empty correct answer → false (defensive)

### 3e — `applyStatusChange`
- [ ] Create `src/features/study/applyStatusChange.ts`
- [ ] Create `src/features/study/applyStatusChange.test.ts`
- [ ] Status transition table:
  | Stage     | Result  | Old status           | New status    |
  |-----------|---------|----------------------|---------------|
  | translate | correct | new                  | translate     |
  | translate | correct | translate/write/done | no change     |
  | translate | wrong   | any                  | new           |
  | write     | correct | any                  | write         |
  | write     | wrong   | any                  | new           |
- [ ] Cases to test:
  - all rows in table above
  - **edge case**: translate correct + status already "translate" → returns same status (idempotent)
  - **edge case**: write correct + status already "write" → returns same status (idempotent)
  - learn stage → returns unchanged status (learn has no checking)

---

## Step 4 — `useStudySession` hook ✅
- [x] Create `src/features/study/hooks/useStudySession.ts`
- [ ] Uses `useReducer(studySessionReducer, initialState)`
- [ ] Accepts: `words: WordItemType[]`, `changeWordStatus: (word, status) => void`
- [ ] Derives via `useMemo`:
  - `filteredWords = filterWords(words, state.statusFilter, state.favoritesOnly)`
  - `currentWord = filteredWords[state.currentIndex] ?? null`
  - `options = buildOptions(currentWord, filteredWords)` (only when stage = "translate")
- [ ] Resets `currentIndex` (dispatches RESET_INDEX) when `filteredWords.length` changes
- [ ] Exposes:
  - state fields: `stage`, `statusFilter`, `favoritesOnly`, `currentIndex`
  - derived: `filteredWords`, `currentWord`, `total`, `options`
  - actions: `setStage`, `setStatusFilter`, `toggleFavoritesOnly`, `goNext`, `goPrev`
  - `handleCheck(correct: boolean)` — calls `applyStatusChange`, then `changeWordStatus` if status changed, then `goNext`

---

## Step 5 — `useResultFeedback` hook ✅
- [x] Create `src/features/study/hooks/useResultFeedback.ts`
- [ ] Uses `Animated.Value` for opacity/color flash
- [ ] `trigger(correct: boolean)`: starts animation, schedules `onComplete` via `setTimeout`
- [ ] Returns `{ animatedStyle, trigger, isAnimating }`
- [ ] **edge case**: if `trigger` called again while animating — cancel previous timer, restart
- [ ] **edge case**: `useEffect` cleanup cancels pending `setTimeout` on unmount to prevent setState on unmounted component

---

## Step 6 — ProgressBar component ✅
- [x] Create `src/features/study/components/ProgressBar/index.tsx`
- [ ] Create `src/features/study/components/ProgressBar/styles.ts`
- [ ] Props: `current: number`, `total: number`
- [ ] Animated fill: `Animated.Value` → width %
- [ ] Label: "Checking {current} of {total}"
- [ ] **edge case**: total=0 → show empty bar, label "No words"

---

## Step 7 — StageToggle component ✅
- [x] Create `src/features/study/components/StageToggle/index.tsx`
- [ ] Create `src/features/study/components/StageToggle/styles.ts`
- [ ] 3 icon buttons: `eye-outline` / `translate` / `pencil-outline`
- [ ] Active stage highlighted with primary color
- [ ] Props: `stage: Stage`, `onStageChange: (stage: Stage) => void`

---

## Step 8 — SessionFilters component ✅
- [x] Create `src/features/study/components/SessionFilters/index.tsx`
- [ ] Create `src/features/study/components/SessionFilters/styles.ts`
- [ ] Dropdown (react-native-paper `Menu`) for status filter options
- [ ] IconButton heart for favorites toggle
- [ ] Props: `statusFilter`, `favoritesOnly`, `onStatusChange`, `onToggleFavorites`

---

## Step 9 — LearnCard component ✅
- [x] Create `src/features/study/components/LearnCard/index.tsx`
- [ ] Create `src/features/study/components/LearnCard/styles.ts`
- [ ] Shows: EN word (large), play audio button (reuse `useAudioPlayer`), UA translation
- [ ] No answer checking — passive review only

---

## Step 10 — TranslateCard component ✅
- [x] Create `src/features/study/components/TranslateCard/index.tsx`
- [ ] Create `src/features/study/components/TranslateCard/styles.ts`
- [ ] Props: `word`, `options: string[]`, `onCheck: (correct: boolean) => void`, `animatedStyle`
- [ ] Shows: EN word + radio-style option list
- [ ] "Check" button disabled until option selected
- [ ] Result flash via `animatedStyle` from `useResultFeedback`
- [ ] **edge case**: `options.length < 4` — render only available options, no crash

---

## Step 11 — WriteCard component ✅
- [x] Create `src/features/study/components/WriteCard/index.tsx`
- [ ] Create `src/features/study/components/WriteCard/styles.ts`
- [ ] Props: `word`, `onCheck: (correct: boolean) => void`, `animatedStyle`
- [ ] Shows: UA translation + autofocused TextInput
- [ ] Submit on Enter key (`returnKeyType="done"`, `onSubmitEditing`)
- [ ] "Check" button
- [ ] On wrong: show correct answer below input
- [ ] Result flash via `animatedStyle`
- [ ] **edge case**: input cleared when word changes (key={word.id})

---

## Step 12 — EmptyState component ✅
- [x] Create `src/features/study/components/EmptyState/index.tsx`
- [ ] Shown when `filteredWords.length === 0`
- [ ] Message: "No words match the current filters"
- [ ] Button to reset filters

---

## Step 13 — StudyScreen (wire everything) ✅
- [x] Flesh out `src/screens/study/StudyScreen/StudyScreen.tsx`
- [ ] Create `src/screens/study/StudyScreen/styles.ts`
- [ ] Uses `useCurrentTopic` for words + `changeWordStatus`
- [ ] Uses `useStudySession` with words from topic
- [ ] Layout:
  ```
  ProgressBar
  StageToggle + SessionFilters (row)
  ─────────────────────────────────
  [EmptyState | LearnCard | TranslateCard | WriteCard]
  ─────────────────────────────────
  ← prev     current/total     next →
  ```
- [ ] Swipe left/right via `PanResponder` → `goNext` / `goPrev`
- [ ] Disable swipe while `isAnimating`

---

## File structure (result)

```
src/
├── features/
│   └── study/
│       ├── types.ts
│       ├── studySessionReducer.ts
│       ├── studySessionReducer.test.ts
│       ├── filterWords.ts
│       ├── filterWords.test.ts
│       ├── buildOptions.ts
│       ├── buildOptions.test.ts
│       ├── checkWrittenAnswer.ts
│       ├── checkWrittenAnswer.test.ts
│       ├── applyStatusChange.ts
│       ├── applyStatusChange.test.ts
│       ├── hooks/
│       │   ├── useStudySession.ts
│       │   └── useResultFeedback.ts
│       └── components/
│           ├── ProgressBar/
│           ├── StageToggle/
│           ├── SessionFilters/
│           ├── LearnCard/
│           ├── TranslateCard/
│           ├── WriteCard/
│           └── EmptyState/
└── screens/
    └── study/
        └── StudyScreen/
            ├── StudyScreen.tsx
            └── styles.ts
```