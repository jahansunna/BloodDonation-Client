import { useState } from 'react'
import Select from '../components/common/Select'
import Button from '../components/common/Button'
import StatusBadge from '../components/common/StatusBadge'

const donors = [
  { id: 1, name: 'Rahim Ahmed', bloodGroup: 'O+', district: 'Sylhet', upazila: 'Sylhet Sadar' },
  { id: 2, name: 'Jannatul Ferdous', bloodGroup: 'A+', district: 'Sylhet', upazila: 'Amberkhana' },
  { id: 3, name: 'Tanvir Hasan', bloodGroup: 'B+', district: 'Sylhet', upazila: 'Zindabazar' },
]

function Donors() {
  const [bloodGroup, setBloodGroup] = useState('')
  const [district, setDistrict] = useState('')
  const [upazila, setUpazila] = useState('')
  const [results, setResults] = useState(donors)

  const handleSearch = () => {
    const filtered = donors.filter((donor) =>
      (!bloodGroup || donor.bloodGroup === bloodGroup) &&
      (!district || donor.district === district) &&
      (!upazila || donor.upazila === upazila)
    )

    setResults(filtered)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 sm:text-4xl">
            Find Blood Donors 🩸
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Search for blood donors by blood group and location.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl bg-white p-5 shadow-lg">

          <h2 className="text-xl font-bold text-slate-800">
            Search Donors
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">

            <Select
              label="Blood Group"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              placeholder="Select Blood Group"
              options={[
                { value: 'A+', label: 'A+' },
                { value: 'A-', label: 'A-' },
                { value: 'B+', label: 'B+' },
                { value: 'B-', label: 'B-' },
                { value: 'AB+', label: 'AB+' },
                { value: 'AB-', label: 'AB-' },
                { value: 'O+', label: 'O+' },
                { value: 'O-', label: 'O-' },
              ]}
            />

            <Select
              label="District"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Select District"
              options={[
                { value: 'Sylhet', label: 'Sylhet' },
                { value: 'Dhaka', label: 'Dhaka' },
                { value: 'Chattogram', label: 'Chattogram' },
                { value: 'Moulvibazar', label: 'Moulvibazar' },
                { value: 'Habiganj', label: 'Habiganj' },
                { value: 'Sunamganj', label: 'Sunamganj' },
              ]}
            />

            <input
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              placeholder="Enter Upazila"
              className="mt-7 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />

          </div>

          <Button
            type="button"
            onClick={handleSearch}
            className="mt-6 w-full"
          >
            Search Donors
          </Button>

        </div>

        {/* Results */}
        <section className="mt-10">

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">
              Available Donors
            </h2>

            <p className="text-sm text-slate-500">
              {results.length} donors available
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {results.map((donor) => (
              <div
                key={donor.id}
                className="rounded-xl bg-white p-6 shadow-sm"
              >

                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold text-slate-800">
                    {donor.name}
                  </h3>

                  <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                    {donor.bloodGroup}
                  </span>
                </div>

                <p className="mt-4 text-slate-600">
                  📍 {donor.district}, {donor.upazila}
                </p>

                <div className="mt-2">
                  <StatusBadge status="available" />
                </div>

                <Button
                  variant="secondary"
                  type="button"
                  className="mt-5 w-full"
                >
                  Contact Donor
                </Button>

              </div>
            ))}

          </div>

          {results.length === 0 && (
            <p className="mt-8 text-center text-slate-500">
              No donors found.
            </p>
          )}

        </section>

      </div>
    </main>
  )
}

export default Donors