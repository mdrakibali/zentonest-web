# Imports and exports

Use `@/` for imports across `src/` and normal package imports for dependencies. Keep `next/*` imports on the public compatibility paths mapped by vinext. Tooling files may use relative imports. Use `import type` for type-only dependencies and follow nearby grouping.

Use named exports for application modules. Keep framework-required default exports on App Router entries and tooling configuration where required.
