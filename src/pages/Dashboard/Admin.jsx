function Admin() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-center text-3xl font-bold text-red-600 sm:text-4xl">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Manage users, donors and blood requests
        </p>

        {/* Statistics */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">
              0
            </h2>
            <p className="mt-2 text-slate-600">
              Total Users
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">
              0
            </h2>
            <p className="mt-2 text-slate-600">
              Blood Donors
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">
              0
            </h2>
            <p className="mt-2 text-slate-600">
              Blood Requests
            </p>
          </div>

        </div>

        {/* User Management */}
        <div className="mt-8 rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-slate-800">
            User Management
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Manage users, block or unblock accounts, and change user roles.
          </p>

          <button className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700">
            Manage Users
          </button>

        </div>

      </div>
    </main>
  )
}

export default Admin