import { createContext, useContext, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext()

const API_URL = 'http://localhost:5000/api'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')

    return savedUser ? JSON.parse(savedUser) : null
  })

  const [loading, setLoading] = useState(false)

  // Register
  const register = async (userData) => {
    setLoading(true)

    try {
      const response = await axios.post(
        `${API_URL}/auth/register`,
        userData
      )

      return response.data
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 'Registration failed'
      )
    } finally {
      setLoading(false)
    }
  }

  // Login
  const login = async (email, password) => {
    setLoading(true)

    try {
      const response = await axios.post(
        `${API_URL}/auth/login`,
        {
          email,
          password,
        }
      )

      const { token, user } = response.data

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      setUser(user)

      return response.data
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 'Login failed'
      )
    } finally {
      setLoading(false)
    }
  }

  // Logout
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}