import React, { useState, useEffect } from 'react'

const DatePicker = ({ onDateSelect }) => {
  const [dates, setDates] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    // Generate next 14 days
    const today = new Date()
    const nextDates = []
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      nextDates.push(date)
    }
    
    setDates(nextDates)
  }, [])

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    onDateSelect(date.toISOString().split('T')[0])
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-6">Select Date</h3>
      <div className="grid grid-cols-7 gap-2">
        {dates.map((date, index) => {
          const isToday = index === 0
          const isSelected = selectedDate && 
            selectedDate.toDateString() === date.toDateString()
          
          return (
            <button
              key={index}
              onClick={() => handleDateSelect(date)}
              className={`p-3 rounded-lg text-center transition-all ${
                isSelected
                  ? 'bg-primary text-white'
                  : isToday
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <div className="text-sm font-medium">
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-lg font-bold mt-1">
                {date.getDate()}
              </div>
              <div className="text-xs">
                {date.toLocaleDateString('en-US', { month: 'short' })}
              </div>
              {isToday && (
                <div className="text-xs mt-1 text-blue-600">Today</div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DatePicker