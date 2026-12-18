# Public Demo Architecture

## Context

The production PIOS application is private and mobile-first. This public demo is deliberately separate: it provides enough functional code for technical evaluation while preventing access to production infrastructure, proprietary educational content and commercial logic.

## Boundaries

```mermaid
flowchart TB
    subgraph PublicDemo[Public repository]
      Browser[Browser]
      Components[React components]
      Domain[Pure TypeScript domain]
      Fixtures[Fictional local fixtures]
      Tests[Vitest suite]
      Browser --> Components
      Components --> Domain
      Components --> Fixtures
      Tests --> Domain
    end

    subgraph PrivateProduct[Private product — excluded]
      Mobile[Mobile application]
      Services[Authentication and cloud services]
      Content[Educational catalog]
      Progression[Progression and reward systems]
    end

    PublicDemo -. no runtime dependency .-> PrivateProduct
```

## Layers

### Presentation

`src/App.tsx` owns the short demo flow and renders explicit screen states. The UI uses semantic controls, visible keyboard focus and status regions for answer feedback.

### Domain

`src/domain/challenge.ts` contains framework-independent validation, answer evaluation and progress calculation. Invalid content and unknown answer identifiers fail explicitly instead of producing silent behavior.

### Data

`src/data/demoChallenges.ts` contains a minimal fictional dataset. Every fixture is validated as the module loads. No content is fetched from or copied from the production database.

### Reliability

The domain is covered by automated tests. A React error boundary provides a controlled fallback for unexpected rendering failures. CI runs tests and a production build for each proposed change.

## Security and privacy properties

- No credentials or environment variables are needed.
- No analytics, cookies, accounts or personal data are used.
- No network requests are made by application logic.
- No production endpoints or identifiers are present.
- The demo score has no relationship to private progression rules.

## Trade-offs

The browser-first demo differs from the React Native production target. This is intentional: a browser preview minimizes reviewer setup and isolates public code. It demonstrates transferable React and TypeScript practices without representing itself as the production architecture.
