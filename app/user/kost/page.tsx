"use client"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"

export default function UserKostPage() {
  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Cari Kost</h1>
            <p className="text-zinc-500 text-sm">Temukan kost yang sesuai kebutuhanmu</p>
          </div>

          {/* Search */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Cari nama atau lokasi kost..."
              className="flex-1 border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700">
              Cari
            </button>
          </div>

          {/* Placeholder */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-zinc-400 text-sm">Belum ada data kost tersedia.</p>
            <p className="text-zinc-400 text-sm">Data akan muncul setelah admin menambahkan kost.</p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
