import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    alert(`Login submitted!\nEmail: ${email}\nPassword: ${password}`)

    console.log('Login:', {
      email,
      password,
    })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-6 text-center">
          <div className="text-5xl">
            🩸
          </div>

          <h1 className="mt-3 text-3xl font-bold text-red-600">
            BloodCare
          </h1>

          <p className="mt-2 text-slate-600">
            Login to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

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

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                required
              />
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

              <button
                type="button"
                className="text-left font-semibold text-red-600 hover:text-red-700 sm:text-right"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 active:bg-red-800"
            >
              Login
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