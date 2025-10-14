// UsersPage.tsx
// Page component that demonstrates CRUD operations for the User
// entity. It uses `HttpClient` and `UserRepository` (OOP repository
// pattern) to load, create, update and delete users. The UI is a
// simple form + list for demo and learning purposes.
import React, { useEffect, useMemo, useState } from 'react'
import { HttpClient } from '@core/HttpClient'
import { UserRepository } from '@repos/UserRepository'
import { User } from '@models/User'

const BASE = import.meta.env.VITE_API_BASE as string

export default function UsersPage() {
  const http = useMemo(() => new HttpClient(BASE), [])
  const repo = useMemo(() => new UserRepository(http), [http])

  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // form state
  const [editId, setEditId] = useState<number | null>(null)
  const [submitter, setSubmitter] = useState('')
  const [agency, setAgency] = useState('')
  const [solicitation, setSolicitation] = useState('')

  const reset = () => { setEditId(null); setSubmitter(''); setAgency(''); setSolicitation('') }

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await repo.list()
      setUsers(data)
    } catch (e: any) {
      setError(e.message ?? 'Load error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      if (editId == null) {
        const created = await repo.create({ submitter, agency, solicitation })
        setUsers((prev) => [created, ...prev])
        reset()
      } else {
        const updated = await repo.update(editId, { submitter, agency, solicitation })
        setUsers((prev) => prev.map(u => u.id === editId ? updated : u))
        reset()
      }
    } catch (e: any) {
      setError(e.message ?? 'Save error')
    }
  }

  async function onDelete(id: number) {
    if (!confirm('Are you sure you want to delete this user?')) return
    try {
      await repo.delete(id)
      setUsers(prev => prev.filter(u => u.id !== id))
    } catch (e: any) {
      setError(e.message ?? 'Delete error')
    }
  }

  function onEdit(u: User) {
    setEditId(u.id); setSubmitter(u.submitter); setAgency(u.agency); setSolicitation(u.solicitation)
  }

  return (
    <div>
      <form onSubmit={onSubmit} style={{display: 'flex', gap: 8, marginBottom: 16}}>
        <input placeholder="Submitter" value={submitter} onChange={e=>setSubmitter(e.target.value)} style={{padding: 8, flex: 1, border: '1px solid #ddd', borderRadius: 6}}/>
        <input placeholder="Agency" value={agency} onChange={e=>setAgency(e.target.value)} style={{padding: 8, flex: 1, border: '1px solid #ddd', borderRadius: 6}}/>
        <input placeholder="Solicitation" value={solicitation} onChange={e=>setSolicitation(e.target.value)} style={{padding: 8, flex: 1, border: '1px solid #ddd', borderRadius: 6}}/>
        <button type="submit" style={{padding: '8px 16px', borderRadius: 6, background: 'black', color: 'white'}}>
          {editId == null ? 'Create' : 'Update'}
        </button>
        {editId != null && (
          <button type="button" onClick={reset} style={{padding: '8px 16px', borderRadius: 6, border: '1px solid #ddd', background: 'white'}}>
            Cancel
          </button>
        )}
      </form>

      <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 12}}>
        <button onClick={load} style={{padding: '8px 12px', borderRadius: 6, border: '1px solid #ddd', background: 'white'}}>
          {loading ? 'Loading…' : 'Reload'}
        </button>
        {error && <span style={{color: 'crimson', fontSize: 12}}>{error}</span>}
      </div>

      <table style={{width: '100%', borderCollapse: 'collapse'}}>
        <thead>
          <tr style={{background: '#f8f8f8'}}>
            <th style={{textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid #e5e5e5'}}>Submitter</th>
            <th style={{textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid #e5e5e5'}}>Agency</th>
            <th style={{textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid #e5e5e5'}}>Solicitation</th>
            <th style={{textAlign: 'right', padding: '10px 12px', borderBottom: '1px solid #e5e5e5'}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} style={{borderBottom: '1px solid #f0f0f0'}}>
              <td style={{padding: '12px'}}>{u.submitter}</td>
              <td style={{padding: '12px', color: '#666', fontSize: 13}}>{u.agency}</td>
              <td style={{padding: '12px', color: '#666', fontSize: 13}}>{u.solicitation}</td>
              <td style={{padding: '12px'}}>
                <div style={{display: 'flex', justifyContent: 'flex-end', gap: 8}}>
                  <button onClick={() => onEdit(u)} style={{padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', background: 'white'}}>Edit</button>
                  <button onClick={() => onDelete(u.id)} style={{padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', background: 'white'}}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {users.length === 0 && !loading && <p style={{color: '#666'}}>No Submitter.</p>}

      test
    </div>
  )
}
