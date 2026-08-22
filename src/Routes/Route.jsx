import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Donors from '../pages/Donors'
import Requests from '../pages/Requests'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'

import Donor from '../pages/Dashboard/Donor'
import Volunteer from '../pages/Dashboard/Volunteer'
import Admin from '../pages/Dashboard/Admin'

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />

      <Route path="/donors" element={<Donors />} />
      <Route path="/requests" element={<Requests />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />

      {/* Dashboards */}
      <Route path="/dashboard/donor" element={<Donor />} />
      <Route path="/dashboard/volunteer" element={<Volunteer />} />
      <Route path="/dashboard/admin" element={<Admin />} />

    </Routes>
  )
}

export default AppRoutes