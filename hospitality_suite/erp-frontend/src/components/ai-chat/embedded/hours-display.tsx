"use client"

import { motion } from 'framer-motion'
import { Clock, MapPin, Phone, Mail, Calendar } from 'lucide-react'

interface DayHours {
  day: string
  hours: string
  isToday: boolean
  isOpen: boolean
}

export function HoursDisplay() {
  const today = new Date().getDay() // 0 = Sunday, 6 = Saturday

  const schedule: DayHours[] = [
    { day: 'Sunday', hours: '10:00 AM - 10:00 PM', isToday: today === 0, isOpen: true },
    { day: 'Monday', hours: '12:00 PM - 9:00 PM', isToday: today === 1, isOpen: true },
    { day: 'Tuesday', hours: '12:00 PM - 9:00 PM', isToday: today === 2, isOpen: true },
    { day: 'Wednesday', hours: '12:00 PM - 9:00 PM', isToday: today === 3, isOpen: true },
    { day: 'Thursday', hours: '12:00 PM - 10:00 PM', isToday: today === 4, isOpen: true },
    { day: 'Friday', hours: '12:00 PM - 12:00 AM', isToday: today === 5, isOpen: true },
    { day: 'Saturday', hours: '10:00 AM - 12:00 AM', isToday: today === 6, isOpen: true },
  ]

  const specialHours = [
    { date: 'Dec 24 (Christmas Eve)', hours: '10:00 AM - 6:00 PM' },
    { date: 'Dec 25 (Christmas)', hours: 'CLOSED' },
    { date: 'Dec 31 (New Year\'s Eve)', hours: '10:00 AM - 2:00 AM' },
    { date: 'Jan 1 (New Year\'s Day)', hours: '2:00 PM - 10:00 PM' },
  ]

  const currentHour = new Date().getHours()
  const todaySchedule = schedule.find(s => s.isToday)
  const isCurrentlyOpen = todaySchedule && currentHour >= 12 && currentHour < 22

  return (
    <div className="w-full my-4">
      <div className="p-6 bg-white rounded-lg border border-gray-200 space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              Hours of Operation
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Visit us during these hours
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isCurrentlyOpen
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {isCurrentlyOpen ? '🟢 OPEN NOW' : '🔴 CLOSED'}
          </span>
        </div>

        <div className="space-y-2">
          {schedule.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center justify-between py-3 px-4 rounded-lg transition-colors ${
                day.isToday
                  ? 'bg-purple-50 border-2 border-purple-200'
                  : 'bg-gray-50'
              }`}
            >
              <span className={`font-medium ${
                day.isToday ? 'text-purple-900' : 'text-gray-700'
              }`}>
                {day.day}
                {day.isToday && (
                  <span className="ml-2 text-xs font-semibold text-purple-600">
                    TODAY
                  </span>
                )}
              </span>
              <span className={`${
                day.isToday ? 'text-purple-700 font-semibold' : 'text-gray-600'
              }`}>
                {day.hours}
              </span>
            </motion.div>
          ))}
        </div>

        {specialHours.length > 0 && (
          <div className="pt-4 border-t">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-amber-600" />
              <h4 className="font-semibold text-gray-900 text-sm">Special Hours</h4>
            </div>
            <div className="space-y-2">
              {specialHours.map((special, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 px-4 bg-amber-50 rounded-lg text-sm"
                >
                  <span className="text-amber-900 font-medium">{special.date}</span>
                  <span className="text-amber-700">{special.hours}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t space-y-3">
          <h4 className="font-semibold text-gray-900 text-sm">Contact Information</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span>123 Entertainment Blvd, Fun City, FC 12345</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="w-4 h-4 text-purple-600" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-4 h-4 text-purple-600" />
              <span>info@bookingzone.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
