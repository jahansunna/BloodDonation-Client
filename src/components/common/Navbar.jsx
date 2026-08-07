import { Link, NavLink } from 'react-router-dom'
import Button from './Button'

const linkClass = ({ isActive }) =>
  `text-sm font-semibold transition-colors ${
    isActive
      ? 'text-red-600'
      : 'text-slate-600 hover:text-red-600'
  }`

function Navbar({ user, onLogout }) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white shadow-sm md:h-20">
      <nav className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl"
        >
          BloodCare <span className="text-lg sm:text-xl">🩸</span>
        </Link>

        {/* Center: Navigation */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex lg:gap-9">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/donors" className={linkClass}>
            Find Donors
          </NavLink>

          <NavLink to="/requests" className={linkClass}>
            Requests
          </NavLink>
        </div>

        {/* Right: Login / Logout */}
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
      </nav>
    </header>
  )
}

export default Navbar