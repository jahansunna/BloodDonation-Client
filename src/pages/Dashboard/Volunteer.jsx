import { useEffect, useState } from 'react'
import axios from 'axios'

function Volunteer() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  // ==================== GET ALL REQUESTS ====================

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await axios.get(
        'http://localhost:5000/api/requests',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setRequests(response.data.requests || [])
    } catch (error) {
      console.error('Failed to fetch requests:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  // ==================== UPDATE STATUS ====================

  const handleStatusChange = async (id, status) => {
    try {
      const token = localStorage.getItem('token')

      await axios.patch(
        `http://localhost:5000/api/requests/${id}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      alert('Request status updated successfully!')

      fetchRequests()
    } catch (error) {
      console.error('Status update error:', error)

      alert(
        error.response?.data?.message ||
          'Failed to update request status'
      )
    }
  }

  // ==================== STATISTICS ====================

  const inProgressRequests = requests.filter(
    (request) => request.status === 'In-progress'
  )

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}

        <h1 className="text-center text-3xl font-bold text-red-600 sm:text-4xl">
          Volunteer Dashboard
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Manage blood requests and help coordinate donations
        </p>

        {/* Statistics */}

        <div className="mt-8 grid gap-5 md:grid-cols-3">

          {/* Blood Requests */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-red-600">
              {loading ? '...' : requests.length}
            </h2>

            <p className="mt-2 text-slate-600">
              Blood Requests
            </p>

          </div>

          {/* Donors Helped */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-red-600">
              {loading ? '...' : inProgressRequests.length}
            </h2>

            <p className="mt-2 text-slate-600">
              Donors Helped
            </p>

          </div>

          {/* Volunteer Status */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-green-600">
              Active
            </h2>

            <p className="mt-2 text-slate-600">
              Volunteer Status
            </p>

          </div>

        </div>

        {/* Request Management */}

        <div className="mt-8 rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-slate-800">
            Blood Request Management
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            View all blood requests and update their donation status.
          </p>

          {/* Loading */}

          {loading && (
            <p className="mt-6 text-center text-slate-500">
              Loading requests...
            </p>
          )}

          {/* No Requests */}

          {!loading && requests.length === 0 && (
            <p className="mt-6 text-center text-slate-500">
              No blood requests found.
            </p>
          )}

          {/* Requests */}

          {!loading && requests.length > 0 && (
            <div className="mt-6 space-y-4">

              {requests.map((request) => (

                <div
                  key={request._id}
                  className="rounded-lg border border-slate-200 p-5"
                >

                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* Request Information */}

                    <div>

                      <h3 className="text-lg font-bold text-slate-800">
                        {request.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600">
                        🩸 Blood Group: {request.bloodGroup}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        📍 {request.district}, {request.upazila}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        🏥 {request.hospital}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        📅 Required: {request.date}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        ⚠️ Urgency: {request.urgency}
                      </p>

                    </div>

                    {/* Status */}

                    <div className="flex flex-col gap-3">

                      <span
                        className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                          request.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : request.status === 'In-progress'
                              ? 'bg-blue-100 text-blue-700'
                              : request.status === 'done'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {request.status}
                      </span>

                      {/* Status Dropdown */}

                      <select
                        value={request.status}
                        onChange={(e) =>
                          handleStatusChange(
                            request._id,
                            e.target.value
                          )
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-red-500"
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="In-progress">
                          In-progress
                        </option>

                        <option value="done">
                          Done
                        </option>

                        <option value="canceled">
                          Canceled
                        </option>

                      </select>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

      </div>
    </main>
  )
}

export default Volunteer