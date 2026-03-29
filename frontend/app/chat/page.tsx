'use client'
import { useState, useEffect, useRef } from 'react'

export default function ChatPage() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{role: string, text: string}[]>([])
  const [loading, setLoading] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // 🔥 typing animation
  const typeMessage = async (text: string) => {
    let current = ''

    for (let i = 0; i < text.length; i++) {
      current += text[i]

      setMessages(prev => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          role: 'ai',
          text: current
        }
        return updated
      })

      await new Promise(res => setTimeout(res, 15)) // speed control
    }
  }

  const sendMessage = async () => {
    if (!input) return

    const userMsg = { role: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      })

      const data = await res.json()

      // ✅ add empty AI message first
      setMessages(prev => [
        ...prev,
        { role: 'ai', text: '' }
      ])

      // ✅ typing animation
      await typeMessage(data.reply)

    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'ai', text: '⚠️ Error connecting to AI' }
      ])
    }

    setLoading(false)
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      background: '#343541',
      color: 'white'
    }}>

      {/* Header */}
      <div style={{
        padding: 15,
        borderBottom: '1px solid #555',
        fontWeight: 'bold',
        fontSize: 18
      }}>
        🤖 AI Companion
      </div>

      {/* Chat */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: 20
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: 12
          }}>
            <div style={{
              maxWidth: '70%',
              padding: 12,
              borderRadius: 10,
              background: msg.role === 'user' ? '#19c37d' : '#444654',
              whiteSpace: 'pre-line'
            }}>
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ color: '#aaa' }}>
            🤖 AI is typing...
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* Input */}
      <div style={{
        display: 'flex',
        padding: 15,
        borderTop: '1px solid #555'
      }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendMessage()
          }}
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 8,
            border: 'none',
            outline: 'none',
            fontSize: 14
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: 10,
            padding: '12px 20px',
            background: '#19c37d',
            border: 'none',
            borderRadius: 8,
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </div>
    </div>
  )
}