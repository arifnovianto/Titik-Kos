"use client"
import RoleGuard from "../../components/RoleGuard"
import AdminSidebar from "../../components/AdminSidebar"
import { useAuth } from "../../context/AuthContext"

export default function AdminPengaturanPage() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen bg-zinc-50">
        <AdminSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Pengaturan</h1>
            <p className="text-zinc-500 text-sm">Kelola pengaturan akun admin</p>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-6 space-y-4">
            <h2 className="font-semibold text-zinc-800">Informasi Akun</h2>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                {user?.username?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-zinc-800">{user?.username}</p>
                <p className="text-sm text-zinc-400">{user?.email || "-"}</p>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Admin</span>
              </div>
            </div>
          </div>

          {/* Settings List */}
          <div className="bg-white rounded-2xl border border-zinc-100 divide-y divide-zinc-50">
            {[
              { label: "Ubah Password", desc: "Ganti password akun kamu", icon: "🔒" },
              { label: "Notifikasi", desc: "Atur preferensi notifikasi", icon: "🔔" },
              { label: "Bahasa", desc: "Pilih bahasa tampilan", icon: "🌐" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 cursor-pointer transition">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-zinc-800">{s.label}</p>
                    <p className="text-xs text-zinc-400">{s.desc}</p>
                  </div>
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
