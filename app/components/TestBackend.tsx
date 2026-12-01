"use client"
import { useEffect, useState } from "react"

export default function TestBackend() {
  const [pesan, setPesan] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch("http://localhost:8000/api/data/")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal konek ke backend")
        return res.json()
      })
      .then((data) => {
        setPesan(data.pesan)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Menghubungkan ke backend...</p>
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>
  return <p style={{ color: "green" }}>✅ Backend terhubung: {pesan}</p>
}
