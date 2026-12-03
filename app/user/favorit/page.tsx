"use client"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"

export default function UserFavoritPage() {
  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Favorit</h1>
            <p className="text-zinc-500 text-sm">Kost yang kamu simpan</p>
          </div>

          {/* Placeholder */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <div className="text-5xl mb-4">❤️</div>
            <p className="text-zinc-400 text-sm">Belum ada kost favorit.</p>
            <p className="text-zinc-400 text-sm">Tambahkan kost ke favorit saat menelusuri.</p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
