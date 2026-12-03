"use client"
import { useEffect, useState } from "react"
import RoleGuard from "../../components/RoleGuard"
import AdminSidebar from "../../components/AdminSidebar"
import { apiFetch } from "../../lib/api"
import { useAuth } from "../../context/AuthContext"

interface UserItem {
  id: number
  username: string
  email: string
  role: string
}

export default function AdminDashboard() {
  const { user } = useAuth()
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

  const totalAdmin = users.filter((u) => u.role === "admin").length
  const totalUser = users.filter((u) => u.role === "user").length

  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen bg-zinc-50">
        <AdminSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          {/* Welcome */}
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-700 rounded-2xl p-6 text-white">
            <p className="text-zinc-400 text-sm mb-1">Panel Admin</p>
            <h1 className="text-2xl font-bold">{user?.username} 🛡️</h1>
            <p className="text-zinc-400 text-sm mt-1">Kelola semua pengguna dari sini</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Total Pengguna", value: users.length, icon: "👥" },
              { label: "Total Admin", value: totalAdmin, icon: "🛡️" },
              { label: "Total User", value: totalUser, icon: "👤" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-zinc-100 p-5 flex items-center gap-4">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <p className="text-2xl font-bold text-zinc-800">{loading ? "-" : s.value}</p>
                  <p className="text-xs text-zinc-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* User Table */}
          <div className="bg-white rounded-2xl border border-zinc-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100">
              <h2 className="font-semibold text-zinc-800">Daftar Pengguna</h2>
            </div>
            {loading ? (
              <div className="p-6 text-center text-zinc-400 text-sm">Memuat data...</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-zinc-50">
                  <tr className="text-left text-zinc-500">
                    <th className="px-6 py-3 font-medium">Username</th>
                    <th className="px-6 py-3 font-medium">Email</th>
                    <th className="px-6 py-3 font-medium">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t border-zinc-50 hover:bg-zinc-50 transition">
                      <td className="px-6 py-3 font-medium text-zinc-800">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                            {u.username[0].toUpperCase()}
                          </div>
                          {u.username}
                        </div>
                      </td>
                      <td className="px-6 py-3 text-zinc-500">{u.email || "-"}</td>
                      <td className="px-6 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          u.role === "admin"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-zinc-100 text-zinc-600"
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
