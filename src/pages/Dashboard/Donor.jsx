import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Donor() {
  const navigate = useNavigate()

  const [requests, setRequests] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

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

    fetchRequests()
  }, [])

  // Current user's requests
  const myRequests = requests.filter(
    (request) => request.requesterId === user?.id
  )

  // Requests where current user offered to donate
  const myDonations = requests.filter(
    (request) => request.donorId === user?.id
  )

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <h1 className="text-center text-3xl font-bold text-red-600 sm:text-4xl">
          Donor Dashboard
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Welcome, {user?.name || 'Donor'}
        </p>

        {/* Statistics */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">

          {/* My Donations */}
          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">
              {loading ? '...' : myDonations.length}
            </h2>

            <p className="mt-2 text-slate-600">
              My Donations
            </p>
          </div>

          {/* My Requests */}
          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-red-600">
              {loading ? '...' : myRequests.length}
            </h2>

            <p className="mt-2 text-slate-600">
              My Blood Requests
            </p>
          </div>

          {/* Status */}
          <div className="rounded-xl bg-white p-6 text-center shadow">
            <h2 className="text-3xl font-bold text-green-600">
              {user?.status === 'active'
                ? 'Available'
                : 'Blocked'}
            </h2>

            <p className="mt-2 text-slate-600">
              Donor Status
            </p>
          </div>

        </div>

        {/* My Requests */}
        <div className="mt-8 rounded-xl bg-white p-6 shadow">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <h2 className="text-xl font-bold text-slate-800">
              My Blood Requests
            </h2>

            <button
              onClick={() => navigate('/requests')}
              className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
            >
              + Create Request
            </button>

          </div>

          {loading ? (
            <p className="mt-6 text-center text-slate-500">
              Loading requests...
            </p>
          ) : myRequests.length === 0 ? (
            <p className="mt-6 text-center text-slate-500">
              You have not created any blood request yet.
            </p>
          ) : (
            <div className="mt-6 space-y-4">

              {myRequests.map((request) => (
                <div
                  key={request._id}
                  className="rounded-lg border border-slate-200 p-4"
                >

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {request.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600">
                        🩸 {request.bloodGroup}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        📍 {request.district}, {request.upazila}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        🏥 {request.hospital}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                        request.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : request.status === 'In-progress'
                            ? 'bg-blue-100 text-blue-700'
                            : request.status === 'done'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {request.status}
                    </span>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Actions */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          {/* Browse Requests */}
          <div className="rounded-xl bg-white p-6 shadow">

            <h2 className="text-xl font-bold text-slate-800">
              Find Blood Requests
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Browse blood requests and offer to donate.
            </p>

            <button
              onClick={() => navigate('/requests')}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
            >
              View Requests
            </button>

          </div>

          {/* My Profile */}
          <div className="rounded-xl bg-white p-6 shadow">

            <h2 className="text-xl font-bold text-slate-800">
              My Profile
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              View and update your personal information.
            </p>

            <button
              onClick={() => navigate('/profile')}
              className="mt-4 rounded-lg border border-red-600 px-5 py-2.5 font-semibold text-red-600 hover:bg-red-50"
            >
              View Profile
            </button>

          </div>

        </div>

      </div>
    </main>
  )
}

export default Donor