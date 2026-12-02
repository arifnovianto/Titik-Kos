"use client"
import { useEffect, useState } from "react"
import RoleGuard from "../../components/RoleGuard"
import Navbar from "../../components/Navbar"
import { apiFetch } from "../../lib/api"

interface UserItem {
  id: number
  username: string
  email: string
  role: string
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch("/users/")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  return (
    <RoleGuard allowedRole="admin">
      <div className="min-h-screen bg-zinc-50">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 py-12 space-y-6">
          <h1 className="text-2xl font-semibold">Dashboard Admin</h1>
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-medium mb-4">Semua User</h2>
            {loading ? (
              <p className="text-zinc-400">Loading...</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-zinc-500 border-b">
                    <th className="pb-2">Username</th>
                    <th className="pb-2">Email</th>
                    <th className="pb-2">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b last:border-0">
                      <td className="py-2">{u.username}</td>
                      <td className="py-2 text-zinc-500">{u.email || "-"}</td>
                      <td className="py-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          u.role === "admin" ? "bg-black text-white" : "bg-zinc-100 text-zinc-600"
                        }`}>
                          {u.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
