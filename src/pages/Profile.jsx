import { useState } from 'react'

function Profile() {
  const [isEditing, setIsEditing] = useState(false)

  const [profile, setProfile] = useState({
    name: 'Your Name',
    email: 'your@email.com',
    bloodGroup: 'A+',
    district: 'Sylhet',
    upazila: 'Sylhet Sadar',
    address: 'Your Address',
    avatar: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setIsEditing(false)

    alert('Profile updated successfully!')

    console.log('Updated Profile:', profile)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="text-5xl">
            👤
          </div>

          <h1 className="mt-3 text-3xl font-bold text-red-600 sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-slate-600">
            View and manage your personal information
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          {/* Avatar */}
          <div className="mb-8 flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-100 text-4xl">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile"
                  className="h-24 w-24 rounded-full object-cover"
                />
              ) : (
                '👤'
              )}
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-800">
              {profile.name}
            </h2>

            <p className="text-sm text-slate-500">
              BloodCare Donor
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-medium text-slate-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-medium text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-slate-600"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Email cannot be changed.
                </p>
              </div>

              {/* Blood Group */}
              <div>
                <label
                  htmlFor="bloodGroup"
                  className="mb-2 block font-medium text-slate-700"
                >
                  Blood Group
                </label>

                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={profile.bloodGroup}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-100"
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
                <label
                  htmlFor="district"
                  className="mb-2 block font-medium text-slate-700"
                >
                  District
                </label>

                <select
                  id="district"
                  name="district"
                  value={profile.district}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-100"
                >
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
                <label
                  htmlFor="upazila"
                  className="mb-2 block font-medium text-slate-700"
                >
                  Upazila
                </label>

                <input
                  id="upazila"
                  name="upazila"
                  type="text"
                  value={profile.upazila}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your upazila"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-100"
                />
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block font-medium text-slate-700"
                >
                  Address
                </label>

                <input
                  id="address"
                  name="address"
                  type="text"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your address"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-100"
                />
              </div>

            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">

              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                  >
                    Save Changes
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  Edit Profile
                </button>
              )}

            </div>

          </form>

        </div>

      </div>
    </main>
  )
}

export default Profile