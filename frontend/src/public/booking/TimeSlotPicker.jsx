import React, { useState, useEffect } from 'react'

const TimeSlotPicker = ({ onTimeSelect }) => {
  const [timeSlots, setTimeSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState(null)

  useEffect(() => {
    // Generate time slots from 9 AM to 8 PM
    const slots = []
    for (let hour = 9; hour <= 20; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        slots.push({
          time,
          available: Math.random() > 0.3 // Random availability for demo
        })
      }
    }
    setTimeSlots(slots)
  }, [])

  const handleTimeSelect = (slot) => {
    if (slot.available) {
      setSelectedSlot(slot.time)
      onTimeSelect(slot.time)
    }
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-6">Select Time Slot</h3>
      <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
        {timeSlots.map((slot, index) => (
          <button
            key={index}
            onClick={() => handleTimeSelect(slot)}
            disabled={!slot.available}
            className={`p-3 rounded-lg text-center transition-all ${
              selectedSlot === slot.time
                ? 'bg-primary text-white'
                : slot.available
                ? 'bg-gray-100 hover:bg-gray-200'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TimeSlotPicker