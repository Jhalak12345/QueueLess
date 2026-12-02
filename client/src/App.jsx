import { useEffect, useState } from 'react'

export default function App() {
  const [msg, setMsg] = useState('Checking server...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg('Server not reachable'))
  }, [])

  return <h1 className="text-3xl font-bold text-orange-500 p-6">{msg}</h1>
}