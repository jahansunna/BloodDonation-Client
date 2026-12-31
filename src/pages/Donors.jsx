
import { useEffect, useState } from 'react'
import Select from '../components/common/Select'
import Button from '../components/common/Button'
import StatusBadge from '../components/common/StatusBadge'
import axios from 'axios'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

function Donors() {
  const [bloodGroup, setBloodGroup] = useState('')
  const [district, setDistrict] = useState('')
  const [upazila, setUpazila] = useState('')

  const [donors, setDonors] = useState([])
  const [results, setResults] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // ==================== GET DONORS ====================

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(
          'http://localhost:5000/api/donors'
        )

        setDonors(response.data.donors)
        setResults(response.data.donors)
      } catch (error) {
        console.error('Donor fetch error:', error)

        setError(
          error.response?.data?.message ||
            'Failed to load donors.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDonors()
  }, [])

  // ==================== SEARCH ====================

  const handleSearch = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'http://localhost:5000/api/donors',
        {
          params: {
            bloodGroup,
            district,
            upazila,
          },
        }
      )

      setResults(response.data.donors)
    } catch (error) {
      console.error('Donor search error:', error)

      setError(
        error.response?.data?.message ||
          'Failed to search donors.'
      )
    } finally {
      setLoading(false)
    }
  }

  // ==================== DOWNLOAD PDF ====================

  const handleExportPDF = () => {
    if (results.length === 0) {
      alert('No donor data available to download.')
      return
    }

    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text('BloodCare - Donor Search Results', 14, 20)

    doc.setFontSize(11)
    doc.text('Total Donors: ' + results.length, 14, 30)
    doc.text('Date: ' + new Date().toLocaleDateString(), 14, 37)

    autoTable(doc, {
      startY: 45,
      head: [['No.', 'Donor Name', 'Blood Group', 'District', 'Upazila']],
      body: results.map((donor, index) => [
        index + 1,
        donor.name || 'N/A',
        donor.bloodGroup || 'N/A',
        donor.district || 'N/A',
        donor.upazila || 'N/A',
      ]),
      theme: 'grid',
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [220, 38, 38],
      },
    })

    doc.save('BloodCare_Donor_Search_Results.pdf')
  }

  // ==================== RESET ====================

  const handleReset = () => {
    setBloodGroup('')
    setDistrict('')
    setUpazila('')

    setResults(donors)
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

            {/* Blood Group */}

            <Select
              label="Blood Group"
              value={bloodGroup}
              onChange={(e) =>
                setBloodGroup(e.target.value)
              }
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

            {/* District */}

            <Select
              label="District"
              value={district}
              onChange={(e) =>
                setDistrict(e.target.value)
              }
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

            {/* Upazila */}

            <input
              value={upazila}
              onChange={(e) =>
                setUpazila(e.target.value)
              }
              placeholder="Enter Upazila"
              className="mt-7 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />

          </div>

          {/* Buttons */}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">

            <Button
              type="button"
              onClick={handleSearch}
              className="w-full"
            >
              Search Donors
            </Button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Reset
            </button>

          </div>

        </div>

        {/* Error */}

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Results */}

        <section className="mt-10">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <h2 className="text-2xl font-bold text-slate-800">
              Available Donors
            </h2>

            <div className="flex items-center gap-3">

              {!loading && (
                <p className="text-sm text-slate-500">
                  {results.length} donors available
                </p>
              )}

              <Button
                type="button"
                onClick={handleExportPDF}
                disabled={loading || results.length === 0}
              >
                Download PDF
              </Button>

            </div>

          </div>

          {/* Loading */}

          {loading && (
            <div className="mt-10 text-center">

              <div className="text-4xl">
                🩸
              </div>

              <p className="mt-3 text-slate-500">
                Loading donors...
              </p>

            </div>
          )}

          {/* Donor Cards */}

          {!loading && results.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {results.map((donor) => (

                <div
                  key={donor._id}
                  className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                >

                  {/* Name + Blood Group */}

                  <div className="flex items-start justify-between gap-3">

                    <h3 className="text-xl font-bold text-slate-800">
                      {donor.name}
                    </h3>

                    <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                      {donor.bloodGroup}
                    </span>

                  </div>

                  {/* Location */}

                  <p className="mt-4 text-slate-600">
                    📍 {donor.district}, {donor.upazila}
                  </p>

                  {/* Status */}

                  <div className="mt-2">
                    <StatusBadge status="available" />
                  </div>

                  {/* Contact */}

                  <Button
                    variant="secondary"
                    type="button"
                    className="mt-5 w-full"
                    onClick={() => {
                      alert(
                        `Donor Email: ${donor.email}`
                      )
                    }}
                  >
                    Contact Donor
                  </Button>

                </div>

              ))}

            </div>
          )}

          {/* No Results */}

          {!loading && results.length === 0 && (

            <div className="mt-8 rounded-xl bg-white p-10 text-center shadow-sm">

              <div className="text-5xl">
                🩸
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-700">
                No Donors Found
              </h3>

              <p className="mt-2 text-slate-500">
                Try another blood group or location.
              </p>

            </div>

          )}

        </section>

      </div>
    </main>
  )
}

export default Donors
