import React from 'react'
import { assets } from '../../assets/assets'

const About = () => {
  return (
    <section className="px-4 max-w-7xl mx-auto">

      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About Our <span className="text-primary">Clinic</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A trusted healthcare provider dedicated to making quality medical care 
          accessible and convenient for everyone.
        </p>
      </div>

      {/* Clinic Description (From Notes: Clinic info section) */}
      <div className="my-12 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <img
            src={assets.about_image || assets.header_img}
            alt="Our Clinic"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Our Commitment to Your Health
          </h2>
          
          <div className="space-y-4 text-gray-600">
            <p>
              We are a modern healthcare facility that combines expert medical 
              care with cutting-edge technology. Our clinic is designed to 
              provide a seamless patient experience from booking to consultation.
            </p>
            
            <p>
              With our AI-powered booking system, you can schedule appointments 
              naturally through conversation or traditional forms, making 
              healthcare access easier than ever before.
            </p>

            {/* Location & Hours (From Notes: Clinic info section) */}
            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-3">Clinic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700">Location</h4>
                  <p className="text-gray-600">123 Medical Center Drive<br />Health City, HC 12345</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700">Hours</h4>
                  <p className="text-gray-600">
                    Mon-Fri: 8:00 AM - 8:00 PM<br />
                    Sat: 9:00 AM - 5:00 PM<br />
                    Sun: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Preview (From Notes: Services list fetched from backend) */}
      <div className="my-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "General Consultation", icon: assets.General_physician, desc: "Routine check-ups and primary care" },
            { name: "Dermatology", icon: assets.Dermatologist, desc: "Skin care and treatments" },
            { name: "Pediatrics", icon: assets.Pediatricians, desc: "Child healthcare" },
            { name: "Gynecology", icon: assets.Gynecologist, desc: "Women's health services" },
            { name: "Gastroenterology", icon: assets.Gastroenterologist, desc: "Digestive system care" },
            { name: "Neurology", icon: assets.Neurologist, desc: "Brain and nervous system" },
            { name: "Cardiology", icon: "💓", desc: "Heart health and treatments" },
            { name: "Orthopedics", icon: "🦴", desc: "Bone and joint care" }
          ].slice(0, 8).map((service, index) => (
            <div 
              key={index}
              className="border rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-lg group-hover:bg-primary/20 transition">
                  {typeof service.icon === 'string' ? (
                    <span className="text-2xl">{service.icon}</span>
                  ) : (
                    <img src={service.icon} alt={service.name} className="w-8 h-8" />
                  )}
                </div>
                <h3 className="font-semibold text-gray-800">{service.name}</h3>
              </div>
              <p className="text-gray-600 text-sm">{service.desc}</p>
              <button className="mt-4 text-primary font-medium text-sm hover:underline">
                Book Appointment →
              </button>
            </div>
          ))}
        </div>

        {/* Book Appointment Button (From Notes: Hero section button) */}
        <div className="text-center mt-12">
          <button 
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
            onClick={() => window.location.href = '/booking'}
          >
            Book Your Appointment Today
          </button>
          <p className="text-gray-500 text-sm mt-2">
            Fast, easy, and secure appointment booking
          </p>
        </div>
      </div>

      {/* Why Choose Us - Enhanced */}
      <div className="my-16 bg-gray-50 rounded-2xl p-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Why <span className="text-primary">Choose Our Clinic</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">AI-Powered Booking</h3>
            <p className="text-gray-600">
              Book appointments naturally through chat or use our step-by-step form
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Fast & Easy Access</h3>
            <p className="text-gray-600">
              Quick appointment scheduling with real-time availability
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-purple-100 rounded-full">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Secure & Private</h3>
            <p className="text-gray-600">
              Your health data is protected with enterprise-grade security
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-yellow-100 rounded-full">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Expert Doctors</h3>
            <p className="text-gray-600">
              Board-certified specialists across all medical fields
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-red-100 rounded-full">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Patient Portal</h3>
            <p className="text-gray-600">
              Manage appointments, view history, and access records online
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-indigo-100 rounded-full">
              <span className="text-2xl">🔔</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Smart Reminders</h3>
            <p className="text-gray-600">
              Automated SMS/email reminders to never miss an appointment
            </p>
          </div>
        </div>
      </div>

      {/* Technology Section (From Notes: Tech stack) */}
      <div className="my-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Powered by Modern Technology
        </h2>
        <div className="flex flex-wrap justify-center gap-8 mt-8">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 mb-2 bg-blue-50 rounded-lg flex items-center justify-center">
              <span className="font-bold text-blue-600">⚛️</span>
            </div>
            <span className="text-sm font-medium">React</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 mb-2 bg-blue-50 rounded-lg flex items-center justify-center">
              <span className="font-bold text-blue-600">TS</span>
            </div>
            <span className="text-sm font-medium">TypeScript</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 mb-2 bg-green-50 rounded-lg flex items-center justify-center">
              <span className="font-bold text-green-600">🎨</span>
            </div>
            <span className="text-sm font-medium">Tailwind CSS</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 mb-2 bg-purple-50 rounded-lg flex items-center justify-center">
              <span className="font-bold text-purple-600">🤖</span>
            </div>
            <span className="text-sm font-medium">AI Integration</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 mb-2 bg-red-50 rounded-lg flex items-center justify-center">
              <span className="font-bold text-red-600">🔐</span>
            </div>
            <span className="text-sm font-medium">JWT Security</span>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="my-16 bg-primary rounded-2xl p-10 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Experience Better Healthcare?
        </h2>
        <p className="mb-8 max-w-2xl mx-auto opacity-90">
          Join thousands of patients who trust us with their healthcare needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            onClick={() => window.location.href = '/booking'}
          >
            Book Your First Appointment
          </button>
          <button 
            className="bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
            onClick={() => window.location.href = '/doctors'}
          >
            Meet Our Doctors
          </button>
        </div>
      </div>

    </section>
  )
}

export default About