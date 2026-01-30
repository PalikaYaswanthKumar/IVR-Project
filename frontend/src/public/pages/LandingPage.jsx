import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import SpecialityMenu from '../../shared/components/SpecialityMenu'
import TopDoctors from '../../shared/components/TopDoctors'
import Banner from '../../shared/components/Banner'
import { assets } from '../../assets/assets'
import axios from 'axios'

const LandingPage = () => {
  const { backendUrl, userData } = useContext(AppContext)
  const navigate = useNavigate()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch services from backend
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/services`)
        if (data.success) {
          setServices(data.services || [])
        }
      } catch (error) {
        console.error('Failed to fetch services:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchServices()
  }, [backendUrl])

  const handleBookAppointment = () => {
    navigate('/booking')
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Quality Healthcare{' '}
                <span className="text-primary">Made Simple</span>
              </h1>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Book appointments with top specialists using our AI-powered chatbot
                or traditional form. Your health journey starts here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleBookAppointment}
                  className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition shadow-lg hover:shadow-xl"
                >
                  Book Appointment Now
                </button>
                <button
                  onClick={() => navigate('/doctors')}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-white transition"
                >
                  Browse Doctors
                </button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-8">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-gray-600">Happy Patients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-gray-600">Expert Doctors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <img
                src={assets.header_img || assets.appointment_img}
                alt="Doctor Consultation"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Speciality Menu */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Browse by <span className="text-primary">Speciality</span>
          </h2>
          <SpecialityMenu />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our <span className="text-primary">Medical Services</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services for all your needs
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading services...</p>
            </div>
          ) : services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.slice(0, 8).map((service) => (
                <div
                  key={service._id || service.id}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-lg">
                      {service.icon ? (
                        <img src={service.icon} alt={service.name} className="w-8 h-8" />
                      ) : (
                        <span className="text-2xl">🏥</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg text-gray-800">{service.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{service.description || 'Professional medical service'}</p>
                  <button
                    onClick={() => navigate('/booking', { state: { serviceId: service._id } })}
                    className="text-primary font-medium text-sm hover:underline"
                  >
                    Book Now →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">No services available at the moment.</p>
            </div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/doctors')}
              className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* Top Doctors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our <span className="text-primary">Expert Doctors</span>
          </h2>
          <TopDoctors />
        </div>
      </section>

      {/* Banner Component */}
      <Banner />

      {/* Clinic Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-center mb-8">
              Clinic <span className="text-primary">Information</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span>📍</span> Location
                </h3>
                <p className="text-gray-600">
                  123 Healthcare Avenue<br />
                  Medical District<br />
                  City, State 12345
                </p>
                <button
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                  className="mt-4 text-primary font-medium hover:underline"
                >
                  Get Directions →
                </button>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span>🕒</span> Operating Hours
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="font-medium">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-medium">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Take Control of Your Health?
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            {userData ? (
              <>
                <button
                  onClick={() => navigate('/patient/appointments')}
                  className="bg-white text-primary px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => navigate('/booking')}
                  className="bg-transparent border-2 border-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
                >
                  Book New Appointment
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleBookAppointment}
                  className="bg-white text-primary px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
                >
                  Book Appointment Now
                </button>
                <button
                  onClick={() => navigate('/auth/login')}
                  className="bg-transparent border-2 border-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
                >
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default LandingPage