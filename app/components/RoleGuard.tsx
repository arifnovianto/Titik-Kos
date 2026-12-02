"use client"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

interface RoleGuardProps {
  children: React.ReactNode
  allowedRole: "user" | "admin"
}

export default function RoleGuard({ children, allowedRole }: RoleGuardProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login")
      } else if (user.role !== allowedRole) {
        router.push(user.role === "admin" ? "/admin/dashboard" : "/user/dashboard")
      }
    }
  }, [user, loading, allowedRole, router])

  if (loading) return <p className="text-center mt-20">Loading...</p>
  if (!user || user.role !== allowedRole) return null

  return <>{children}</>
}
