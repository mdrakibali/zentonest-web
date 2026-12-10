# Naming conventions

Use kebab-case for paths and PascalCase for React components and TypeScript types. Use camelCase for functions and variables. Name reusable hooks `use-*.ts` with exported names such as `useIsMobile`. Keep framework-defined route filenames such as `page.tsx`, `layout.tsx`, `error.tsx` and `not-found.tsx`.

Use descriptive suffixes in dedicated folders, including `layout.type.ts`, `profile.validator.ts`, `navigation.constant.ts` and `dashboard.mock.ts`. Use `Schema` for Zod schema symbols, `is` for type predicates and UPPER_SNAKE_CASE for fixed shared constants.
