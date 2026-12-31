
import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const response = await axios.post(
        'https://blooddonation-server-wi65.onrender.com/api/auth/forgot-password',
        { email: email.trim() }
      )

      setMessage(
        response.data.message ||
        'If this email is registered, a password reset link has been sent.'
      )

    } catch (err) {
      console.error('Forgot password error:', err.response?.data || err.message)

      if (err.response) {
        setError(
          err.response.data?.message ||
          `Server error: ${err.response.status}`
        )
      } else if (err.request) {
        setError(
          'Cannot connect to the server. Please try again.'
        )
      } else {
        setError('Something went wrong. Please try again.')
      }

    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-6 text-center">
          <div className="text-5xl">🩸</div>

          <h1 className="mt-3 text-3xl font-bold text-red-600">
            BloodCare
          </h1>

          <p className="mt-2 text-slate-600">
            Reset your password
          </p>
        </div>

        {/* Forgot Password Card */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          <h2 className="mb-2 text-xl font-bold text-slate-800">
            Forgot Password?
          </h2>

          <p className="mb-5 text-sm text-slate-600">
            Enter your registered email address.
            We will send you a password reset link.
          </p>

          {/* Success Message */}
          {message && (
            <div className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-medium text-slate-700"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                required
              />
            </div>

            {/* Send Reset Link */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

          </form>

          {/* Back to Login */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="font-semibold text-red-600 hover:text-red-700"
            >
              Back to Login
            </Link>
          </div>

        </div>
      </div>
    </main>
  )
}

export default ForgotPassword
