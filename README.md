<div align="center">

# PIOS — Kingdom of Doors

### Unlocking knowledge, one door at a time.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-powered-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Status](https://img.shields.io/badge/status-active%20development-F97316)](#project-status)
[![License](https://img.shields.io/badge/license-proprietary-red)](LICENSE)

**[Play the live demo](https://paulofleall-ux.github.io/pios-showcase/) · [Engineering notes](https://paulofleall-ux.github.io/pios-showcase/#demo-details) · [Continuous integration](https://github.com/paulofleall-ux/pios-showcase/actions/workflows/ci.yml)**

</div>

## Project Overview

PIOS is a gamified educational experience for children ages 5–12. It frames learning as an adventure across themed realms, where missions, practice and visible progress help turn study into exploration.

This repository is an independently implemented portfolio demo. It demonstrates selected engineering practices and a small fictional learning flow without exposing the private application, production services, original educational catalog or proprietary progression logic.

## The Problem

Children need learning experiences that are clear, motivating and appropriate for their stage of development. Traditional practice can feel disconnected from a child's sense of curiosity, while families and education professionals need better ways to understand learning journeys.

## Our Solution

PIOS connects educational practice to a narrative world. Learners enter themed “doors,” complete challenges and receive immediate feedback. The full private product expands this concept through multiple learning areas, missions, progression and dedicated experiences for its intended audiences.

## Educational Impact

The product direction focuses on engagement, feedback and age-appropriate practice. This public repository does **not** claim measured learning outcomes: formal educational validation and impact measurement remain future work.

## Key Features

| Area | Private product | Public demo | Planned / evolving |
|---|:---:|:---:|:---:|
| Guided onboarding and child profiles | Implemented | — | Evolving |
| Themed learning map | Implemented | Visual concept | Evolving |
| Local mathematics challenge | Broader formats implemented | Implemented | — |
| Immediate answer feedback | Implemented | Implemented | — |
| Demonstration score and progress | Proprietary system private | Simplified | — |
| Daily missions and rankings | Implemented | Documented only | Evolving |
| Family, teacher and school experiences | Partial flows represented | — | Evolving |

## Technical Highlights

- Strict TypeScript domain model with runtime validation
- Pure, independently testable scoring and progress functions
- Local immutable fixture data; no private API or database dependency
- Explicit UI states for welcome, challenge, feedback and completion
- React error boundary and defensive input validation
- Responsive layout, keyboard focus indicators and reduced-motion support
- Reproducible build and test commands
- CI workflow for type checking, production build, automated tests and coverage thresholds

## Technology Stack

### Public demonstration

- React 19
- TypeScript in strict mode
- Vite
- Vitest
- Lucide React
- Semantic HTML and responsive CSS

### Private product — high-level only

The private application uses TypeScript, React Native, Expo, Expo Router, React Native Reanimated, Supabase and a component-based design system. Architecture and service details are intentionally limited in this public repository.

## High-Level Architecture

```mermaid
flowchart LR
    U[Browser user] --> UI[React presentation layer]
    UI --> S[Demo state orchestration]
    S --> D[Pure domain functions]
    S --> F[Validated local fixtures]
    D --> R[Answer result and progress]
    R --> UI

    P[(Private APIs and database)]:::private
    P -. intentionally isolated .- S

    classDef private fill:#2a2030,stroke:#f97316,color:#fff;
```

More detail is available in [docs/architecture/overview.md](docs/architecture/overview.md).

## Screenshots

The repository currently includes visual product references in [`assets/screens`](assets/screens). These are product-direction materials, not evidence that every represented workflow is available in this public demo.

## Live Demo

[Explore the Portuguese mobile prototype](https://paulofleall-ux.github.io/pios-showcase/prototype/index.html). Tap the opening screen, enter the Stone Door and solve the multiplication challenge. This interactive walkthrough uses screenshots and a scripted sequence. The English demo runs the scoring engine in React.

[Try the Stone Door on GitHub Pages](https://paulofleall-ux.github.io/pios-showcase/). Answer one question incorrectly and watch the progress bar advance while the score stays the same. The [interaction tests](src/App.test.tsx) cover that distinction and repeated taps.

## Getting Started

Requirements:

- Node.js 26 LTS or newer
- npm 10 or newer

## Installation

```bash
git clone https://github.com/paulofleall-ux/pios-showcase.git
cd pios-showcase
npm ci
```

No environment variables or private credentials are required.

## Running the Demo

```bash
npm run dev
```

Open the local address shown by Vite, normally `http://localhost:5173`.

For a production build:

```bash
npm run build
npm run preview
```

## Testing

```bash
npm test
```

To run the coverage gate locally:

```bash
npm run test:coverage
```

The automated suite covers the complete learning journey, correct and incorrect feedback, scoring, restart and exit behavior, error fallback, invalid input, challenge validation and progress calculation. CI requires at least 80% line, function and statement coverage, plus 75% branch coverage.

## Project Structure

```text
pios-showcase/
├── .github/workflows/     # Continuous integration
├── docs/architecture/     # Public architecture decisions
├── src/
│   ├── components/        # Cross-cutting UI protection
│   ├── data/              # Fictional, validated local fixtures
│   ├── domain/            # Pure rules and automated tests
│   ├── test/              # Test environment setup
│   ├── App.tsx            # Demo flow and state orchestration
│   └── styles.css         # Responsive visual system
├── SECURITY.md
├── ROADMAP.md
└── LICENSE                # Proprietary notice
```

## Engineering Challenges

### Demonstrating real engineering without publishing the product

The central challenge was to preserve technical credibility while protecting intellectual property. The demo uses a clean-room-style implementation: fictional content, local data, simplified scoring and no direct imports from the private application.

### Keeping state transitions predictable

The demo separates pure answer evaluation from React rendering. This makes scoring deterministic, validates inputs at the boundary and allows the important rules to be tested without a browser.

### Remaining useful without infrastructure

The experience runs with no account, backend, database or environment variables. This improves reproducibility for reviewers and prevents accidental access to private systems.

## Technical Decisions

- **Web-first public demo:** reduces evaluator setup while the production product remains mobile-first.
- **Local fixtures:** eliminate private-service dependencies and personal-data risk.
- **Pure domain functions:** make behavior explicit and testable.
- **No open-source license:** the project is proprietary; third-party dependencies retain their own licenses.
- **No analytics:** the public demo collects no user or child data.

## Roadmap

See [ROADMAP.md](ROADMAP.md). Public-demo priorities include accessibility review and automated dependency auditing.

## AI-Assisted Development

AI-assisted tools have been used as part of the development workflow for analysis, implementation support and documentation. Technical decisions, product direction, review and responsibility remain with the developer. No claim is made that generated output is correct without human validation; builds, tests and security checks are used as verification gates.

## About the Developer

**Paulo Fernando Leal** is an IT Manager, Software Developer and founder of PIOS, based in Brazil, with more than 20 years of experience in Information Technology.

His professional background includes IT management, software development, artificial intelligence, process automation, database management, IT infrastructure, systems integration, information security and technology project management. PIOS reflects hands-on product development combined with technical leadership and the practical application of modern software and AI-assisted workflows.

- GitHub: [@paulofleall-ux](https://github.com/paulofleall-ux)

## Intellectual Property

Copyright © 2026 Paulo Fernando Leal. All Rights Reserved.

PIOS — Kingdom of Doors is a proprietary educational technology project. This repository contains a limited technical demonstration intended for portfolio presentation and technical evaluation. The full application, proprietary business logic, original educational content and commercial resources remain private.

See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). Third-party packages remain governed by their respective licenses.

## Project Status

**Active development.** The public demo is a limited, independently runnable subset. The private application and its product direction continue to evolve. Screens and documentation may represent work in progress and should not be interpreted as production-readiness claims.
