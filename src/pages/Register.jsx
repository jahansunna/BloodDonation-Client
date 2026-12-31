
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import Button from '../components/common/Button'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [district, setDistrict] = useState('')
  const [upazila, setUpazila] = useState('')
  const [role, setRole] = useState('Donor')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')

    // Password match
    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post(
        'https://blooddonation-server-wi65.onrender.com/api/auth/register',
        {
          name,
          email,
          password,
          bloodGroup,
          district,
          upazila,
          role,
          avatar: '',
        }
      )

      console.log('Registration successful:', response.data)

      alert('Registration successful!')

      // Go to login page
      navigate('/login')
    } catch (error) {
      console.error('Registration error:', error)

      setError(
        error.response?.data?.message ||
          'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-12">

      <div className="mx-auto w-full max-w-md">

        {/* Header */}
        <div className="mb-6 text-center">

          <div className="text-5xl">
            🩸
          </div>

          <h1 className="mt-3 text-3xl font-bold text-red-600">
            BloodCare
          </h1>

          <p className="mt-2 text-slate-600">
            Create your account
          </p>

        </div>

        {/* Register Card */}
        <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8">

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Name */}
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />

            {/* Email */}
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            {/* Password */}
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
              minLength={6}
            />

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
              minLength={6}
            />

            {/* Account Type */}
            <Select
              label="Account Type"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              options={[
                { value: 'Donor', label: 'Donor' },
                { value: 'Recipient', label: 'Recipient' },
              ]}
              required
            />

            {/* Blood Group */}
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
              required
            />

            {/* District */}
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
              required
            />

            {/* Upazila */}
            <Input
              label="Upazila"
              type="text"
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              placeholder="Enter your upazila"
              required
            />

            {/* Register Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>

          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">

            <p className="text-sm text-slate-600">
              Already have an account?
            </p>

            <Link
              to="/login"
              className="mt-1 inline-block font-semibold text-red-600 hover:text-red-700"
            >
              Login here
            </Link>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Register
