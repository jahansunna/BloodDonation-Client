
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError('')

    try {
      const response = await axios.post(
        'https://blooddonation-server-wi65.onrender.com/api/auth/login',
        {
          email,
          password,
        }
      )

      const { token, user } = response.data

      // Save JWT token
      localStorage.setItem('token', token)

      // Save user information
      localStorage.setItem('user', JSON.stringify(user))

      console.log('Login successful:', user)

      // Login করার পর Home page-এ যাবে
      navigate('/home')

    } catch (error) {
      console.error('Login error:', error)

      setError(
        error.response?.data?.message ||
        'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-6 text-center">
          <div className="text-5xl">🩸</div>

          <h1 className="mt-3 text-3xl font-bold text-red-600">
            BloodCare
          </h1>

          <p className="mt-2 text-slate-600">
            Login to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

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
                placeholder="Enter your email"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-medium text-slate-700"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-slate-800 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-red-600"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Remember / Forgot */}
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">

              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-red-600"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-left font-semibold text-red-600 hover:text-red-700 sm:text-right"
              >
                Forgot Password?
              </Link>

            </div>

            {/* Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 active:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

          </form>

          {/* Register */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="mt-1 inline-block font-semibold text-red-600 hover:text-red-700"
            >
              Create an Account
            </Link>
          </div>

        </div>
      </div>
    </main>
  )
}

export default Login
