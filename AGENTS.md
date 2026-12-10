# ZentoNest agent guide

ZentoNest is a studio website and admin workspace using vinext's Next.js-compatible App Router, Vite, React, strict TypeScript, Tailwind CSS v4, shadcn/ui Base Nova and Cloudflare Workers. Use npm and the existing lockfile.

The public routes, admin authentication, content management, inquiry flow and Cloudflare data bindings are implemented. Check the implementation and the task brief before changing their contracts.

Read the [project overview](.agents/rules/00-overview.md) and the rules relevant to the task. Inspect nearby code, existing UI primitives, the current branch and working tree before editing. Use the worktree and scope the user provided.

## Rules

| Area | Guide |
| --- | --- |
| Project structure | [Folder structure](.agents/rules/01-folder-structure.md) |
| Naming and TypeScript | [Naming](.agents/rules/02-naming-conventions.md), [Types](.agents/rules/03-typescript-types.md) |
| Forms and state | [Zod validation](.agents/rules/04-validation-zod.md), [State management](.agents/rules/08-state-management.md) |
| Components and styling | [Components](.agents/rules/09-components.md), [Imports and exports](.agents/rules/10-imports-exports.md) |
| Verification and environment | [Code quality](.agents/rules/11-error-formatting-env.md), [Git workflow](.agents/rules/12-git-workflow.md) |

## Skills and role guides

| Task | Skill |
| --- | --- |
| Implement a Figma design in this repo | [figma-to-zentonest](.agents/skills/figma-to-zentonest/SKILL.md) |
| Design a new page or substantial UI feature | [frontend-design](.agents/skills/frontend-design/SKILL.md) |
| Add or customize a shadcn primitive | [shadcn](.agents/skills/shadcn/SKILL.md) |
| Review React rendering, bundle size or server/client boundaries | [vercel-react-best-practices](.agents/skills/vercel-react-best-practices/SKILL.md) |
| Design or refactor module interfaces | [codebase-design](.agents/skills/codebase-design/SKILL.md) |
| Audit frontend performance | [web-perf](.agents/skills/web-perf/SKILL.md) |
| Use terse prose or terse review comments on request | [caveman](.agents/skills/caveman/SKILL.md), [caveman-review](.agents/skills/caveman-review/SKILL.md) |
| Draft or create a commit when requested | [git-commit](.agents/skills/git-commit/SKILL.md) |

The [role guides](.agents/agents/) provide task briefs for architecture, UI implementation, debugging, review and verification. Use them when relevant. Delegation follows the host's collaboration settings and the user's instructions. The [MCP example](.agents/mcp_config.json) lists optional server definitions to configure in a compatible client.

## Verification

Use the project's existing scripts. Before wrapping up application changes, run `npm run format:check`, `npm run typecheck`, `npm run lint` and `npm run build` as applicable. For UI changes, check the affected route at representative mobile and desktop widths. For instructions-only changes, validate paths, examples and configuration. Report failed or skipped checks and their causes.
