# CLAUDE.md — LendSight Consumer

This file provides context and conventions for AI assistants (Claude Code and others) working in this repository. Keep it up to date as the codebase evolves.

---

## Project Overview

**lendsightconsumer** is the consumer-facing application for the LendSight platform — a financial services product that surfaces lending insights to end users. This repository contains the frontend and/or backend services that consumers interact with directly.

> **Note:** This repository was initialized without an initial commit. Update this section as the tech stack and architecture are established.

---

## Repository Structure

```
lendsightconsumer/
├── CLAUDE.md               # This file
├── README.md               # Project README (add when repo is bootstrapped)
├── package.json            # Node dependencies (if applicable)
├── src/                    # Application source code
│   ├── components/         # UI components (if frontend)
│   ├── pages/              # Page-level components or route handlers
│   ├── services/           # API clients and business logic
│   ├── utils/              # Shared utilities and helpers
│   └── types/              # TypeScript type definitions
├── tests/                  # Test suites
│   ├── unit/               # Unit tests
│   ├── integration/        # Integration tests
│   └── e2e/                # End-to-end tests
├── public/                 # Static assets (if web frontend)
├── docs/                   # Additional documentation
└── .github/                # GitHub Actions workflows and PR templates
```

> Update this tree once the project is bootstrapped with actual directories.

---

## Tech Stack

> Fill in once the stack is established. Common patterns for a consumer fintech app:

| Layer       | Technology (expected)        |
|-------------|------------------------------|
| Frontend    | React / Next.js / TypeScript |
| Styling     | Tailwind CSS / CSS Modules   |
| State       | Redux Toolkit / Zustand      |
| Backend     | Node.js / Python / Go        |
| Database    | PostgreSQL / MongoDB         |
| Auth        | OAuth 2.0 / JWT              |
| CI/CD       | GitHub Actions               |
| Testing     | Jest / Vitest / Playwright   |

---

## Development Workflow

### Prerequisites

Install the required tools before starting:

```bash
# Example — update commands to match the actual stack
node --version    # v18+ recommended
npm --version
```

### Setup

```bash
# Clone the repo
git clone https://github.com/noynicaahuja/lendsightconsumer.git
cd lendsightconsumer

# Install dependencies
npm install        # or: yarn / pnpm install / pip install -r requirements.txt

# Copy environment variables
cp .env.example .env
# Fill in required values in .env

# Start the development server
npm run dev
```

### Environment Variables

Never commit `.env` files. All required environment variable keys should be documented in `.env.example` with empty or placeholder values. Sensitive values (API keys, secrets, DB credentials) must be injected at deploy time via secrets management.

---

## Git Conventions

### Branching

- **`main`** — production-ready code; protected branch, requires PR + review
- **`develop`** — integration branch for feature work (if used)
- **`feature/<short-description>`** — new features
- **`fix/<short-description>`** — bug fixes
- **`chore/<short-description>`** — dependency updates, tooling, non-functional changes
- **`claude/<description>`** — branches created by AI assistants (Claude Code)

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>

[optional body]
[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`

**Examples:**
```
feat(auth): add OAuth2 login flow
fix(dashboard): resolve null pointer on empty loan list
chore: upgrade dependencies to latest minor versions
docs: update CLAUDE.md with project structure
```

### Pull Requests

- Keep PRs focused — one logical change per PR
- Link the related GitHub issue in the PR description
- Require at least one approving review before merge
- Squash-merge feature branches to keep `main` history clean

---

## Code Conventions

### General

- Prefer explicit over implicit — name things clearly
- Avoid abbreviations unless they are universally understood (`id`, `url`, `api`)
- Delete dead code; don't comment it out
- No `console.log` in committed code (use a structured logger)
- Handle errors at the boundaries; don't swallow exceptions silently

### TypeScript (if applicable)

- Enable `strict` mode in `tsconfig.json`
- Prefer `interface` over `type` for object shapes
- Use `unknown` over `any`; avoid `any` entirely in new code
- Export types from a central `types/` directory when shared across modules

### Styling (if applicable)

- Follow the established design system — don't introduce one-off styles
- Use design tokens (colors, spacing, typography) rather than raw values
- Keep component styles co-located with the component file

### Financial Data Handling

- **Never perform floating-point arithmetic on currency values.** Use integer arithmetic (cents/basis points) or a dedicated decimal library (e.g., `decimal.js`, Python's `Decimal`).
- Treat all loan amounts, interest rates, and payment figures as sensitive data — log carefully and never expose in client-facing error messages.
- All monetary display values must pass through a formatting utility that respects locale and currency code.

---

## Testing

### Running Tests

```bash
npm test              # Run all unit tests
npm run test:watch    # Watch mode during development
npm run test:e2e      # End-to-end tests (requires running server)
npm run test:coverage # Generate coverage report
```

### Conventions

- Aim for high coverage on business logic (services, utils, calculations)
- Unit-test pure functions exhaustively; use integration tests for API boundaries
- Mock external services (payment providers, credit bureaus) in unit/integration tests
- E2E tests cover critical user journeys (login, view offers, submit application)
- Test file naming: `<module>.test.ts` co-located with source, or under `tests/`

---

## Linting and Formatting

```bash
npm run lint          # Run ESLint (or equivalent)
npm run lint:fix      # Auto-fix lint errors
npm run format        # Run Prettier (or equivalent)
npm run typecheck     # TypeScript type checking (tsc --noEmit)
```

All lint and format checks run in CI. Fix locally before pushing.

---

## CI/CD

> Update this section once GitHub Actions workflows are added.

Expected pipeline stages:

1. **Lint & Type Check** — fail fast on code quality issues
2. **Unit Tests** — run on every push and PR
3. **Integration Tests** — run on PR to `main` / `develop`
4. **Build** — verify the application compiles successfully
5. **Deploy Preview** — deploy to a staging environment for PR review (if configured)
6. **Deploy Production** — triggered on merge to `main` (manual approval recommended)

---

## Security Considerations

- All user input must be validated and sanitized server-side
- Use parameterized queries — never interpolate user input into SQL
- Apply the principle of least privilege to all service accounts and API keys
- Personally Identifiable Information (PII) and financial data must be encrypted at rest
- Follow OWASP Top 10 guidelines; prioritize injection, authentication, and data exposure risks
- Conduct dependency audits regularly (`npm audit` / `pip-audit`)

---

## Domain Glossary

| Term          | Meaning                                                  |
|---------------|----------------------------------------------------------|
| Consumer      | End user of the LendSight platform                       |
| Offer         | A loan/credit product presented to the consumer          |
| APR           | Annual Percentage Rate — the annualized cost of credit   |
| LTV           | Loan-to-Value ratio                                      |
| DTI           | Debt-to-Income ratio                                     |
| Soft pull      | Credit inquiry that does not affect consumer credit score|
| Hard pull      | Credit inquiry that appears on the consumer credit report|

---

## AI Assistant Notes

When working in this repository:

1. **Read before editing** — always read a file fully before modifying it
2. **Minimal changes** — make the smallest correct change to satisfy the task; do not refactor surrounding code unless asked
3. **No secrets** — never hard-code credentials, API keys, or tokens
4. **Financial precision** — always use integer/decimal math for monetary values; never `float`
5. **Follow existing patterns** — match the naming, structure, and style of existing code
6. **Test coverage** — add or update tests for any logic changes
7. **Update CLAUDE.md** — if you discover conventions, structure, or workflows not documented here, add them

---

*Last updated: 2026-02-19*
