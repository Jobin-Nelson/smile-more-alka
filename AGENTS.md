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
├── App.tsx           # Main app component - state management for year/question selection
├── main.tsx          # Entry point
├── index.css         # Global styles with Tailwind imports
├── components/
│   ├── Header.tsx    # App header with "Active Development" notice
│   ├── Button.tsx    # Reusable button component
│   ├── QnList.tsx    # Year list sidebar component
│   └── QnTest.tsx    # Question display with navigation (prev/next)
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

### Data Structure
Questions organized by year in `App.tsx`:
```typescript
{
  year: number,
  questions: [
    { num: number, question: string, choices: string[], answer: number }
  ]
}
```

### Component Props
- Explicit TypeScript interfaces for component props
- Event handlers passed as props (e.g., `onNext`, `onPrev`, `selectYear`)

### Styling
- Tailwind CSS utility classes
- `tailwind-merge` for class name merging
- Responsive design with flexbox/grid utilities

## Important Notes
- **Always use `pnpm`** instead of `npm` for package management
- The project uses `package-lock.json` currently but should migrate to `pnpm-lock.yaml`
- TypeScript config uses project references (`tsconfig.app.json` for app, `tsconfig.node.json` for Vite config)
- ESLint configured with flat config (`eslint.config.js`)

## Git Workflow
- Current branch: `fix/attempt-result`
- Main branch: `main`
- Recent commits focus on: button interactivity, year list/question test separation, skeleton components, header

## Testing
No test framework configured yet. Consider adding Vitest + React Testing Library when tests are needed.