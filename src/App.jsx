import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Board from './Board'
import './App.css'

export default function App() {
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setUserId(session.user.id)
      } else {
        const { data } = await supabase.auth.signInAnonymously()
        setUserId(data.user.id)
      }
    }
    init()
  }, [])

  if (!userId) return <div className="loading">Loading board...</div>

  return (
    <div className="app">
      <header className="app-header">
        <h1>Next Play Board</h1>
        <p className="subtitle">Your personal task board</p>
      </header>
      <Board userId={userId} />
    </div>
  )
}