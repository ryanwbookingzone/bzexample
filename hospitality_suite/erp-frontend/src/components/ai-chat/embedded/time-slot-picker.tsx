"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import { format, addDays, startOfToday, isSameDay } from 'date-fns'

interface TimeSlot {
  time: string
  available: number
  total: number
}

interface TimeSlotPickerProps {
  activityId: string
  activityName: string
  onTimeSelect: (date: Date, timeSlot: string) => void
}

export function TimeSlotPicker({ activityId, activityName, onTimeSelect }: TimeSlotPickerProps) {
  const today = startOfToday()
  const [selectedDate, setSelectedDate] = useState<Date>(today)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const availableDates = Array.from({ length: 7 }, (_, i) => addDays(today, i))

  const timeSlots: TimeSlot[] = [
    { time: '10:00 AM', available: 5, total: 6 },
    { time: '11:00 AM', available: 3, total: 6 },
    { time: '12:00 PM', available: 6, total: 6 },
    { time: '1:00 PM', available: 4, total: 6 },
    { time: '2:00 PM', available: 2, total: 6 },
    { time: '3:00 PM', available: 6, total: 6 },
    { time: '4:00 PM', available: 5, total: 6 },
    { time: '5:00 PM', available: 1, total: 6 },
    { time: '6:00 PM', available: 4, total: 6 },
    { time: '7:00 PM', available: 0, total: 6 },
    { time: '8:00 PM', available: 3, total: 6 },
  ]

  const handleConfirm = () => {
    if (selectedTime) {
      onTimeSelect(selectedDate, selectedTime)
    }
  }

  const getAvailabilityColor = (slot: TimeSlot) => {
    const percentage = (slot.available / slot.total) * 100
    if (percentage === 0) return 'bg-gray-100 text-gray-400 cursor-not-allowed'
    if (percentage < 30) return 'bg-red-50 text-red-700 border-red-300'
    if (percentage < 70) return 'bg-amber-50 text-amber-700 border-amber-300'
    return 'bg-green-50 text-green-700 border-green-300'
  }

  const getAvailabilityLabel = (slot: TimeSlot) => {
    if (slot.available === 0) return 'Full'
    if (slot.available === 1) return '1 spot left'
    return `${slot.available} spots left`
  }

  return (
    <div className="w-full my-4">
      <div className="p-6 bg-white rounded-lg border border-gray-200 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            Select Date & Time
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Choose when you'd like to enjoy {activityName}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Select Date</h4>
          <div className="grid grid-cols-7 gap-2">
            {availableDates.map((date, index) => {
              const isSelected = isSameDay(date, selectedDate)
              const isToday = isSameDay(date, today)

              return (
                <motion.button
                  key={date.toISOString()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setSelectedDate(date)
                    setSelectedTime(null)
                  }}
                  className={`relative p-3 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
                  }`}
                >
                  {isToday && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full" />
                  )}
                  <div className={`text-xs font-medium ${isSelected ? 'text-purple-600' : 'text-gray-600'}`}>
                    {format(date, 'EEE')}
                  </div>
                  <div className={`text-lg font-bold mt-1 ${isSelected ? 'text-purple-900' : 'text-gray-900'}`}>
                    {format(date, 'd')}
                  </div>
                  <div className={`text-xs ${isSelected ? 'text-purple-600' : 'text-gray-500'}`}>
                    {format(date, 'MMM')}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-900">Available Times</h4>
            <span className="text-xs text-gray-600">
              {format(selectedDate, 'MMMM d, yyyy')}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
            {timeSlots.map((slot, index) => {
              const isSelected = selectedTime === slot.time
              const isAvailable = slot.available > 0
              const colorClass = getAvailabilityColor(slot)

              return (
                <motion.button
                  key={slot.time}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => isAvailable && setSelectedTime(slot.time)}
                  disabled={!isAvailable}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-purple-600 bg-purple-600 text-white'
                      : colorClass
                  }`}
                >
                  <div className="flex items-center gap-2 justify-center mb-1">
                    <Clock className="w-3 h-3" />
                    <span className="font-semibold text-sm">{slot.time}</span>
                  </div>
                  <div className="text-xs opacity-90">
                    {getAvailabilityLabel(slot)}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        <button
          onClick={handleConfirm}
          disabled={!selectedTime}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-colors"
        >
          {selectedTime ? (
            <>Confirm {selectedTime} on {format(selectedDate, 'MMM d')}</>
          ) : (
            'Select a time slot'
          )}
        </button>
      </div>
    </div>
  )
}
