"use client"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user, logout, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) return <p className="text-center mt-20">Loading...</p>
  if (!user) return null

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-sm space-y-4 text-center">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-zinc-600">Halo, <span className="font-medium">{user.username}</span></p>
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
          user.role === "admin" ? "bg-black text-white" : "bg-zinc-100 text-zinc-700"
        }`}>
          {user.role === "admin" ? "Admin" : "User"}
        </span>
        {user.role === "admin" && (
          <p className="text-sm text-zinc-500">Kamu punya akses admin.</p>
        )}
        <button
          onClick={() => { logout(); router.push("/login") }}
          className="w-full border border-black rounded-lg py-2 hover:bg-zinc-100"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
