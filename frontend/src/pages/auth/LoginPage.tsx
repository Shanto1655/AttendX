
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

import Button from '../../components/ui/button'
import Input from '../../components/ui/input'
import Logo from '../../components/common/logo'

const features = [
  'AI-powered attendance',
  'Real-time attendance insights',
  'Centralized student support',
]

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setMessage('Authentication will be available after backend integration.')
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">

      {/* Branding panel */}
      <section className="relative hidden flex-col justify-between
        overflow-hidden bg-indigo-900 p-12 text-white lg:flex">

        <div className="absolute -bottom-32 -left-32 h-96 w-96
          rounded-full bg-indigo-600/30" />

        <div className="absolute -right-24 -top-24 h-80 w-80
          rounded-full bg-indigo-500/20" />

        <div className="relative">
          <div className="inline-block rounded-xl bg-white p-3">
            <div className="text-heading">
              <Logo />
            </div>
          </div>
        </div>

        <div className="relative max-w-lg">
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            A smarter connected campus.
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-indigo-200">
            Intelligent attendance, actionable insights and
            seamless campus management.
          </p>

          <div className="mt-8 space-y-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-indigo-300" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-indigo-200">
          AttendX · Intelligent Campus Management
        </p>
      </section>

      {/* Login panel */}
      <section className="flex flex-col items-center justify-center
        px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">

          <div className="mb-10 lg:hidden">
            <Logo />
          </div>

          <h2 className="text-3xl font-bold tracking-tight">
            Welcome back
          </h2>

          <p className="mt-2 text-sm text-muted">
            Sign in to your AttendX account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Input
              label="Email address"
              type="email"
              name="email"
              autoComplete="username"
              placeholder="you@institution.edu"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`}
    title="Enter a valid email address, such as student@college.edu"
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <Button type="submit" className="w-full py-3">
              Sign in
              <ArrowRight size={17} />
            </Button>

            {message && (
              <p
                role="status"
                className="rounded-lg bg-primary-light p-3
                  text-sm text-primary"
              >
                {message}
              </p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Need help? Contact your administrator.
          </p>

          <div className="mt-12 flex items-center justify-center
            gap-2 text-xs text-muted">
            <ShieldCheck size={16} />
            Secure institutional access
          </div>
        </div>
      </section>
    </main>
  )
}
