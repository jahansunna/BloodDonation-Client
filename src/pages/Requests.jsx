
import { useEffect, useState } from 'react'
import axios from 'axios'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

function Requests() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [bloodGroupFilter, setBloodGroupFilter] = useState('All')

  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    district: '',
    upazila: '',
    hospital: '',
    date: '',
    urgency: 'Normal',
  })

  // ==================== GET ALL REQUESTS ====================

  const fetchRequests = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'https://blooddonation-server-wi65.onrender.com/api/requests'
      )

      setRequests(response.data.requests || [])
    } catch (error) {
      console.error('Fetch requests error:', error)

      setError(
        error.response?.data?.message ||
          'Failed to load blood requests.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  // ==================== HANDLE INPUT ====================

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // ==================== CREATE / UPDATE ====================

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first.')
        return
      }

      if (editingId) {
        // UPDATE
        await axios.put(
          `https://blooddonation-server-wi65.onrender.com/api/requests/${editingId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        alert('Blood request updated successfully!')
      } else {
        // CREATE
        await axios.post(
          'https://blooddonation-server-wi65.onrender.com/api/requests',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        alert('Blood request created successfully!')
      }

      // Reset form
      setFormData({
        name: '',
        bloodGroup: '',
        district: '',
        upazila: '',
        hospital: '',
        date: '',
        urgency: 'Normal',
      })

      setEditingId(null)
      setShowForm(false)

      // Get updated data from MongoDB
      fetchRequests()
    } catch (error) {
      console.error('Request error:', error)

      alert(
        error.response?.data?.message ||
          'Something went wrong.'
      )
    }
  }

  // ==================== EDIT ====================

  const handleEdit = (request) => {
    setFormData({
      name: request.name,
      bloodGroup: request.bloodGroup,
      district: request.district,
      upazila: request.upazila,
      hospital: request.hospital,
      date: request.date,
      urgency: request.urgency,
    })

    setEditingId(request._id)
    setShowForm(true)
  }

  // ==================== DELETE ====================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this request?'
    )

    if (!confirmDelete) return

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first.')
        return
      }

      await axios.delete(
        `https://blooddonation-server-wi65.onrender.com/api/requests/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      alert('Request deleted successfully!')

      fetchRequests()
    } catch (error) {
      console.error('Delete request error:', error)

      alert(
        error.response?.data?.message ||
          'Failed to delete request.'
      )
    }
  }

  // ==================== DOWNLOAD REQUEST PDF ====================

  const downloadRequestPDF = () => {
    if (requests.length === 0) {
      alert('No blood requests available to download.')
      return
    }

    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text('Blood Request Records', 14, 20)

    doc.setFontSize(10)
    doc.text(`Total Requests: ${requests.length}`, 14, 28)

    autoTable(doc, {
      startY: 35,

      head: [[
        'Name',
        'Blood Group',
        'District',
        'Upazila',
        'Hospital',
        'Date',
        'Urgency',
        'Status',
      ]],

      body: requests.map((request) => [
        request.name || 'N/A',
        request.bloodGroup || 'N/A',
        request.district || 'N/A',
        request.upazila || 'N/A',
        request.hospital || 'N/A',
        request.date || 'N/A',
        request.urgency || 'N/A',
        request.status || 'N/A',
      ]),

      styles: {
        fontSize: 7,
        cellPadding: 2,
      },

      headStyles: {
        fillColor: [225, 29, 72],
      },
    })

    doc.save('Blood_Request_Records.pdf')
  }

  // ==================== DONATE ====================

  const handleDonate = (request) => {
    alert(
      `Thank you! You have offered to donate blood for ${request.name}.`
    )
  }

  // ==================== SEARCH & FILTER ====================

  const filteredRequests = requests.filter((request) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      request.name?.toLowerCase().includes(searchText) ||
      request.district?.toLowerCase().includes(searchText) ||
      request.upazila?.toLowerCase().includes(searchText)

    const matchesBloodGroup =
      bloodGroupFilter === 'All' ||
      request.bloodGroup === bloodGroupFilter

    return matchesSearch && matchesBloodGroup
  })

  // ==================== RETURN ====================

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-12">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="text-center">

          <span className="inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            ❤️ Help Someone
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-800 sm:text-4xl">
            Blood Requests
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            View blood requests from people who urgently need blood.
            You can help by becoming a donor.
          </p>

        </div>

        {/* Create Request & Download PDF Buttons */}
        <div className="mt-10 flex flex-wrap justify-end gap-3">

          <button
            onClick={downloadRequestPDF}
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Download PDF
          </button>

          <button
            onClick={() => {
              setShowForm(true)
              setEditingId(null)

              setFormData({
                name: '',
                bloodGroup: '',
                district: '',
                upazila: '',
                hospital: '',
                date: '',
                urgency: 'Normal',
              })
            }}
            className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            + Create Blood Request
          </button>

        </div>

        {/* Create / Edit Form */}
        {showForm && (
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg sm:p-8">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-800">
                {editingId
                  ? 'Edit Blood Request'
                  : 'Create Blood Request'}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                }}
                className="text-2xl text-slate-500 hover:text-red-600"
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="grid gap-5 md:grid-cols-2"
            >

              {/* Patient Name */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Patient Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                />
              </div>

              {/* Blood Group */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Blood Group
                </label>

                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              {/* District */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  District
                </label>

                <select
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                >
                  <option value="">Select District</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chattogram">Chattogram</option>
                  <option value="Moulvibazar">Moulvibazar</option>
                  <option value="Habiganj">Habiganj</option>
                  <option value="Sunamganj">Sunamganj</option>
                </select>
              </div>

              {/* Upazila */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Upazila
                </label>

                <input
                  name="upazila"
                  value={formData.upazila}
                  onChange={handleChange}
                  placeholder="Enter upazila"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                />
              </div>

              {/* Hospital */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Hospital
                </label>

                <input
                  name="hospital"
                  value={formData.hospital}
                  onChange={handleChange}
                  placeholder="Enter hospital name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                />
              </div>

              {/* Date */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Required Date
                </label>

                <input
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                />
              </div>

              {/* Urgency */}
              <div>
                <label className="mb-2 block font-medium text-slate-700">
                  Urgency
                </label>

                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
                >
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex items-end gap-3">

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                  }}
                  className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                >
                  {editingId
                    ? 'Update Request'
                    : 'Create Request'}
                </button>

              </div>

            </form>

          </div>
        )}

        {/* Search & Filter */}
        <div className="mt-8 grid gap-4 rounded-xl bg-white p-5 shadow md:grid-cols-2">

          <input
            type="text"
            placeholder="Search by name, district or upazila..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
          />

          <select
            value={bloodGroupFilter}
            onChange={(e) =>
              setBloodGroupFilter(e.target.value)
            }
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
          >
            <option value="All">All Blood Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-8 rounded-xl bg-white p-10 text-center shadow">
            <p className="text-slate-600">
              Loading blood requests...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-8 rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Request Cards */}
        {!loading && !error && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (

                <div
                  key={request._id}
                  className="rounded-xl bg-white p-6 shadow-md"
                >

                  <div className="flex items-center justify-between">

                    <h2 className="text-xl font-bold text-slate-800">
                      {request.name}
                    </h2>

                    <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">
                      {request.bloodGroup}
                    </span>

                  </div>

                  <div className="mt-5 space-y-3 text-slate-600">

                    <p>
                      📍 {request.district}, {request.upazila}
                    </p>

                    <p>
                      🏥 {request.hospital}
                    </p>

                    <p>
                      📅 Needed: {request.date}
                    </p>

                  </div>

                  {/* Urgency */}
                  <span
                    className={`mt-5 inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      request.urgency === 'Urgent'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {request.urgency}
                  </span>

                  {/* Status */}
                  <span
                    className={`ml-2 inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      request.status === 'Pending'
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {request.status}
                  </span>

                  {/* Donate */}
                  {request.status === 'Pending' && (
                    <button
                      onClick={() => handleDonate(request)}
                      className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700"
                    >
                      I Can Donate
                    </button>
                  )}

                  {/* Edit / Delete */}
                  <div className="mt-3 grid grid-cols-2 gap-3">

                    <button
                      onClick={() => handleEdit(request)}
                      className="rounded-lg border border-blue-500 py-2 font-semibold text-blue-600 hover:bg-blue-50"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(request._id)
                      }
                      className="rounded-lg border border-red-500 py-2 font-semibold text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))
            ) : (
              <div className="col-span-full rounded-xl bg-white p-10 text-center shadow">

                <div className="text-5xl">
                  🩸
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-700">
                  No Blood Requests Found
                </h2>

                <p className="mt-2 text-slate-500">
                  Try another search or create a new request.
                </p>

              </div>
            )}

          </div>
        )}

      </div>

    </main>
  )
}

export default Requests
