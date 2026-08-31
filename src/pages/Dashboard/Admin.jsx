import { useEffect, useState } from 'react'

function Admin() {
  const [users, setUsers] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  // ==================== FETCH USERS ====================

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        'https://blooddonation-server-wi65.onrender.com/api/admin/users',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setUsers(data.users || [])
      } else {
        console.error(data.message)
      }
    } catch (error) {
      console.error('Users fetch error:', error)
    }
  }

  // ==================== FETCH REQUESTS ====================

  const fetchRequests = async () => {
    try {
      const response = await fetch(
        'https://blooddonation-server-wi65.onrender.com/api/requests'
      )

      const data = await response.json()

      if (response.ok) {
        setRequests(data.requests || [])
      }
    } catch (error) {
      console.error('Requests fetch error:', error)
    }
  }

  // ==================== LOAD DATA ====================

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)

      await Promise.all([
        fetchUsers(),
        fetchRequests(),
      ])

      setLoading(false)
    }

    loadData()
  }, [])

  // ==================== CHANGE ROLE ====================

  const changeRole = async (id, role) => {
    try {
      const response = await fetch(
        `https://blooddonation-server-wi65.onrender.com/api/admin/users/${id}/role`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            role,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(data.message)
        fetchUsers()
      } else {
        alert(data.message)
      }
    } catch (error) {
      console.error('Role change error:', error)
    }
  }

  // ==================== BLOCK USER ====================

  const blockUser = async (id) => {
    try {
      const response = await fetch(
        `https://blooddonation-server-wi65.onrender.com/api/admin/users/${id}/block`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(data.message)
        fetchUsers()
      } else {
        alert(data.message)
      }
    } catch (error) {
      console.error('Block user error:', error)
    }
  }

  // ==================== UNBLOCK USER ====================

  const unblockUser = async (id) => {
    try {
      const response = await fetch(
        `https://blooddonation-server-wi65.onrender.com/api/admin/users/${id}/unblock`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(data.message)
        fetchUsers()
      } else {
        alert(data.message)
      }
    } catch (error) {
      console.error('Unblock user error:', error)
    }
  }

  // ==================== STATISTICS ====================

  const totalUsers = users.length

  const totalDonors = users.filter(
    (user) => user.role === 'Donor'
  ).length

  const totalRequests = requests.length

  // ==================== LOADING ====================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-red-600">
          Loading Admin Dashboard...
        </p>
      </main>
    )
  }

  // ==================== UI ====================

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <h1 className="text-center text-3xl font-bold text-red-600 sm:text-4xl">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Manage users, donors and blood requests
        </p>


        {/* ==================== STATISTICS ==================== */}

        <div className="mt-8 grid gap-5 md:grid-cols-3">

          {/* Total Users */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-red-600">
              {totalUsers}
            </h2>

            <p className="mt-2 text-slate-600">
              Total Users
            </p>

          </div>


          {/* Donors */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-red-600">
              {totalDonors}
            </h2>

            <p className="mt-2 text-slate-600">
              Blood Donors
            </p>

          </div>


          {/* Requests */}

          <div className="rounded-xl bg-white p-6 text-center shadow">

            <h2 className="text-3xl font-bold text-red-600">
              {totalRequests}
            </h2>

            <p className="mt-2 text-slate-600">
              Blood Requests
            </p>

          </div>

        </div>


        {/* ==================== USER MANAGEMENT ==================== */}

        <div className="mt-8 rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-slate-800">
            User Management
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Manage users, block or unblock accounts, and change user roles.
          </p>


          {/* User Table */}

          <div className="mt-6 overflow-x-auto">

            <table className="w-full min-w-[800px] border-collapse">

              <thead>

                <tr className="border-b bg-slate-50 text-left">

                  <th className="p-3">
                    Name
                  </th>

                  <th className="p-3">
                    Email
                  </th>

                  <th className="p-3">
                    Blood Group
                  </th>

                  <th className="p-3">
                    Role
                  </th>

                  <th className="p-3">
                    Status
                  </th>

                  <th className="p-3">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {users.map((user) => (

                  <tr
                    key={user._id}
                    className="border-b hover:bg-slate-50"
                  >

                    {/* Name */}

                    <td className="p-3 font-medium">
                      {user.name}
                    </td>


                    {/* Email */}

                    <td className="p-3 text-sm text-slate-600">
                      {user.email}
                    </td>


                    {/* Blood Group */}

                    <td className="p-3 font-semibold text-red-600">
                      {user.bloodGroup}
                    </td>


                    {/* Role */}

                    <td className="p-3">

                      <select
                        value={user.role}
                        onChange={(e) =>
                          changeRole(
                            user._id,
                            e.target.value
                          )
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2"
                      >

                        <option value="Donor">
                          Donor
                        </option>

                        <option value="Volunteer">
                          Volunteer
                        </option>

                        <option value="Admin">
                          Admin
                        </option>

                      </select>

                    </td>


                    {/* Status */}

                    <td className="p-3">

                      {user.status === 'blocked' ? (

                        <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
                          Blocked
                        </span>

                      ) : (

                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-600">
                          Active
                        </span>

                      )}

                    </td>


                    {/* Action */}

                    <td className="p-3">

                      {user.status === 'blocked' ? (

                        <button
                          onClick={() =>
                            unblockUser(user._id)
                          }
                          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                        >
                          Unblock
                        </button>

                      ) : (

                        <button
                          onClick={() =>
                            blockUser(user._id)
                          }
                          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                        >
                          Block
                        </button>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Admin