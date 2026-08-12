function Requests() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="text-center">

          <span className="inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            ❤️ Help Someone
          </span>

          <h1 className="mt-4 text-4xl font-bold text-slate-800">
            Blood Requests
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            View blood requests from people who urgently need blood.
            You can help by becoming a donor.
          </p>

        </div>

        {/* Create Request */}
        <div className="mt-10 flex justify-end">

          <button className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
            + Create Blood Request
          </button>

        </div>

        {/* Request Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* Request 1 */}
          <div className="rounded-xl bg-white p-6 shadow-md">

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Rahim Ahmed
              </h2>

              <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                O+
              </span>

            </div>

            <div className="mt-5 space-y-3 text-slate-600">

              <p>
                📍 Sylhet
              </p>

              <p>
                🏥 Sylhet MAG Osmani Medical College Hospital
              </p>

              <p>
                📅 Needed: Today
              </p>

            </div>

            <span className="mt-5 inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
              Urgent
            </span>

            <button className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700">
              I Can Donate
            </button>

          </div>

          {/* Request 2 */}
          <div className="rounded-xl bg-white p-6 shadow-md">

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Jannatul Ferdous
              </h2>

              <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                A+
              </span>

            </div>

            <div className="mt-5 space-y-3 text-slate-600">

              <p>
                📍 Amberkhana
              </p>

              <p>
                🏥 Al Haramain Hospital
              </p>

              <p>
                📅 Needed: Tomorrow
              </p>

            </div>

            <span className="mt-5 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              Normal
            </span>

            <button className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700">
              I Can Donate
            </button>

          </div>

          {/* Request 3 */}
          <div className="rounded-xl bg-white p-6 shadow-md">

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Tanvir Hasan
              </h2>

              <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                B+
              </span>

            </div>

            <div className="mt-5 space-y-3 text-slate-600">

              <p>
                📍 Zindabazar
              </p>

              <p>
                🏥 Ibn Sina Hospital
              </p>

              <p>
                📅 Needed: 20 Aug
              </p>

            </div>

            <span className="mt-5 inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
              Urgent
            </span>

            <button className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700">
              I Can Donate
            </button>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Requests