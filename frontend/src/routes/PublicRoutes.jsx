import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from '../public/layout/PublicLayout'
import LandingPage from '../public/pages/LandingPage'
import About from '../public/pages/About'
import Contact from '../public/pages/Contact'
import Doctors from '../public/pages/Doctors'
import BookingPage from '../public/booking/BookingPage'

const PublicRoutes = () => {
  return (
    <PublicLayout>
      <Routes>
        {/* Landing Page */}
        <Route path="/home" element={<LandingPage />} />
        
        {/* Other public pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/booking" element={<BookingPage />} />
        
        {/* IMPORTANT: Catch-all for unmatched paths goes to home */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </PublicLayout>
  )
}

export default PublicRoutes