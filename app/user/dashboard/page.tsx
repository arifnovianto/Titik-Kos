"use client"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"
import { useAuth } from "../../context/AuthContext"

export default function UserDashboard() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          {/* Welcome */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white">
            <p className="text-blue-100 text-sm mb-1">Selamat datang kembali,</p>
            <h1 className="text-2xl font-bold">{user?.username} 👋</h1>
            <p className="text-blue-100 text-sm mt-1">{user?.email}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Kost Dilihat", value: "0", icon: "🏠" },
              { label: "Favorit", value: "0", icon: "❤️" },
              { label: "Booking", value: "0", icon: "📋" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-zinc-100 p-5 flex items-center gap-4">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <p className="text-2xl font-bold text-zinc-800">{s.value}</p>
                  <p className="text-xs text-zinc-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Info Akun */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-6">
            <h2 className="font-semibold text-zinc-800 mb-4">Informasi Akun</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Username</span>
                <span className="font-medium text-zinc-800">{user?.username}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Email</span>
                <span className="font-medium text-zinc-800">{user?.email || "-"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Role</span>
                <span className="bg-zinc-100 text-zinc-600 text-xs px-2.5 py-1 rounded-full font-medium">User</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
