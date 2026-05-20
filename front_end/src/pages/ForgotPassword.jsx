import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, Loader2 } from 'lucide-react'
import Footer from '../components/Footer'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      toast.success('Password reset instructions have been sent to your email.')
    }, 900)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-white py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.15),_transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-950/95 p-10 shadow-2xl shadow-slate-900/10 text-white backdrop-blur-xl lg:p-16">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-400">
                Forgot Password
              </p>
              <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                Reset your account access
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
                Enter your email address and we&apos;ll send instructions to help you recover your account safely.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[2rem] bg-white p-8 text-slate-900 shadow-lg shadow-black/5">
                {submitted ? (
                  <div className="space-y-6 text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Mail size={32} />
                    </div>
                    <h2 className="text-3xl font-black">Check your inbox</h2>
                    <p className="text-sm text-slate-600">
                      We&apos;ve sent a password reset link to <span className="font-semibold">{email}</span>. Follow the steps in the email to recover your account.
                    </p>
                    <Link
                      to="/login"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      Back to login
                      <ArrowLeft size={18} />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-900">Email address</label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="h-14 w-full rounded-3xl border border-slate-200 bg-slate-50 pl-14 pr-4 text-sm text-slate-900 outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-3xl bg-red-600 px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {loading ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        'Send reset link'
                      )}
                    </button>
                  </form>
                )}
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
                <h2 className="text-2xl font-black text-slate-950">Need help?</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  If you need assistance with login, account recovery, or any issue related to your profile, our support team is available to help.
                </p>
                <div className="mt-8 space-y-4 text-sm text-slate-600">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-red-500" />
                    support@studyserve.com
                  </div>
                  <div className="flex items-center gap-3">
                    <ArrowLeft className="h-4 w-4 text-red-500" />
                    <span>Return to login at any time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ForgotPassword
