import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from './Button'

const linkClass = ({ isActive }) =>
  `text-sm font-semibold transition-colors ${
    isActive
      ? 'text-red-600'
      : 'text-slate-600 hover:text-red-600'
  }`

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  // ==================== DASHBOARD PATH ====================

  const dashboardPath =
    user?.role === 'Admin'
      ? '/dashboard/admin'
      : user?.role === 'Volunteer'
        ? '/dashboard/volunteer'
        : '/dashboard/donor'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">

      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:min-h-20 lg:px-8">

        {/* Logo */}

        <Link
          to="/home"
          className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl"
        >
          BloodCare <span className="text-lg sm:text-xl">🩸</span>
        </Link>


        {/* ==================== DESKTOP NAVIGATION ==================== */}

        <div className="hidden items-center gap-7 md:flex lg:gap-9">

          <NavLink
            to="/home"
            className={linkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/donors"
            className={linkClass}
          >
            Donors
          </NavLink>

          <NavLink
            to="/requests"
            className={linkClass}
          >
            Requests
          </NavLink>

          <NavLink
            to="/profile"
            className={linkClass}
          >
            Profile
          </NavLink>


          {/* Dashboard */}

          <NavLink
            to={dashboardPath}
            className={linkClass}
          >
            Dashboard
          </NavLink>

        </div>


        {/* ==================== DESKTOP LOGIN / LOGOUT ==================== */}

        <div className="hidden md:block">

          {user ? (

            <Button
              variant="secondary"
              onClick={onLogout}
              className="px-3 py-2 text-sm sm:px-4"
            >
              Logout
            </Button>

          ) : (

            <Link to="/login">

              <Button className="px-4 py-2 text-sm sm:px-5">
                Login
              </Button>

            </Link>

          )}

        </div>


        {/* ==================== MOBILE MENU BUTTON ==================== */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </nav>


      {/* ==================== MOBILE NAVIGATION ==================== */}

      {menuOpen && (

        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-md md:hidden">

          <div className="flex flex-col gap-2">

            {/* Home */}

            <NavLink
              to="/home"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-red-50 text-red-600'
                    : 'text-slate-600 hover:bg-red-50 hover:text-red-600'
                }`
              }
            >
              Home
            </NavLink>


            {/* Donors */}

            <NavLink
              to="/donors"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-red-50 text-red-600'
                    : 'text-slate-600 hover:bg-red-50 hover:text-red-600'
                }`
              }
            >
              Donors
            </NavLink>


            {/* Requests */}

            <NavLink
              to="/requests"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-red-50 text-red-600'
                    : 'text-slate-600 hover:bg-red-50 hover:text-red-600'
                }`
              }
            >
              Requests
            </NavLink>


            {/* Profile */}

            <NavLink
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-red-50 text-red-600'
                    : 'text-slate-600 hover:bg-red-50 hover:text-red-600'
                }`
              }
            >
              Profile
            </NavLink>


            {/* ==================== DASHBOARD ==================== */}

            <NavLink
              to={dashboardPath}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-red-50 text-red-600'
                    : 'text-slate-600 hover:bg-red-50 hover:text-red-600'
                }`
              }
            >
              Dashboard
            </NavLink>


            {/* ==================== LOGIN / LOGOUT ==================== */}

            {user ? (

              <Button
                variant="secondary"
                onClick={() => {
                  onLogout()
                  setMenuOpen(false)
                }}
                className="mt-2 w-full py-3"
              >
                Logout
              </Button>

            ) : (

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-2"
              >
                <Button className="w-full py-3">
                  Login
                </Button>
              </Link>

            )}

          </div>

        </div>

      )}

    </header>
  )
}

export default Navbar