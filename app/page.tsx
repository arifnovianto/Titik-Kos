import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-100">
        <span className="text-xl font-bold tracking-tight">Titik<span className="text-blue-600">Kost</span></span>
        <div className="flex gap-3">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-zinc-700 hover:text-black">
            Masuk
          </Link>
          <Link href="/register" className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Daftar
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-8 py-24 text-center">
        <h1 className="text-5xl font-bold text-zinc-900 leading-tight mb-6">
          Temukan Kost Impian<br />
          <span className="text-blue-600">dengan Mudah</span>
        </h1>
        <p className="text-lg text-zinc-500 max-w-xl mx-auto mb-10">
          Ribuan pilihan kost di seluruh kota. Cari, bandingkan, dan booking langsung dari satu tempat.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition">
            Mulai Sekarang
          </Link>
          <Link href="/login" className="px-6 py-3 border border-zinc-200 text-zinc-700 font-medium rounded-xl hover:bg-zinc-50 transition">
            Sudah Punya Akun
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-8 pb-24 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { icon: "🏠", title: "Ribuan Pilihan", desc: "Kost di berbagai lokasi strategis tersedia untuk kamu." },
          { icon: "⚡", title: "Booking Cepat", desc: "Proses booking mudah, langsung konfirmasi dari pemilik." },
          { icon: "🔒", title: "Aman & Terpercaya", desc: "Semua kost telah diverifikasi oleh tim kami." },
        ].map((f) => (
          <div key={f.title} className="p-6 rounded-2xl border border-zinc-100 hover:shadow-md transition">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-zinc-800 mb-1">{f.title}</h3>
            <p className="text-sm text-zinc-500">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
