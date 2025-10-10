This project keeps a few configuration files at the repository root. They are JSON or lockfiles which should not be edited to include inline comments. This document explains their purpose:

- package.json: NPM/Pnpm manifest. Contains scripts and dependency declarations. Use `pnpm i` to install.
- pnpm-lock.yaml: pnpm lockfile generated automatically. Commit it to keep installs reproducible.
- tsconfig.json: TypeScript compiler options. Paths aliases are set here and mirrored in `vite.config.ts`.
- db.json: json-server mock database used by `pnpm run mock`.
- .env / .env.example: Environment variables for Vite. `VITE_API_BASE` is used by the app to point to the API base URL.

If you need to change settings, prefer editing these files in an editor rather than adding comments directly to the JSON files.
