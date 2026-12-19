import { BrainCircuit } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        <div className="flex items-center gap-2">
          <BrainCircuit size={28} />

          <h2 className="text-2xl font-bold">
            PrepFriend
          </h2>
        </div>

        <p className="mt-4 text-slate-400">
          Your AI-powered partner for interview preparation
          and communication improvement.
        </p>

        <hr className="my-6 border-slate-700" />

        <p className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} PrepFriend.
          All rights reserved.
        </p>

      </div>

    </footer>
  )
}