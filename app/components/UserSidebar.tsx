"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"

const menus = [
  { label: "Dashboard", href: "/user/dashboard", icon: "🏠" },
  { label: "Cari Kost", href: "/user/kost", icon: "🔍" },
  { label: "Favorit", href: "/user/favorit", icon: "❤️" },
  { label: "Booking Saya", href: "/user/booking", icon: "📋" },
  { label: "Profil", href: "/user/profil", icon: "👤" },
]

export default function UserSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-zinc-100 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-zinc-100">
        <Link href="/" className="text-xl font-bold">
          Titik<span className="text-blue-600">Kost</span>
        </Link>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 border-b border-zinc-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-800">{user?.username}</p>
            <p className="text-xs text-zinc-400">{user?.email || "User"}</p>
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
                  ? "bg-blue-50 text-blue-600"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <span className="text-base">{menu.icon}</span>
              {menu.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-zinc-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
        >
          <span className="text-base">🚪</span>
          Keluar
        </button>
      </div>
    </aside>
  )
}
