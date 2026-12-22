# Project Instructions

## General

- This is a solo-developed monorepo.
- Prefer simple, maintainable implementations.
- Avoid unnecessary abstractions.
- Avoid installing dependencies unless necessary.
- Do not refactor unrelated code.
- Support the most common browsers, including Chrome, Firefox, Safari, and Edge.
- Ensure cross-browser compatibility for all features.
- Ensure accessibility for all users, including those using assistive technologies.
- Follow semantic HTML practices.
- Ensure proper use of ARIA roles and attributes where necessary.
- Test accessibility features regularly.
- PWA (Progressive Web App) support should be considered all the time.
- This project consists of a mono report you can find the applications inside `apps/*` and and the common shared packages inside `packages/*`

## Development

- Use existing project conventions.
- Reuse existing components and utilities.
- Keep components focused.
- Prefer explicit TypeScript types.
- Handle loading, empty, and error states.
- Extract components, hooks, and utils functions when you consider it will be useful in the other applications for this mono repo and put them into the `packages\zascal-suite-ui` package
- Prefer using existing components from `packages\zascal-suite-ui` before creating new ones.
- Whenever you change data or manipulated, update the model file for example this countdown model `apps\countdown\src\data\countdown.model.ts` which uses the manage model and NPM package.

## Before finishing

- Run TypeScript checks.
- Run ESLint.
- Fix errors introduced by your changes.
- Summarize modified files and decisions.

## Performance

- Avoid unnecessary dependencies.
- Minimize bundle size.
- Avoid unnecessary re-renders.
- Prefer native browser APIs when appropriate.
- Optimize critical rendering paths.
- Avoid blocking the main thread with heavy computations.
