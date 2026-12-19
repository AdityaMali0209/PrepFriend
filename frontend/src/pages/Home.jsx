import {
  MessageCircle,
  Brain,
  GraduationCap,
  ClipboardList,
  Mic,
  ArrowRight
} from 'lucide-react'

import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'

const features = [
  {
    icon: MessageCircle,
    title: 'AI Friend',
    description:
      'Practice natural conversations and improve your English communication skills.'
  },
  {
    icon: Brain,
    title: 'AI Interviewer',
    description:
      'Attend AI-powered mock technical and HR interviews with personalized feedback.'
  },
  {
    icon: GraduationCap,
    title: 'AI Teacher',
    description:
      'Understand technical concepts with personalized explanations and examples.'
  },
  {
    icon: ClipboardList,
    title: 'Custom Practice',
    description:
      'Select your preferred subjects and practice customized interview questions.'
  },
  {
    icon: Mic,
    title: 'Tongue Twister',
    description:
      'Improve pronunciation, fluency and speaking confidence through exercises.'
  }
]

export default function Home() {
  return (
    <>

      {/* Hero Section */}

      <section className="bg-linear-to-br from-indigo-50 to-white px-6 py-24 text-center">

        <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-medium text-indigo-700">
          AI-Powered Interview Preparation
        </span>

        <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-tight text-slate-900 md:text-7xl">
          Prepare Today.
          <br />
          <span className="text-indigo-600">
            Succeed Tomorrow.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Master technical interviews, improve communication
          skills and build confidence with your personal
          AI-powered preparation partner.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white hover:bg-indigo-700"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          <a
            href="#features"
            className="rounded-xl border border-indigo-600 px-7 py-4 font-semibold text-indigo-600 hover:bg-indigo-50"
          >
            Explore Features
          </a>

        </div>

      </section>

      {/* Features Section */}

      <section
        id="features"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20"
      >

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Everything You Need to Succeed
          </h2>

          <p className="mt-4 text-slate-600">
            Explore our AI-powered preparation tools.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </section>

      {/* Call To Action Section */}

      <section className="bg-indigo-600 px-6 py-16 text-center text-white">

        <h2 className="text-3xl font-bold">
          Ready to Start Your Interview Journey?
        </h2>

        <p className="mt-4 text-indigo-100">
          Practice smarter and become interview ready.
        </p>

        <Link
          to="/register"
          className="mt-6 inline-block rounded-lg bg-white px-8 py-3 font-bold text-indigo-600"
        >
          Create Your Account
        </Link>

      </section>

    </>
  )
}