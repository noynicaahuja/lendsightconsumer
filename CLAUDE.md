# CLAUDE.md — LendSight Consumer

This file provides context and conventions for AI assistants (Claude Code and others) working in this repository. Keep it up to date as the codebase evolves.

---

## Project Overview

**lendsightconsumer** is the consumer-facing application for the LendSight platform — a financial services product that surfaces lending insights to end users. The application allows consumers to compare financial products (CDs, savings accounts, mortgages, loans) across multiple banks in their region.

The current implementation covers a **Compare CD Rates** dashboard with:
- A dark sidebar for product navigation
- Filter controls and sort functionality
- AI-powered natural language search over rate data
- Key stat cards (Best APY, Lowest Penalty)
- A multi-column bank comparison table

---

## Repository Structure

```
lendsightconsumer/
├── CLAUDE.md               # This file
├── index.html              # Vite HTML entry point
├── package.json            # Node dependencies
├── vite.config.ts          # Vite build configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Vite node context
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── src/
    ├── main.tsx            # React app entry point
    ├── App.tsx             # Root layout (Sidebar + main content)
    ├── index.css           # Global styles + Tailwind directives
    └── components/
        ├── Sidebar.tsx     # Dark sidebar with nav sections and location
        └── CDComparePage.tsx  # CD rate comparison page (filter bar, stats, AI search, table)
```

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Framework  | React 18 + TypeScript (strict)    |
| Build tool | Vite 5                            |
| Styling    | Tailwind CSS 3                    |
| State      | Local component state (useState)  |
| CI/CD      | GitHub Actions (to be configured) |
| Testing    | (to be configured)                |

---

## Development Workflow

### Prerequisites

```bash
node --version   # v18+ required
npm --version    # v9+ recommended
```

### Setup

```bash
git clone https://github.com/noynicaahuja/lendsightconsumer.git
cd lendsightconsumer
npm install
npm run dev      # starts dev server at http://localhost:5173
```

### Available Scripts

```bash
npm run dev        # Vite dev server with HMR
npm run build      # TypeScript check + Vite production build
npm run preview    # Serve the production build locally
npm run lint       # ESLint across src/
npm run typecheck  # tsc --noEmit (type check without emitting)
```

### Environment Variables

No environment variables are required for the current static frontend. When API integration is added:
- Document all keys in `.env.example` with empty values
- Never commit `.env` files — inject secrets at deploy time

---

## Git Conventions

### Branching

- **`main`** — production-ready code; protected branch, requires PR + review
- **`develop`** — integration branch for feature work
- **`feature/<short-description>`** — new features
- **`fix/<short-description>`** — bug fixes
- **`chore/<short-description>`** — dependency updates, tooling
- **`claude/<description>`** — branches created by Claude Code

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`

**Examples:**
```
feat(cd-compare): add AI search bar to rate comparison page
fix(sidebar): correct active state highlight on nav items
chore: upgrade Tailwind to v3.4
docs: update CLAUDE.md with real tech stack
```

### Pull Requests

- One logical change per PR
- Link the related GitHub issue in the PR description
- Require at least one approving review before merging
- Squash-merge feature branches into `main`

---

## Code Conventions

### General

- Prefer explicit over implicit — name things clearly
- No `console.log` in committed code
- Handle errors at boundaries; don't swallow exceptions silently
- Delete dead code; don't comment it out

### TypeScript

- `strict: true` is enabled — all code must satisfy strict checks
- Prefer `interface` over `type` for object shapes
- Use `unknown` over `any`; avoid `any` entirely in new code
- Co-locate types with the component/module that owns them; export shared types from `src/types/`

### Component Conventions

- One component per file; file name matches the component name (PascalCase)
- Sub-components used only within a single file may be defined in that file (see `CDComparePage.tsx`)
- Props interfaces are defined immediately above the component
- Static data (e.g., bank rows, nav items) is declared as typed `const` arrays at the top of the file

### Styling

- Use Tailwind utility classes as the primary styling mechanism
- Custom design tokens (brand colors, sidebar background) are defined in `tailwind.config.js`
- Reusable compound styles (`.nav-item`, `.filter-pill`, `.stat-card`) live in `src/index.css` under `@layer components`
- Avoid inline `style` props except for truly dynamic values (e.g., bank logo color from data)

### Financial Data Handling

- **Never use floating-point arithmetic on currency or rate values.** Use integer arithmetic (basis points) or a decimal library when calculations are needed.
- All APY/APR/rate values are stored and passed as pre-formatted display strings (e.g., `"2.3% - 4.1%"`) — do not perform math on them without parsing to a proper decimal type first.
- Never expose raw financial figures in client-facing error messages.

---

## Testing

> Testing infrastructure is not yet configured. When added:

```bash
npm test              # Run all unit tests
npm run test:watch    # Watch mode
npm run test:e2e      # End-to-end tests
npm run test:coverage # Coverage report
```

### Conventions (target)

- Unit-test all utility functions and data transformations
- Integration-test API service calls with mocked responses
- E2E tests cover: page load, filter interactions, AI search, table rendering
- Test file naming: `<Component>.test.tsx` co-located with the source file

---

## Linting and Formatting

```bash
npm run lint          # ESLint
npm run typecheck     # TypeScript strict check
```

Configure Prettier when added — all formatting checks should run in CI before merge.

---

## CI/CD

> GitHub Actions workflows are not yet configured. Planned stages:

1. **Lint & Type Check** — every push and PR
2. **Unit Tests** — every push and PR
3. **Build** — verify Vite build succeeds
4. **Deploy Preview** — PR previews via Vercel/Netlify (if configured)
5. **Deploy Production** — on merge to `main`

---

## Security Considerations

- All user input (AI search, filters) must be validated before being sent to any backend API
- Use parameterized queries — never interpolate user input into SQL
- PII and financial data must be encrypted at rest when persisted
- Follow OWASP Top 10; prioritize injection, authentication, and sensitive data exposure
- Run `npm audit` regularly and address high/critical vulnerabilities promptly

---

## Domain Glossary

| Term              | Meaning                                                       |
|-------------------|---------------------------------------------------------------|
| Consumer          | End user of the LendSight platform                            |
| CD                | Certificate of Deposit — a fixed-term savings product         |
| APY               | Annual Percentage Yield — effective annual return on deposits |
| APR               | Annual Percentage Rate — annualized cost of credit            |
| Relationship Rate | Rate available to existing bank customers                     |
| Withdrawal Penalty| Fee (in days of interest) for early CD termination            |
| MMA               | Money Market Account                                          |
| LTV               | Loan-to-Value ratio                                           |
| DTI               | Debt-to-Income ratio                                          |
| Soft pull         | Credit inquiry that does not affect consumer credit score     |
| Hard pull         | Credit inquiry that appears on the consumer credit report     |

---

## AI Assistant Notes

When working in this repository:

1. **Read before editing** — always read a file fully before modifying it
2. **Minimal changes** — make the smallest correct change to satisfy the task; do not refactor surrounding code unless asked
3. **No secrets** — never hard-code credentials, API keys, or tokens
4. **Financial precision** — always use integer/decimal math for monetary values; never `float`
5. **Follow existing patterns** — match the naming, structure, and Tailwind class style of existing components
6. **Sub-components** — it is acceptable to define small helper components (icons, cards) in the same file as their parent if they are not reused elsewhere
7. **Test coverage** — add or update tests for any logic changes (once testing is configured)
8. **Update CLAUDE.md** — if you discover conventions, structure, or workflows not documented here, add them

---

*Last updated: 2026-02-19*
