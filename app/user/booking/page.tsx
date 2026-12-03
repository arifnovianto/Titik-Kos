"use client"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"

export default function UserBookingPage() {
  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Booking Saya</h1>
            <p className="text-zinc-500 text-sm">Riwayat dan status booking kamu</p>
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            {["Semua", "Menunggu", "Aktif", "Selesai"].map((f) => (
              <button
                key={f}
                className="px-4 py-1.5 rounded-full text-xs font-medium border border-zinc-200 text-zinc-600 hover:bg-zinc-100 transition"
              >
                {f}
              </button>
            ))}
          </div>

          {/* Placeholder */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <div className="text-5xl mb-4">📋</div>
            <p className="text-zinc-400 text-sm">Belum ada riwayat booking.</p>
            <p className="text-zinc-400 text-sm">Booking kost pertamamu sekarang.</p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
