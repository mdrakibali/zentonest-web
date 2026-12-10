# Validation with Zod

Zod is already installed. Use native form constraints for simple interactions and a schema for structured input or shared validation. Put reusable schemas in `src/validators/<domain>.validator.ts`. Use `safeParse` at unchecked boundaries and infer schema input and output types when useful. Use `.pipe()` when a transform feeds a separate validation step.

Present validation feedback beside the relevant field and associate it programmatically with that field. If the requested flow accepts data on the server, validate it on the server as well.
