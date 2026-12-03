"use client"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <nav className="w-full bg-white border-b border-zinc-100 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-lg font-bold">
        Titik<span className="text-blue-600">Kost</span>
      </Link>
      {user && (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
              {user.username[0].toUpperCase()}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-zinc-800">{user.username}</p>
              <p className="text-xs text-zinc-400">{user.email}</p>
            </div>
          </div>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
            user.role === "admin"
              ? "bg-blue-100 text-blue-700"
              : "bg-zinc-100 text-zinc-600"
          }`}>
            {user.role === "admin" ? "Admin" : "User"}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm text-zinc-500 hover:text-red-500 transition"
          >
            Keluar
          </button>
        </div>
      )}
    </nav>
  )
}
