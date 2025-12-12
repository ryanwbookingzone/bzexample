"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Calendar, Users, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface Reservation {
  id: string
  confirmationNumber: string
  guestName: string
  activity: string
  date: string
  time: string
  partySize: number
  status: 'upcoming' | 'ready' | 'checked-in'
}

// Mock data
const mockReservations: Reservation[] = [
  {
    id: '1',
    confirmationNumber: 'BZ-2025-001',
    guestName: 'John Smith',
    activity: 'Bowling',
    date: 'Today',
    time: '2:00 PM',
    partySize: 4,
    status: 'ready'
  },
  {
    id: '2',
    confirmationNumber: 'BZ-2025-002',
    guestName: 'Sarah Johnson',
    activity: 'Laser Tag',
    date: 'Today',
    time: '3:30 PM',
    partySize: 6,
    status: 'upcoming'
  },
  {
    id: '3',
    confirmationNumber: 'BZ-2025-003',
    guestName: 'Mike Williams',
    activity: 'Birthday Party',
    date: 'Today',
    time: '1:00 PM',
    partySize: 15,
    status: 'checked-in'
  },
]

export function CheckInSearch() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Reservation[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = () => {
    if (!searchTerm.trim()) return

    setIsSearching(true)
    setHasSearched(false)

    // Simulate API search
    setTimeout(() => {
      const results = mockReservations.filter(
        (res) =>
          res.confirmationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          res.guestName.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setSearchResults(results)
      setIsSearching(false)
      setHasSearched(true)
    }, 800)
  }

  const handleCheckIn = (reservation: Reservation) => {
    // Handle check-in logic
    alert(`Checking in ${reservation.guestName} for ${reservation.activity}`)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return (
          <Badge className="bg-green-500 hover:bg-green-600 text-white">
            Ready to Check-In
          </Badge>
        )
      case 'upcoming':
        return (
          <Badge className="bg-blue-500 hover:bg-blue-600 text-white">
            Upcoming
          </Badge>
        )
      case 'checked-in':
        return (
          <Badge className="bg-gray-500 hover:bg-gray-600 text-white">
            Already Checked In
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="w-full my-4">
      <Card className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Search className="w-5 h-5 text-purple-600" />
            Find Your Reservation
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Search by confirmation number or guest name
          </p>
        </div>

        {/* Search Input */}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Confirmation # or Guest Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSearch()
              }
            }}
            className="flex-1"
          />
          <Button
            onClick={handleSearch}
            disabled={isSearching || !searchTerm.trim()}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            {isSearching ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Search className="w-4 h-4" />
              </motion.div>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Search
              </>
            )}
          </Button>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {searchResults.length > 0 ? (
              <>
                <div className="text-sm text-gray-600">
                  Found {searchResults.length} reservation{searchResults.length !== 1 ? 's' : ''}
                </div>
                {searchResults.map((reservation, index) => (
                  <motion.div
                    key={reservation.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-4 hover:shadow-lg transition-shadow border-2 border-gray-200 hover:border-purple-300">
                      <div className="space-y-4">
                        {/* Header Row */}
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-gray-900 text-lg">
                              {reservation.guestName}
                            </div>
                            <div className="text-sm text-gray-500 mt-1">
                              {reservation.confirmationNumber}
                            </div>
                          </div>
                          {getStatusBadge(reservation.status)}
                        </div>

                        {/* Reservation Details */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                              🎳
                            </div>
                            <div>
                              <div className="text-gray-500 text-xs">Activity</div>
                              <div className="font-medium text-gray-900">
                                {reservation.activity}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <Users className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-gray-500 text-xs">Party Size</div>
                              <div className="font-medium text-gray-900">
                                {reservation.partySize} {reservation.partySize === 1 ? 'person' : 'people'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                              <Calendar className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <div className="text-gray-500 text-xs">Date</div>
                              <div className="font-medium text-gray-900">
                                {reservation.date}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                              <Clock className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                              <div className="text-gray-500 text-xs">Time</div>
                              <div className="font-medium text-gray-900">
                                {reservation.time}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        {reservation.status === 'ready' && (
                          <Button
                            onClick={() => handleCheckIn(reservation)}
                            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Check In Now
                          </Button>
                        )}

                        {reservation.status === 'upcoming' && (
                          <div className="text-sm text-center text-gray-600 py-2 bg-blue-50 rounded-lg">
                            ⏰ Check-in opens 15 minutes before your scheduled time
                          </div>
                        )}

                        {reservation.status === 'checked-in' && (
                          <div className="text-sm text-center text-gray-600 py-2 bg-gray-50 rounded-lg flex items-center justify-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            Already checked in - Enjoy your visit!
                          </div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <div className="text-6xl mb-4">🔍</div>
                <div className="text-gray-900 font-semibold">No reservations found</div>
                <div className="text-sm text-gray-600 mt-2">
                  Please check your confirmation number or guest name and try again
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Help Text */}
        {!hasSearched && (
          <div className="bg-blue-50 rounded-lg p-4 text-xs text-gray-600 space-y-1">
            <div className="font-semibold text-gray-900 mb-2">💡 Tips:</div>
            <ul className="space-y-1 list-disc list-inside">
              <li>Confirmation numbers start with "BZ-"</li>
              <li>Check-in opens 15 minutes before your scheduled time</li>
              <li>Have your confirmation email ready</li>
              <li>Contact the front desk if you can't find your reservation</li>
            </ul>
          </div>
        )}
      </Card>
    </div>
  )
}

