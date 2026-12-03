"use client"
import { useState, useEffect } from "react"
import RoleGuard from "../../components/RoleGuard"
import AdminSidebar from "../../components/AdminSidebar"
import { apiFetch } from "../../lib/api"

interface Kost {
  id: number
  nama: string
  alamat: string
  kota: string
  harga: number
  tipe: string
  fasilitas: string
  deskripsi: string
  tersedia: boolean
}

export default function AdminKostPage() {
  const [kosts, setKosts] = useState<Kost[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState({
    nama: "",
    alamat: "",
    kota: "",
    harga: 0,
    tipe: "campur",
    fasilitas: "",
    deskripsi: "",
    tersedia: true,
  })

  useEffect(() => {
    fetchKosts()
  }, [])

  const fetchKosts = async () => {
    setLoading(true)
    try {
      const res = await apiFetch("/kosts/")
      if (res.ok) {
        const data = await res.json()
        setKosts(data)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const url = editId ? `/kosts/${editId}/` : "/kosts/"
    const method = editId ? "PUT" : "POST"
    
    const res = await apiFetch(url, {
      method,
      body: JSON.stringify(form),
    })
    
    if (res.ok) {
      alert(editId ? "Kost berhasil diupdate!" : "Kost berhasil ditambahkan!")
      setShowForm(false)
      setEditId(null)
      resetForm()
      fetchKosts()
    } else {
      const error = await res.json()
      alert("Gagal: " + JSON.stringify(error))
    }
  }

  const handleEdit = (kost: Kost) => {
    setEditId(kost.id)
    setForm({
      nama: kost.nama,
      alamat: kost.alamat,
      kota: kost.kota,
      harga: kost.harga,
      tipe: kost.tipe,
      fasilitas: kost.fasilitas,
      deskripsi: kost.deskripsi,
      tersedia: kost.tersedia,
    })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin hapus kost ini?")) return
    
    const res = await apiFetch(`/kosts/${id}/`, { method: "DELETE" })
    if (res.ok) {
      alert("Kost berhasil dihapus!")
      fetchKosts()
    }
  }

  const resetForm = () => {
    setForm({
      nama: "",
      alamat: "",
      kota: "",
      harga: 0,
      tipe: "campur",
      fasilitas: "",
      deskripsi: "",
      tersedia: true,
    })
  }

  return (
    <RoleGuard allowedRole="admin">
      <div className="flex min-h-screen bg-zinc-50">
        <AdminSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-zinc-800">Kelola Kost</h1>
              <p className="text-zinc-500 text-sm">Tambah, edit, atau hapus data kost</p>
            </div>
            <button
              onClick={() => {
                setShowForm(!showForm)
                setEditId(null)
                resetForm()
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              {showForm ? "Tutup Form" : "+ Tambah Kost Baru"}
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="bg-white rounded-2xl border border-zinc-100 p-6">
              <h3 className="font-semibold text-zinc-800 mb-4">
                {editId ? "Edit Kost" : "Tambah Kost Baru"}
              </h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Nama Kost</label>
                  <input
                    type="text"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Kota</label>
                  <input
                    type="text"
                    value={form.kota}
                    onChange={(e) => setForm({ ...form, kota: e.target.value })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Alamat</label>
                  <textarea
                    value={form.alamat}
                    onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                    rows={2}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Harga/Bulan</label>
                  <input
                    type="number"
                    value={form.harga}
                    onChange={(e) => setForm({ ...form, harga: parseInt(e.target.value) })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Tipe</label>
                  <select
                    value={form.tipe}
                    onChange={(e) => setForm({ ...form, tipe: e.target.value })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="putra">Putra</option>
                    <option value="putri">Putri</option>
                    <option value="campur">Campur</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Fasilitas (pisahkan dengan koma)</label>
                  <input
                    type="text"
                    value={form.fasilitas}
                    onChange={(e) => setForm({ ...form, fasilitas: e.target.value })}
                    placeholder="WiFi, AC, Kasur, Lemari"
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Deskripsi</label>
                  <textarea
                    value={form.deskripsi}
                    onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
                    rows={3}
                  />
                </div>

                <div className="col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.tersedia}
                    onChange={(e) => setForm({ ...form, tersedia: e.target.checked })}
                    className="rounded"
                  />
                  <label className="text-sm text-zinc-700">Tersedia untuk disewa</label>
                </div>

                <div className="col-span-2 flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    {editId ? "Update Kost" : "Tambah Kost"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditId(null)
                      resetForm()
                    }}
                    className="border border-zinc-200 px-4 py-2 rounded-lg text-sm text-zinc-600 hover:bg-zinc-50"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table */}
          <div className="bg-white rounded-2xl border border-zinc-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100">
              <h2 className="font-semibold text-zinc-800">Daftar Kost ({kosts.length})</h2>
            </div>
            {loading ? (
              <div className="p-6 text-center text-zinc-400 text-sm">Memuat data...</div>
            ) : kosts.length === 0 ? (
              <div className="p-12 text-center">
                <div className="text-5xl mb-4">🏠</div>
                <p className="text-zinc-400 text-sm">Belum ada data kost.</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-zinc-50">
                  <tr className="text-left text-zinc-500">
                    <th className="px-6 py-3 font-medium">Nama</th>
                    <th className="px-6 py-3 font-medium">Kota</th>
                    <th className="px-6 py-3 font-medium">Harga</th>
                    <th className="px-6 py-3 font-medium">Tipe</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {kosts.map((kost) => (
                    <tr key={kost.id} className="border-t border-zinc-50 hover:bg-zinc-50">
                      <td className="px-6 py-3 font-medium text-zinc-800">{kost.nama}</td>
                      <td className="px-6 py-3 text-zinc-500">{kost.kota}</td>
                      <td className="px-6 py-3 text-zinc-800">Rp {kost.harga.toLocaleString('id-ID')}</td>
                      <td className="px-6 py-3">
                        <span className="px-2.5 py-1 rounded-full text-xs bg-zinc-100 text-zinc-600">
                          {kost.tipe}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs ${
                          kost.tersedia ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                        }`}>
                          {kost.tersedia ? "Tersedia" : "Penuh"}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(kost)}
                            className="text-blue-600 hover:underline text-xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(kost.id)}
                            className="text-red-600 hover:underline text-xs"
                          >
                            Hapus
                          </button>
                        </div>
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
