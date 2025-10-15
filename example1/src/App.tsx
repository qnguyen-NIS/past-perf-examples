// App.tsx
// Main application component. Renders the top-level layout and the
// `UsersPage` which contains the CRUD UI. Keep this file minimal; most
// logic lives in page and repository classes.
import React from 'react'
import TabsPage from '@pages/TabsPage'

export default function App() {
  return (
    <div style={{maxWidth: 900, margin: '0 auto', padding: 24}}>

      <TabsPage />

      <footer style={{marginTop: 32, fontSize: 12, color: '#666'}}>
        Base URL: <code>{import.meta.env.VITE_API_BASE}</code>
      </footer>
    </div>
  )
}
