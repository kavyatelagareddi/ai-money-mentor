'use client'
import { useState } from 'react'

export default function FinancePage() {
  const [income, setIncome] = useState(50000)
  const [goal, setGoal] = useState('')
  const [months, setMonths] = useState(6)
  const [plan, setPlan] = useState<string[]>([])

  const generatePlan = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/financial-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          income: Number(income),
          goal: goal,
          months: Number(months)
        })
      })

      const data = await res.json()
      setPlan(data.plan || [])
    } catch (err) {
      console.error(err)
      alert("❌ Financial plan not working")
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>💰 Financial Planner</h1>

      <input
        placeholder="Monthly Income"
        value={income}
        onChange={(e) => setIncome(Number(e.target.value))}
        style={input}
      />

      <input
        placeholder="Your Goal (car, house, savings)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        style={input}
      />

      <input
        type="number"
        value={months}
        onChange={(e) => setMonths(Number(e.target.value))}
        style={input}
      />

      <button onClick={generatePlan} style={btn}>
        Generate Plan 🚀
      </button>

      <div style={{ marginTop: 20 }}>
        {plan.map((p, i) => (
          <div key={i} style={card}>{p}</div>
        ))}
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
  border: 'none'
}

const card = {
  padding: 10,
  background: '#f1f5f9',
  marginTop: 10
}