function Donors() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-600">
            Find Blood Donors 🩸
          </h1>

          <p className="mt-3 text-lg text-slate-600">
            Search for blood donors by blood group and location.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white p-6 shadow-lg">

          <h2 className="text-2xl font-bold text-slate-800">
            Search Donors
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Blood Group
              </label>

              <select className="w-full rounded-lg border border-slate-300 px-4 py-3">
                <option>Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Location
              </label>

              <input
                type="text"
                placeholder="Enter location"
                className="w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>

          </div>

          <button className="mt-6 w-full rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
            Search Donors
          </button>
        </div>

        <section className="mt-12">

          <h2 className="text-2xl font-bold text-slate-800">
            Available Donors
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-xl bg-white p-6 shadow">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  Rahim Ahmed
                </h3>

                <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                  O+
                </span>
              </div>

              <p className="mt-4 text-slate-600">
                📍 Sylhet
              </p>

              <p className="mt-2 text-sm font-medium text-green-600">
                ● Available
              </p>

              <button className="mt-5 w-full rounded-lg border border-red-600 py-2 text-red-600 hover:bg-red-50">
                Contact Donor
              </button>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  Jannatul Ferdous
                </h3>

                <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                  A+
                </span>
              </div>

              <p className="mt-4 text-slate-600">
                📍 Sylhet
              </p>

              <p className="mt-2 text-sm font-medium text-green-600">
                ● Available
              </p>

              <button className="mt-5 w-full rounded-lg border border-red-600 py-2 text-red-600 hover:bg-red-50">
                Contact Donor
              </button>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  Tanvir Hasan
                </h3>

                <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                  B+
                </span>
              </div>

              <p className="mt-4 text-slate-600">
                📍 Sylhet
              </p>

              <p className="mt-2 text-sm font-medium text-green-600">
                ● Available
              </p>

              <button className="mt-5 w-full rounded-lg border border-red-600 py-2 text-red-600 hover:bg-red-50">
                Contact Donor
              </button>
            </div>

          </div>
        </section>

      </div>
    </main>
  )
}

export default Donors