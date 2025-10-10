// env.d.ts
// Type declarations for Vite's import.meta.env to make TypeScript
// aware of the environment variables used in this project.
interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  // add other VITE_ variables here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
