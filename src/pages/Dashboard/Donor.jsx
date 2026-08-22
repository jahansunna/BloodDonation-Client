function Donor() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-center text-3xl font-bold text-red-600 sm:text-4xl">
          Donor Dashboard
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Manage your donations, requests and profile
        </p>

        {/* Statistics */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">0</h2>
            <p className="mt-2 text-slate-600">
              My Donations
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">0</h2>
            <p className="mt-2 text-slate-600">
              My Blood Requests
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-green-600">
              Available
            </h2>
            <p className="mt-2 text-slate-600">
              Donor Status
            </p>
          </div>

        </div>

        {/* Actions */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-slate-800">
              Create Blood Request
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Create a new request when blood is needed.
            </p>

            <button className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700">
              Create Request
            </button>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-slate-800">
              My Profile
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              View and update your personal information.
            </p>

            <button className="mt-4 rounded-lg border border-red-600 px-5 py-2.5 font-semibold text-red-600 hover:bg-red-50">
              View Profile
            </button>
          </div>

        </div>

      </div>
    </main>
  )
}

export default Donor