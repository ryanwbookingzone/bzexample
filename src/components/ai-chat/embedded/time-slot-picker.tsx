"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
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

  // Generate next 7 days
  const availableDates = Array.from({ length: 7 }, (_, i) => addDays(today, i))

  // Generate time slots (example data)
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

  return (
    <div className="w-full my-4">
      <Card className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            Select Date & Time
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Choose when you'd like to enjoy {activityName}
          </p>
        </div>

        {/* Date Selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Select Date
          </label>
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
                  onClick={() => setSelectedDate(date)}
                  className={`
                    relative p-3 rounded-lg border-2 transition-all
                    ${isSelected
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
                    }
                  `}
                >
                  {isToday && (
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
                      Today
                    </div>
                  )}
                  <div className={`text-xs font-medium ${isSelected ? 'text-purple-600' : 'text-gray-500'}`}>
                    {format(date, 'EEE')}
                  </div>
                  <div className={`text-lg font-bold mt-1 ${isSelected ? 'text-purple-600' : 'text-gray-900'}`}>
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

        {/* Time Slot Selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Available Times for {format(selectedDate, 'EEEE, MMMM d')}
          </label>
          <div className="grid grid-cols-4 gap-3">
            {timeSlots.map((slot, index) => {
              const isSelected = selectedTime === slot.time
              const isAvailable = slot.available > 0
              const isFilling = slot.available <= 2 && slot.available > 0

              return (
                <motion.button
                  key={slot.time}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => isAvailable && setSelectedTime(slot.time)}
                  disabled={!isAvailable}
                  className={`
                    relative p-4 rounded-lg border-2 transition-all
                    ${isSelected
                      ? 'border-purple-600 bg-purple-50'
                      : isAvailable
                        ? 'border-gray-200 hover:border-purple-300 bg-white'
                        : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                    }
                  `}
                >
                  {isFilling && isAvailable && (
                    <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                      Filling!
                    </div>
                  )}
                  
                  <div className={`font-semibold ${
                    isSelected
                      ? 'text-purple-600'
                      : isAvailable
                        ? 'text-gray-900'
                        : 'text-gray-400'
                  }`}>
                    {slot.time}
                  </div>
                  
                  <div className={`text-xs mt-1 ${
                    isSelected
                      ? 'text-purple-600'
                      : isAvailable
                        ? 'text-gray-600'
                        : 'text-gray-400'
                  }`}>
                    {isAvailable
                      ? `${slot.available} spots left`
                      : 'Sold out'
                    }
                  </div>

                  {/* Availability indicator */}
                  <div className="flex gap-1 mt-2 justify-center">
                    {Array.from({ length: slot.total }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          i < slot.available
                            ? isSelected
                              ? 'bg-purple-600'
                              : 'bg-green-500'
                            : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-gray-600 pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Filling Fast</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            <span>Sold Out</span>
          </div>
        </div>

        {/* Confirm Button */}
        {selectedTime && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 text-lg font-semibold"
            >
              Continue with {format(selectedDate, 'MMM d')} at {selectedTime}
            </Button>
          </motion.div>
        )}
      </Card>
    </div>
  )
}

