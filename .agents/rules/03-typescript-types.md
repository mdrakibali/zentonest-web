# TypeScript and types

Preserve strict TypeScript. Start with `unknown` at unchecked boundaries and narrow with a schema or type predicate. Use type inference where it makes the code easier to follow. Use `type` for props and domain shapes, and keep reusable contracts in `src/types/<domain>.type.ts`. Use discriminated unions for states that carry different data.

Use named function declarations for exported components, hooks and utilities. Short callbacks can use arrow functions. Keep types local when they belong to a single implementation or generated primitive.
