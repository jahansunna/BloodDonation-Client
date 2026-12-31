
import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Donors from '../pages/Donors'
import Requests from '../pages/Requests'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'

import DashboardLayout from '../layouts/DashboardLayout'

import Donor from '../pages/Dashboard/Donor'
import Volunteer from '../pages/Dashboard/Volunteer'
import Admin from '../pages/Dashboard/Admin'

function AppRoutes() {
  return (
    <Routes>

      {/* ==================== PUBLIC PAGES ==================== */}

      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />

      <Route path="/donors" element={<Donors />} />
      <Route path="/requests" element={<Requests />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route path="/profile" element={<Profile />} />


      {/* ==================== DASHBOARD ==================== */}

      <Route path="/dashboard" element={<DashboardLayout />}>

        <Route path="donor" element={<Donor />} />

        <Route path="volunteer" element={<Volunteer />} />

        <Route path="admin" element={<Admin />} />

      </Route>

    </Routes>
  )
}

export default AppRoutes
