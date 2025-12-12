"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Calendar, Users, Clock, CheckCircle } from 'lucide-react'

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
  }
]

interface CheckInSearchProps {
  onReservationFound: (reservation: Reservation) => void
}

export function CheckInSearch({ onReservationFound }: CheckInSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Reservation[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      const results = mockReservations.filter(
        (res) =>
          res.confirmationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          res.guestName.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setSearchResults(results)
      setIsSearching(false)
    }, 500)
  }

  const getStatusColor = (status: Reservation['status']) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-700'
      case 'checked-in':
        return 'bg-blue-100 text-blue-700'
      case 'upcoming':
        return 'bg-amber-100 text-amber-700'
    }
  }

  return (
    <div className="w-full my-4">
      <div className="p-6 bg-white rounded-lg border border-gray-200 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Search className="w-5 h-5 text-purple-600" />
            Check-In Guest
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Search by confirmation number or guest name
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="BZ-2025-001 or Guest Name"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
          <button
            onClick={handleSearch}
            disabled={isSearching || !searchQuery}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </div>

        {searchResults.length > 0 && (
          <div className="space-y-3">
            {searchResults.map((reservation) => (
              <motion.div
                key={reservation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="font-semibold text-gray-900">
                          {reservation.guestName}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                          {reservation.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{reservation.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{reservation.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="w-4 h-4" />
                          <span>{reservation.partySize} guests</span>
                        </div>
                        <div className="text-gray-600">
                          <span className="font-medium">{reservation.activity}</span>
                        </div>
                      </div>

                      <div className="text-xs text-gray-500">
                        Confirmation: {reservation.confirmationNumber}
                      </div>
                    </div>

                    <button
                      onClick={() => onReservationFound(reservation)}
                      className="ml-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Check In
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {searchQuery && searchResults.length === 0 && !isSearching && (
          <div className="text-center py-8">
            <p className="text-gray-500">No reservations found</p>
            <p className="text-sm text-gray-400 mt-1">
              Try searching with a different confirmation number or name
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
