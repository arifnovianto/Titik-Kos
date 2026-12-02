"use client"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <nav className="w-full bg-white border-b px-6 py-3 flex items-center justify-between">
      <span className="font-semibold text-lg">Titik Kost</span>
      {user && (
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-500">{user.username}</span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
            user.role === "admin" ? "bg-black text-white" : "bg-zinc-100 text-zinc-700"
          }`}>
            {user.role}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 hover:underline"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
