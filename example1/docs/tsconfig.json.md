tsconfig.json

TypeScript compiler options. Notable entries for this repo:

- `baseUrl` and `paths` define TypeScript path aliases (e.g., `@core/*`).
- `jsx` set to `react-jsx` for the new JSX transform.

If you change `paths`, mirror the aliases in `vite.config.ts`'s `resolve.alias`.
