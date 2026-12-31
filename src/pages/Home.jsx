
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

            {/* Left Content */}
            <div className="text-center lg:text-left">

              <span className="inline-block rounded-full bg-red-100 px-4 py-2 text-xs font-semibold text-red-600 sm:text-sm">
                🩸 Every Drop Matters
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-slate-800 sm:text-5xl lg:text-6xl">
                Donate Blood,
                <span className="block text-red-600">
                  Save Lives
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
                BloodCare connects blood donors with people who need blood.
                Find a donor, request blood, and help save a life.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">

                <Link
                  to="/donors"
                  className="w-full rounded-lg bg-red-600 px-6 py-3 text-center font-semibold text-white shadow transition hover:bg-red-700 sm:w-auto"
                >
                  Find Blood Donors
                </Link>

                <Link
                  to="/requests"
                  className="w-full rounded-lg border border-red-600 bg-white px-6 py-3 text-center font-semibold text-red-600 transition hover:bg-red-50 sm:w-auto"
                >
                  Blood Requests
                </Link>

              </div>

            </div>

            {/* Right Card */}
            <div className="flex justify-center">

              <div className="w-full max-w-sm rounded-3xl bg-red-600 p-6 text-center text-white shadow-xl sm:max-w-md sm:p-8">

                <div className="text-6xl sm:text-7xl">
                  🩸
                </div>

                <h2 className="mt-4 text-2xl font-bold sm:mt-5 sm:text-3xl">
                  Be a Blood Donor
                </h2>

                <p className="mt-3 text-sm leading-6 text-red-100 sm:text-base">
                  Your donation can make a difference in someone's life.
                </p>

                <Link
                  to="/login"
                  className="mt-6 inline-block w-full rounded-lg bg-white px-6 py-3 font-semibold text-red-600 transition hover:bg-red-50 sm:w-auto"
                >
                  Get Started
                </Link>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-12">

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">

          <div className="rounded-xl border border-slate-200 p-5 text-center shadow-sm sm:p-6">
            <h2 className="text-3xl font-bold text-red-600">
              500+
            </h2>

            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Registered Donors
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-5 text-center shadow-sm sm:p-6">
            <h2 className="text-3xl font-bold text-red-600">
              200+
            </h2>

            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Blood Requests
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-5 text-center shadow-sm sm:p-6">
            <h2 className="text-3xl font-bold text-red-600">
              150+
            </h2>

            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Lives Helped
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              How BloodCare Works
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              Helping donors and patients connect easily.
            </p>

          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 md:gap-6">

            {/* Card 1 */}
            <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1">

              <div className="text-4xl">
                🔍
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-800 sm:text-xl">
                Find a Donor
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Search for blood donors by blood group and location.
              </p>

            </div>

            {/* Card 2 */}
            <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1">

              <div className="text-4xl">
                📝
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-800 sm:text-xl">
                Request Blood
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Create a blood request when you or someone needs help.
              </p>

            </div>

            {/* Card 3 */}
            <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1">

              <div className="text-4xl">
                ❤️
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-800 sm:text-xl">
                Save a Life
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                Connect with donors and help someone in need.
              </p>

            </div>

          </div>

        </div>
      </section>

    </main>
  )
}

export default Home
