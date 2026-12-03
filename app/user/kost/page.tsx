"use client"
import { useState, useEffect } from "react"
import RoleGuard from "../../components/RoleGuard"
import UserSidebar from "../../components/UserSidebar"
import KostCard from "../../components/kostcard"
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
  is_favorited: boolean
}

export default function UserKostPage() {
  const [kostList, setKostList] = useState<Kost[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterKota, setFilterKota] = useState("")
  const [filterTipe, setFilterTipe] = useState("")

  // Fetch data kost dari API
  useEffect(() => {
    fetchKosts()
  }, [])

  const fetchKosts = async () => {
    setLoading(true)
    try {
      const res = await apiFetch("/kosts/")
      if (res.ok) {
        const data = await res.json()
        setKostList(data)
      }
    } catch (error) {
      console.error("Error fetching kosts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    setLoading(true)
    try {
      let url = "/kosts/?"
      if (searchQuery) url += `search=${searchQuery}&`
      if (filterKota) url += `kota=${filterKota}&`
      if (filterTipe) url += `tipe=${filterTipe}&`
      
      const res = await apiFetch(url)
      if (res.ok) {
        const data = await res.json()
        setKostList(data)
      }
    } catch (error) {
      console.error("Error searching kosts:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <RoleGuard allowedRole="user">
      <div className="flex min-h-screen bg-zinc-50">
        <UserSidebar />
        <main className="flex-1 px-8 py-10 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Cari Kost</h1>
            <p className="text-zinc-500 text-sm">Temukan kost yang sesuai kebutuhanmu</p>
          </div>

          {/* Search & Filter */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-4 space-y-3">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Cari nama atau lokasi kost..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="flex-1 border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button 
                onClick={handleSearch}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700"
              >
                🔍 Cari
              </button>
            </div>

            <div className="flex gap-3">
              <select
                value={filterKota}
                onChange={(e) => setFilterKota(e.target.value)}
                className="border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Kota</option>
                <option value="Bandung">Bandung</option>
                <option value="Jakarta">Jakarta</option>
              </select>

              <select
                value={filterTipe}
                onChange={(e) => setFilterTipe(e.target.value)}
                className="border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Tipe</option>
                <option value="putra">Putra</option>
                <option value="putri">Putri</option>
                <option value="campur">Campur</option>
              </select>

              {(searchQuery || filterKota || filterTipe) && (
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setFilterKota("")
                    setFilterTipe("")
                    fetchKosts()
                  }}
                  className="text-sm text-zinc-500 hover:text-zinc-700"
                >
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-12 text-zinc-400">Memuat data...</div>
          ) : (
            <>
              {/* Jumlah hasil */}
              <p className="text-sm text-zinc-500">
                Ditemukan <strong>{kostList.length}</strong> kost
              </p>

              {/* Grid KostCard */}
              {kostList.length === 0 ? (
                <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
                  <div className="text-5xl mb-4">🏠</div>
                  <p className="text-zinc-400">Tidak ada kost yang sesuai filter</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {kostList.map((kost) => (
                    <KostCard
                      key={kost.id}
                      nama={kost.nama}
                      alamat={`${kost.alamat}, ${kost.kota}`}
                      harga={kost.harga}
                      tersedia={kost.tersedia}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </RoleGuard>
  )
}
