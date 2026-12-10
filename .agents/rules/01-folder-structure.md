# Folder structure

- `src/app/` contains route entries, layouts and global styles. `(main)` is public, `(auth)` owns auth screens and `(dashboard)` owns dashboard pages.
- `src/components/ui/` contains generated shadcn primitives. Put route-specific components under `src/components/main/`, `src/components/auth/` or `src/components/dashboard/`. Use `src/components/shared/` for components reused across groups.
- `src/hooks/` holds reusable React hooks. `src/lib/` holds shared non-component utilities. `src/types/` holds shared props and domain types.
- Put shared constants, Zod schemas and demo data in `src/constants/`, `src/validators/` and `src/mocks/` respectively. Use `src/actions/` for actions required by a feature. Add modules when they have callers.
- Store static assets in `public/` and reference their URLs from `/`, such as `/images/example.webp`.
