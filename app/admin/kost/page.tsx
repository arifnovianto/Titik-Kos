"use client"
import RoleGuard from "../../components/RoleGuard"
import AdminSidebar from "../../components/AdminSidebar"

export default function AdminKostPage() {
  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen bg-zinc-50">
        <AdminSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Kelola Kost</h1>
            <p className="text-zinc-500 text-sm">Tambah, edit, atau hapus data kost</p>
          </div>

          {/* Button Tambah */}
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
            + Tambah Kost Baru
          </button>

          {/* Placeholder */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <div className="text-5xl mb-4">🏠</div>
            <p className="text-zinc-400 text-sm">Belum ada data kost.</p>
            <p className="text-zinc-400 text-sm">Tambahkan kost pertama untuk mulai.</p>
          </div>
        </main>
      </div>
    </RoleGuard>
  )
}
