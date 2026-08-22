import { useState } from 'react'

function Requests() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [bloodGroupFilter, setBloodGroupFilter] = useState('All')

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: 'Rahim Ahmed',
      bloodGroup: 'O+',
      district: 'Sylhet',
      upazila: 'Sylhet Sadar',
      hospital: 'Sylhet MAG Osmani Medical College Hospital',
      date: 'Today',
      urgency: 'Urgent',
      status: 'Pending',
    },
    {
      id: 2,
      name: 'Jannatul Ferdous',
      bloodGroup: 'A+',
      district: 'Sylhet',
      upazila: 'Amberkhana',
      hospital: 'Al Haramain Hospital',
      date: 'Tomorrow',
      urgency: 'Normal',
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Tanvir Hasan',
      bloodGroup: 'B+',
      district: 'Sylhet',
      upazila: 'Zindabazar',
      hospital: 'Ibn Sina Hospital',
      date: '20 Aug',
      urgency: 'Urgent',
      status: 'Pending',
    },
  ])

  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    district: '',
    upazila: '',
    hospital: '',
    date: '',
    urgency: 'Normal',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editingId) {
      setRequests((prev) =>
        prev.map((request) =>
          request.id === editingId
            ? {
                ...request,
                ...formData,
              }
            : request
        )
      )

      alert('Blood request updated successfully!')
    } else {
      const newRequest = {
        id: Date.now(),
        ...formData,
        status: 'Pending',
      }

      setRequests((prev) => [newRequest, ...prev])

      alert('Blood request created successfully!')
    }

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
  }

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

    setEditingId(request.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this request?'
    )

    if (!confirmDelete) return

    setRequests((prev) =>
      prev.filter((request) => request.id !== id)
    )

    alert('Request deleted successfully!')
  }

  const handleDonate = (request) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === request.id
          ? {
              ...item,
              status: 'In-progress',
            }
          : item
      )
    )

    alert(
      `Thank you! You have offered to donate blood for ${request.name}.`
    )
  }

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.name.toLowerCase().includes(search.toLowerCase()) ||
      request.district.toLowerCase().includes(search.toLowerCase()) ||
      request.upazila.toLowerCase().includes(search.toLowerCase())

    const matchesBloodGroup =
      bloodGroupFilter === 'All' ||
      request.bloodGroup === bloodGroupFilter

    return matchesSearch && matchesBloodGroup
  })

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

        {/* Create Request Button */}
        <div className="mt-10 flex justify-end">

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
                  {editingId ? 'Update Request' : 'Create Request'}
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
            onChange={(e) => setBloodGroupFilter(e.target.value)}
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

        {/* Request Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (

              <div
                key={request.id}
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
                    onClick={() => handleDelete(request.id)}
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
                Try another search or blood group.
              </p>

            </div>
          )}

        </div>

      </div>

    </main>
  )
}

export default Requests