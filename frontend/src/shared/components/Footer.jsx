import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className="md:mx-10">

      {/* Top Section */}
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-32 text-sm">

        {/* Logo & Description */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="Clinic Logo" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Our clinic platform helps patients book doctor appointments easily
            and securely. We connect you with trusted healthcare professionals
            for a better medical experience.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <Link to="/" className="hover:text-primary">Home</Link>
            <Link to="/about" className="hover:text-primary">About Us</Link>
            <Link to="/doctors" className="hover:text-primary">Doctors</Link>
            <Link to="/contact" className="hover:text-primary">Privacy Policy</Link>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>📞 +91 98765 43210</li>
            <li>✉️ support@clinicapp.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div>
        <hr />
        <p className="py-5 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} Clinic App. All rights reserved.
        </p>
      </div>

    </div>
  )
}

export default Footer
