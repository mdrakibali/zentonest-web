---
name: figma-to-zentonest
description: Implement or update ZentoNest React and vinext routes or components from a Figma design. Use when the task explicitly asks to translate a Figma frame, component or flow into this repository.
---

# Figma to ZentoNest

Read the repository [agent guide](../../../AGENTS.md), [component rules](../../rules/09-components.md), [shadcn configuration](../../../components.json) and [global tokens](../../../src/app/globals.css). Locate the affected route and reusable primitives before adding code.

Use the connected Figma design-to-code workflow and follow its tool prerequisites. Inspect the target frame and any supplied responsive variants, component states and assets. For a large screen, inspect the relevant child frames as needed. If the source omits a state or breakpoint, infer it from established project patterns and report assumptions that affect the result.

Map Figma styles to ZentoNest's semantic tokens and typography. Use the [shadcn skill](../shadcn/SKILL.md) for primitive changes and [React best practices](../vercel-react-best-practices/SKILL.md) when deciding client boundaries or rendering behavior. Keep route entries and public asset paths consistent with vinext.

Compare the running route with the design at representative desktop and mobile widths. Verify interaction states, keyboard behavior and focus where applicable. Report visual or interaction details that could not be verified.
