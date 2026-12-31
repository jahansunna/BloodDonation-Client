
import { useLocation } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import AppRoutes from './Routes/Route'

function App() {
  const location = useLocation()

  // Login/Register/Forgot/Reset Password pages
  const hideAuthLayout =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/forgot-password' ||
    location.pathname.startsWith('/reset-password/')

  // Dashboard page
  const isDashboard =
    location.pathname.startsWith('/dashboard')

  // Logged-in user
  const token = localStorage.getItem('token')

  const user = token
    ? JSON.parse(localStorage.getItem('user') || 'null')
    : null

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    window.location.href = '/login'
  }

  return (
    <>
      {/* Navbar */}
      {!hideAuthLayout && !isDashboard && (
        <Navbar
          user={user}
          onLogout={handleLogout}
        />
      )}

      {/* Routes */}
      <AppRoutes />

      {/* Footer */}
      {!hideAuthLayout && !isDashboard && <Footer />}
    </>
  )
}

export default App
