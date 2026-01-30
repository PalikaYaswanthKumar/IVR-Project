import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

const Banner = () => {
  const navigate = useNavigate()
  const { token, doctors = [] } = useContext(AppContext)

  const handleCTAClick = () => {
    if (token) {
      navigate('/doctors')
    } else {
      navigate('/login')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="bg-primary rounded-2xl mx-4 md:mx-10 my-16 px-6 py-12 text-white">
      <div className="flex flex-col lg:flex-row items-center gap-10">

        {/* Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl font-bold mb-4">
            Healthcare Made Accessible
          </h1>

          <p className="text-lg mb-6 opacity-90">
            Book appointments with {doctors.length || 100}+ verified doctors
          </p>

          <button
            onClick={handleCTAClick}
            className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            {token ? 'Book Appointment' : 'Login to Book'}
          </button>

          {!token && (
            <p
              onClick={() => navigate('/auth/login')}
              className="mt-4 underline cursor-pointer"
            >
              Already have an account? Sign in
            </p>
          )}
        </div>

        {/* Image */}
        <div className="lg:w-1/2">
          <img
            src={assets.appointment_img}
            alt="Appointment"
            className="rounded-xl shadow-xl"
          />
        </div>

      </div>
    </section>
  )
}

export default Banner
