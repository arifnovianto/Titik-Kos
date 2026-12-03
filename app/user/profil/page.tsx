"use client"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"
import { useAuth } from "../../context/AuthContext"

export default function UserProfilPage() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Profil</h1>
            <p className="text-zinc-500 text-sm">Informasi akun kamu</p>
          </div>

          {/* Avatar & Info */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-6 flex items-center gap-5">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-semibold text-zinc-800">{user?.username}</p>
              <p className="text-sm text-zinc-400">{user?.email || "-"}</p>
              <span className="text-xs bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded-full font-medium mt-1 inline-block">User</span>
            </div>
          </div>

          {/* Detail */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-6 space-y-4">
            <h2 className="font-semibold text-zinc-800">Detail Akun</h2>
            {[
              { label: "Username", value: user?.username },
              { label: "Email", value: user?.email || "-" },
              { label: "Role", value: "User" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between text-sm py-2 border-b border-zinc-50 last:border-0">
                <span className="text-zinc-500">{item.label}</span>
                <span className="font-medium text-zinc-800">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl border border-zinc-100 divide-y divide-zinc-50">
            {[
              { label: "Ubah Password", icon: "🔒" },
              { label: "Notifikasi", icon: "🔔" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 cursor-pointer transition">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{s.icon}</span>
                  <span className="text-sm font-medium text-zinc-800">{s.label}</span>
                </div>
                <span className="text-zinc-300 text-lg">›</span>
              </div>
            ))}
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
