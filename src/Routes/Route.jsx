import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Donors from '../pages/Donors'
import Requests from '../pages/Requests'
import Login from '../pages/Login'

function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />

      {/* Donors */}
      <Route path="/donors" element={<Donors />} />

      {/* Blood Requests */}
      <Route path="/requests" element={<Requests />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default AppRoutes