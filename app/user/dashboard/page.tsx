"use client"
import RoleGuard from "../../components/RoleGuard"
import Navbar from "../../components/Navbar"
import { useAuth } from "../../context/AuthContext"

export default function UserDashboard() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRole="user">
      <div className="min-h-screen bg-zinc-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-12 space-y-6">
          <h1 className="text-2xl font-semibold">Dashboard User</h1>
          <div className="bg-white rounded-xl shadow p-6 space-y-2">
            <p className="text-zinc-500 text-sm">Selamat datang,</p>
            <p className="text-xl font-medium">{user?.username}</p>
            <p className="text-zinc-400 text-sm">{user?.email}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-zinc-500 text-sm">
              Halaman ini hanya untuk <span className="font-medium text-black">User</span>.
            </p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
