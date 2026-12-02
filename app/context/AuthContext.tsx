"use client"
import { createContext, useContext, useEffect, useState } from "react"
import { apiFetch } from "../lib/api"

export interface User {
  id: number
  username: string
  email: string
  role: "user" | "admin"
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (username: string, password: string) => Promise<{ error: string | null; role: string | null }>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedToken = localStorage.getItem("access_token")
    if (savedToken) {
      setToken(savedToken)
      fetchProfile()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await apiFetch("/profile/")
      if (res.ok) {
        const data = await res.json()
        setUser(data)
      } else {
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
      }
    } finally {
      setLoading(false)
    }
  }

  const login = async (username: string, password: string): Promise<{ error: string | null; role: string | null }> => {
    const res = await apiFetch("/login/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    })
    if (!res.ok) return { error: "Username atau password salah", role: null }
    const data = await res.json()
    localStorage.setItem("access_token", data.access)
    localStorage.setItem("refresh_token", data.refresh)
    setToken(data.access)
    await fetchProfile()
    const profileRes = await apiFetch("/profile/")
    const profile = await profileRes.json()
    return { error: null, role: profile.role }
  }

  const logout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
