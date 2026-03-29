'use client'
import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'

export default function Dashboard() {
  const [data, setData] = useState<any[]>([])
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState(0)

  const fetchData = async () => {
    const res = await fetch('http://127.0.0.1:8000/analytics')
    const json = await res.json()
    setData(json.data || [])
  }

  const addExpense = async () => {
    if (!category || !amount) return

    await fetch('http://127.0.0.1:8000/track-expense', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: category,
        amount: Number(amount)
      })
    })

    setCategory('')
    setAmount(0)

    fetchData() // refresh chart
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ fontSize: 28 }}>📊 Expense Dashboard</h1>

      {/* INPUT SECTION */}
      <div style={{
        marginTop: 20,
        padding: 20,
        background: '#f1f5f9',
        borderRadius: 10
      }}>
        <h3>Add Expense</h3>

        <input
          placeholder="Category (food, travel...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={input}
        />

        <button onClick={addExpense} style={btn}>
          Add Expense 💰
        </button>
      </div>

      {/* CHART */}
      <div style={{ marginTop: 40 }}>
        {data.length === 0 ? (
          <p>No data yet. Add expenses to see analytics.</p>
        ) : (
          <BarChart width={600} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" />
          </BarChart>
        )}
      </div>
    </div>
  )
}

const input = {
  display: 'block',
  marginBottom: 10,
  padding: 10,
  width: '100%'
}

const btn = {
  padding: 10,
  background: '#22c55e',
  color: 'white',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer'
}