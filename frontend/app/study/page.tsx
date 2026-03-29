'use client'

export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      background: '#0f172a',
      color: 'white'
    }}>
      <h1 style={{ fontSize: 36 }}>💰 AI Money Mentor</h1>

      <p style={{ marginTop: 10 }}>
        Plan • Save • Invest • Grow
      </p>

      <div style={{ marginTop: 30, display: 'flex', gap: 20 }}>
        <a href="/chat">
          <button style={btn}>Chat</button>
        </a>

        <a href="/finance">
          <button style={btn}>Financial Plan</button>
        </a>

        <a href="/dashboard">
          <button style={btn}>Dashboard</button>
        </a>
      </div>
    </div>
  )
}

const btn = {
  padding: '12px 20px',
  background: '#22c55e',
  border: 'none',
  borderRadius: 8,
  color: 'white',
  cursor: 'pointer'
}