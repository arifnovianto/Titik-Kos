"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"

const menus = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "📊" },
  { label: "Kelola Kost", href: "/admin/kost", icon: "🏠" },
  { label: "Pengguna", href: "/admin/users", icon: "👥" },
  { label: "Booking", href: "/admin/booking", icon: "📋" },
  { label: "Laporan", href: "/admin/laporan", icon: "📈" },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: "⚙️" },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <aside className="w-64 min-h-screen bg-zinc-900 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-zinc-800">
        <Link href="/" className="text-xl font-bold text-white">
          Titik<span className="text-blue-400">Kost</span>
        </Link>
        <p className="text-xs text-zinc-500 mt-0.5">Admin Panel</p>
      </div>

      {/* Admin Info */}
      <div className="px-6 py-4 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{user?.username}</p>
            <span className="text-xs bg-blue-900 text-blue-300 px-2 py-0.5 rounded-full">Admin</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menus.map((menu) => {
          const isActive = pathname === menu.href
          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              <span className="text-base">{menu.icon}</span>
              {menu.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-zinc-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-400 hover:bg-zinc-800 transition"
        >
          <span className="text-base">🚪</span>
          Keluar
        </button>
      </div>
    </aside>
  )
}
