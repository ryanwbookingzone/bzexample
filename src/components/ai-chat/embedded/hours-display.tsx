"use client"

import { motion } from 'framer-motion'
import { Clock, MapPin, Phone, Mail, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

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

  // Check if currently open
  const currentHour = new Date().getHours()
  const todaySchedule = schedule.find(s => s.isToday)
  const isCurrentlyOpen = todaySchedule && currentHour >= 12 && currentHour < 22 // Simplified logic

  return (
    <div className="w-full my-4">
      <Card className="p-6 space-y-6">
        {/* Header with Status */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              Hours of Operation
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              BookingZone Stadium Resort
            </p>
          </div>
          <Badge
            variant={isCurrentlyOpen ? "default" : "secondary"}
            className={`${
              isCurrentlyOpen
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-gray-500'
            } text-white`}
          >
            {isCurrentlyOpen ? '🟢 Open Now' : '🔴 Closed'}
          </Badge>
        </div>

        {/* Regular Hours */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Regular Schedule
          </label>
          <div className="space-y-2">
            {schedule.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`
                  flex items-center justify-between p-3 rounded-lg
                  ${day.isToday
                    ? 'bg-purple-50 border-2 border-purple-600'
                    : 'bg-gray-50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  {day.isToday && (
                    <Badge variant="secondary" className="bg-purple-600 text-white">
                      Today
                    </Badge>
                  )}
                  <span className={`font-medium ${
                    day.isToday ? 'text-purple-600' : 'text-gray-900'
                  }`}>
                    {day.day}
                  </span>
                </div>
                <span className={`${
                  day.isToday ? 'text-purple-600 font-semibold' : 'text-gray-600'
                }`}>
                  {day.hours}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Special Hours */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Upcoming Special Hours
          </label>
          <div className="space-y-2">
            {specialHours.map((special, index) => (
              <motion.div
                key={special.date}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 + 0.4 }}
                className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-200"
              >
                <span className="text-sm font-medium text-gray-900">
                  {special.date}
                </span>
                <span className={`text-sm font-semibold ${
                  special.hours === 'CLOSED' ? 'text-red-600' : 'text-amber-600'
                }`}>
                  {special.hours}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="pt-4 border-t space-y-3">
          <div className="flex items-start gap-3 text-sm">
            <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
            <div>
              <div className="font-medium text-gray-900">Location</div>
              <div className="text-gray-600">
                123 Stadium Drive, Sports City, SC 12345
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 text-sm">
            <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
            <div>
              <div className="font-medium text-gray-900">Phone</div>
              <div className="text-gray-600">
                (555) 123-4567
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 text-sm">
            <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
            <div>
              <div className="font-medium text-gray-900">Email</div>
              <div className="text-gray-600">
                info@bookingzone.com
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 rounded-lg p-4 text-xs text-gray-600 space-y-1">
          <div className="font-semibold text-gray-900 mb-2">💡 Good to Know:</div>
          <ul className="space-y-1 list-disc list-inside">
            <li>Last entry is 1 hour before closing</li>
            <li>Extended hours on holidays (check special hours above)</li>
            <li>Private events may affect regular hours</li>
            <li>Call ahead for large groups (10+ people)</li>
          </ul>
        </div>
      </Card>
    </div>
  )
}

