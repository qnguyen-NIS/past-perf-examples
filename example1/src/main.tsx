// main.tsx
// Application entry point. Mounts the React component tree into the
// DOM. Keep side-effects minimal here; configuration and providers
// should be added above App if required.
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
