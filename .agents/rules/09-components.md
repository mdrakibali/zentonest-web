# Components and accessibility

- Keep route entries focused on routing and composition. Place client boundaries at components that need hooks, event handlers or browser APIs.
- Reuse primitives under `src/components/ui/` and check their Base UI APIs before composing them. Follow shadcn Base Nova and use Lucide icons. Keep related exports together where a generated primitive already defines a compound component.
- Reuse semantic tokens from `src/app/globals.css`. Check light and dark surfaces when changing shared styles. Keep responsive layout in CSS where possible.
- Use vinext-compatible `next/link` for internal navigation and `next/image` for application images. Keep accessible labels, alt text, keyboard behavior and visible focus states appropriate to the interaction.
- Check contrast, names for icon-only controls and loading, empty or error states as applicable. Keep mock content in `src/mocks/` when it would otherwise obscure the UI code.
- Split hand-written components when they take on distinct responsibilities. Preserve the underlying primitive APIs unless the requested change requires a deliberate migration.
