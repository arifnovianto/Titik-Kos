"use client"

interface KostCardProps {
  nama: string
  alamat: string
  harga: number
  tersedia: boolean
}

export default function KostCard({ nama, alamat, harga, tersedia }: KostCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-5 hover:shadow-md transition">
      {/* Nama */}
      <h3 className="text-lg font-semibold text-zinc-800 mb-1">{nama}</h3>
      
      {/* Alamat */}
      <p className="text-sm text-zinc-500 mb-3">{alamat}</p>
      
      {/* Harga */}
      <p className="text-xl font-bold text-zinc-900 mb-2">
        Rp {harga.toLocaleString("id-ID")}
        <span className="text-xs font-normal text-zinc-400"> / bulan</span>
      </p>
      
      {/* Status */}
      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
        tersedia 
          ? "bg-green-50 text-green-600" 
          : "bg-red-50 text-red-500"
      }`}>
        {tersedia ? "✓ Tersedia" : "✕ Penuh"}
      </span>
    </div>
  )
}
