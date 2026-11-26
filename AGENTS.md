# AGENTS.md - Smile More Alka (NEET MDS Prep Guide)

## Project Overview

A web application to guide students studying for the NEET MDS (Master of Dental Surgery) exam. Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin)
- **Package Manager**: **pnpm** (preferred over npm)
- **Linting**: ESLint with TypeScript ESLint, React Hooks, React Refresh plugins
- **Type Checking**: TypeScript 6 (project references via tsconfig.app.json, tsconfig.node.json)

## Project Structure

```
src/
├── App.tsx                    # Main app component - state management for year/question selection
├── main.tsx                   # Entry point
├── index.css                  # Global styles with Tailwind imports
├── data/
│   └── questions.json         # Question data (organized by year)
├── hooks/
│   └── useSpacedRepetition.ts # Spaced repetition hook (SM-2 algorithm)
├── lib/
│   └── spaced-repetition.ts   # SM-2 algorithm implementation & localStorage persistence
├── types/
│   └── spaced-repetition.ts   # Type definitions for spaced repetition
└── components/
    ├── Header.tsx             # App header with "Active Development" notice
    ├── Button.tsx             # Reusable button component
    ├── QnList.tsx             # Year list sidebar component (with due count badges)
    ├── QnTest.tsx             # Question display with navigation & SR quality rating
    └── QualityRating.tsx      # Quality rating buttons (Again/Hard/Good/Easy)
```

## Development Commands

```bash
# Install dependencies (use pnpm)
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Lint code
pnpm lint

# Preview production build
pnpm preview
```

## Key Patterns & Conventions

### State Management

- Uses React `useState` for local component state (selected year, question number)
- State lifted to `App.tsx` and passed down via props
- Handler functions (`selectYear`, `selectQn`, `onPrev`, `onNext`) defined in parent
- **Spaced Repetition**: Managed via `useSpacedRepetition` hook with localStorage persistence

### Data Structure

#### Questions (src/data/questions.json)

Organized by year:

```json
[
  {
    "year": 2023,
    "questions": [
      { "num": 1, "question": "...", "choices": [...], "answer": 2 }
    ]
  }
]
```

#### Spaced Repetition State (SRState)

Per-question SM-2 algorithm state:

```typescript
interface SRState {
  questionId: QuestionId; // e.g., "2023-1"
  easeFactor: number; // Default 2.5, min 1.3
  interval: number; // Days until next review (0 = new)
  repetitions: number; // Successful consecutive recalls
  nextReviewDate: string; // ISO date string
  lastReviewed?: string; // ISO date string
  totalAttempts: number; // All attempts
  correctAttempts: number; // Only correct attempts
}
```

#### Attempt History (AttemptRecord)

```typescript
interface AttemptRecord {
  questionId: QuestionId;
  timestamp: string; // ISO date string
  quality: number; // SM-2 quality rating 0-5
  responseTimeMs?: number; // Optional: time to answer
  isCorrect: boolean;
}
```

### Component Props

- Explicit TypeScript interfaces for component props
- Event handlers passed as props (e.g., `onNext`, `onPrev`, `selectYear`, `onRecordAttempt`)
- **QnTest** receives: `questionId`, `srState`, `isDue`, `onRecordAttempt`

### Spaced Repetition (SM-2 Algorithm)

- **Algorithm**: SM-2 (Anki-style) with ease factor, intervals, and quality ratings (0-5)
- **Quality Ratings**: 1=Again (<1min), 3=Hard (<10min), 4=Good (<1day), 5=Easy (4+ days)
- **Persistence**: localStorage (keys: `smile-more-sr-states`, `smile-more-attempt-history`)
- **Question ID**: Composite key format `"year-num"` (e.g., `"2023-1"`)
- **Integration**: `useSpacedRepetition` hook provides `recordAttempt`, `getState`, `isDue`, `getDueCount`, `generateQuestionId`

### Styling

- Tailwind CSS utility classes
- `tailwind-merge` for class name merging
- Responsive design with flexbox/grid utilities

## Important Notes

- **Always use `pnpm`** instead of `npm` for package management
- TypeScript config uses project references (`tsconfig.app.json` for app, `tsconfig.node.json` for Vite config)
- ESLint configured with flat config (`eslint.config.js`)
- Questions now loaded from `src/data/questions.json` (imported in App.tsx)
- Spaced repetition state persists across sessions via localStorage

## Tools Available

- Playwright cli

### Conventions

- Save screenshots to `./screenshots/` with descriptive names
- Return structured JSON where possible using page.evaluate()

## Git Workflow

- Current branch: `feat/spaced-repitition`
- Main branch: `main`
- Recent commits: spaced repetition implementation (SM-2 algorithm, localStorage persistence, quality rating UI, due count badges)

## Testing

No test framework configured yet. Consider adding Vitest + React Testing Library when tests are needed.
