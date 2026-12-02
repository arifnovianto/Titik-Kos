import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Titik Kost</h1>
        <p className="text-zinc-500">Platform pencarian kost terpercaya</p>
        <div className="flex gap-3 justify-center pt-2">
          <Link
            href="/login"
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-zinc-800"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="border border-black px-6 py-2 rounded-lg hover:bg-zinc-100"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}
