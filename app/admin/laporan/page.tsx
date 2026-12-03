"use client"
import RoleGuard from "../../components/RoleGuard"
import AdminSidebar from "../../components/AdminSidebar"

export default function AdminLaporanPage() {
  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen bg-zinc-50">
        <AdminSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Laporan</h1>
            <p className="text-zinc-500 text-sm">Statistik dan laporan platform</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Kost", value: "0", icon: "🏠", color: "bg-blue-50 text-blue-600" },
              { label: "Total Booking", value: "0", icon: "📋", color: "bg-green-50 text-green-600" },
              { label: "Pendapatan", value: "Rp 0", icon: "💰", color: "bg-yellow-50 text-yellow-600" },
              { label: "Pengguna Baru", value: "0", icon: "👤", color: "bg-purple-50 text-purple-600" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-zinc-100 p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${s.color}`}>
                  {s.icon}
                </div>
                <p className="text-2xl font-bold text-zinc-800">{s.value}</p>
                <p className="text-xs text-zinc-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Placeholder Chart */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <div className="text-5xl mb-4">📈</div>
            <p className="text-zinc-400 text-sm">Grafik laporan akan muncul di sini.</p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
