# Code quality, formatting and environment

Follow `.prettierrc`, `eslint.config.js` and the existing npm scripts. Use Prettier's check mode in review and target edited files when fixing formatting. Report failure evidence and identify pre-existing failures when a baseline is available.

Handle expected errors with user-facing feedback and a retry path when appropriate. Keep server credentials, tokens and private configuration out of source, client bundles and task output. Review changes to Cloudflare bindings against the existing config and distinguish a local build from a deployment.
