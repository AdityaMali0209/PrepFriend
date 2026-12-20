import { BrainCircuit } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackendStatus from './BackendStatus'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        <Link to="/" className="flex items-center gap-2">
          <BrainCircuit size={32} className="text-indigo-600" />

          <span className="text-2xl font-bold text-indigo-600">
            PrepFriend
          </span>
        </Link>

        <div className="flex items-center gap-5">

          <Link to="/" className="text-slate-700 hover:text-indigo-600">
            Home
          </Link>

          <a href="/#features" className="text-slate-700 hover:text-indigo-600">
            Features
          </a>

          <BackendStatus />

          <Link
            to="/login"
            className="font-medium text-indigo-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
          >
            Sign Up
          </Link>

        </div>

      </div>

    </nav>
  )
}