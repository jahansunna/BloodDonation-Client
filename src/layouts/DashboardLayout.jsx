import { Outlet, Link, Navigate, useNavigate } from 'react-router-dom'

function DashboardLayout() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const navigate = useNavigate()

  // ==================== LOGIN CHECK ====================

  if (!user) {
    return <Navigate to="/login" replace />
  }

  // ==================== USER ROLE ====================

  const role = user?.role

  // ==================== VALID ROLE CHECK ====================

  if (!['Donor', 'Volunteer', 'Admin'].includes(role)) {
    return <Navigate to="/home" replace />
  }

  // ==================== DASHBOARD PATH ====================

  const dashboardPath =
    role === 'Admin'
      ? '/dashboard/admin'
      : role === 'Volunteer'
        ? '/dashboard/volunteer'
        : '/dashboard/donor'

  // ==================== CURRENT PATH ====================

  const currentPath = window.location.pathname

  // ==================== ROLE PROTECTION ====================

  if (
    currentPath === '/dashboard/admin' &&
    role !== 'Admin'
  ) {
    return <Navigate to={dashboardPath} replace />
  }

  if (
    currentPath === '/dashboard/volunteer' &&
    role !== 'Volunteer'
  ) {
    return <Navigate to={dashboardPath} replace />
  }

  if (
    currentPath === '/dashboard/donor' &&
    role !== 'Donor'
  ) {
    return <Navigate to={dashboardPath} replace />
  }

  // ==================== LOGOUT ====================

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')

    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ==================== HEADER ==================== */}

      <header className="border-b bg-white shadow-sm">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          {/* ==================== LOGO ==================== */}

          <Link
            to={dashboardPath}
            className="text-2xl font-bold text-red-600"
          >
            🩸 BloodCare
          </Link>

          {/* ==================== USER + LOGOUT ==================== */}

          <div className="flex items-center gap-4">

            {/* User Information */}

            <div className="text-right">

              <p className="font-semibold text-slate-800">
                {user?.name || 'User'}
              </p>

              <p className="text-sm text-slate-500">
                {role}
              </p>

            </div>

            {/* Logout Button */}

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>

          </div>

        </div>

      </header>


      {/* ==================== MAIN LAYOUT ==================== */}

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">

        {/* ==================== SIDEBAR ==================== */}

        <aside className="hidden w-64 shrink-0 md:block">

          <div className="flex min-h-[calc(100vh-130px)] flex-col rounded-2xl bg-white p-4 shadow-sm">

            <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Dashboard
            </p>


            {/* ==================== ROLE DASHBOARD ==================== */}

            <Link
              to={dashboardPath}
              className="mb-2 block rounded-lg px-4 py-3 font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
            >

              {role === 'Donor' && '🩸 Donor Dashboard'}

              {role === 'Volunteer' && '🤝 Volunteer Dashboard'}

              {role === 'Admin' && '⚙️ Admin Dashboard'}

            </Link>


            {/* ==================== FIND DONORS ==================== */}

            <Link
              to="/donors"
              className="mb-2 block rounded-lg px-4 py-3 font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
            >
              🔎 Find Donors
            </Link>


            {/* ==================== BLOOD REQUESTS ==================== */}

            <Link
              to="/requests"
              className="mb-2 block rounded-lg px-4 py-3 font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
            >
              🩸 Blood Requests
            </Link>


            {/* ==================== PROFILE ==================== */}

            <Link
              to="/profile"
              className="block rounded-lg px-4 py-3 font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
            >
              👤 My Profile
            </Link>

          </div>

        </aside>


        {/* ==================== MOBILE NAVIGATION ==================== */}

        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white shadow-lg md:hidden">

          <div className="grid grid-cols-4">

            {/* ==================== DASHBOARD ==================== */}

            <Link
              to={dashboardPath}
              className="p-3 text-center text-xs font-medium text-slate-700"
            >

              <span className="text-lg">

                {role === 'Donor' && '🩸'}

                {role === 'Volunteer' && '🤝'}

                {role === 'Admin' && '⚙️'}

              </span>

              <span className="mt-1 block">
                Dashboard
              </span>

            </Link>


            {/* ==================== DONORS ==================== */}

            <Link
              to="/donors"
              className="p-3 text-center text-xs font-medium text-slate-700"
            >

              <span className="text-lg">
                🔎
              </span>

              <span className="mt-1 block">
                Donors
              </span>

            </Link>


            {/* ==================== REQUESTS ==================== */}

            <Link
              to="/requests"
              className="p-3 text-center text-xs font-medium text-slate-700"
            >

              <span className="text-lg">
                🩸
              </span>

              <span className="mt-1 block">
                Requests
              </span>

            </Link>


            {/* ==================== PROFILE ==================== */}

            <Link
              to="/profile"
              className="p-3 text-center text-xs font-medium text-slate-700"
            >

              <span className="text-lg">
                👤
              </span>

              <span className="mt-1 block">
                Profile
              </span>

            </Link>

          </div>

        </div>


        {/* ==================== PAGE CONTENT ==================== */}

        <main className="min-w-0 flex-1 pb-20 md:pb-0">

          <Outlet />

        </main>

      </div>

    </div>
  )
}

export default DashboardLayout