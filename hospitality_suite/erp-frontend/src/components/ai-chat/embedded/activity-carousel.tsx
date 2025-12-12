"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Users, Clock, DollarSign } from 'lucide-react'

interface Activity {
  id: string
  name: string
  description: string
  icon: string
  priceFrom: number
  duration: string
  capacity: string
  image: string
  popular?: boolean
}

const activities: Activity[] = [
  {
    id: 'bowling',
    name: 'Bowling',
    description: 'Classic bowling fun for all ages',
    icon: '🎳',
    priceFrom: 25,
    duration: '1-2 hours',
    capacity: '1-6 per lane',
    image: '/activities/bowling.jpg',
    popular: true
  },
  {
    id: 'laser-tag',
    name: 'Laser Tag',
    description: 'Action-packed laser tag arena',
    icon: '🔫',
    priceFrom: 20,
    duration: '30-60 min',
    capacity: '2-20 players',
    image: '/activities/laser-tag.jpg',
    popular: true
  },
  {
    id: 'arcade',
    name: 'Arcade',
    description: 'Hundreds of arcade games',
    icon: '🕹️',
    priceFrom: 15,
    duration: 'Unlimited',
    capacity: 'Any size',
    image: '/activities/arcade.jpg'
  },
  {
    id: 'birthday-party',
    name: 'Birthday Party',
    description: 'Complete party packages',
    icon: '🎂',
    priceFrom: 299,
    duration: '2-3 hours',
    capacity: '10-30 guests',
    image: '/activities/birthday.jpg',
    popular: true
  },
  {
    id: 'escape-room',
    name: 'Escape Room',
    description: 'Solve puzzles to escape',
    icon: '🔐',
    priceFrom: 30,
    duration: '60 min',
    capacity: '4-8 players',
    image: '/activities/escape-room.jpg'
  },
  {
    id: 'mini-golf',
    name: 'Mini Golf',
    description: '18-hole indoor course',
    icon: '⛳',
    priceFrom: 12,
    duration: '45-90 min',
    capacity: '1-4 per group',
    image: '/activities/mini-golf.jpg'
  }
]

interface ActivityCarouselProps {
  onActivitySelect: (activity: Activity) => void
}

export function ActivityCarousel({ onActivitySelect }: ActivityCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const itemsPerView = 3
  const maxIndex = Math.max(0, activities.length - itemsPerView)

  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1))
  }

  const visibleActivities = activities.slice(currentIndex, currentIndex + itemsPerView)

  return (
    <div className="w-full my-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Choose Your Activity</h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="h-8 w-8 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="h-8 w-8 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="grid grid-cols-3 gap-4">
        {visibleActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div
              className="relative overflow-hidden cursor-pointer transition-all hover:shadow-xl group bg-white rounded-lg border border-gray-200"
              onMouseEnter={() => setHoveredId(activity.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onActivitySelect(activity)}
            >
              {activity.popular && (
                <div className="absolute top-2 right-2 z-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                  Popular
                </div>
              )}

              {/* Image/Icon Background */}
              <div className="relative h-40 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center overflow-hidden">
                <motion.div
                  animate={{
                    scale: hoveredId === activity.id ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-6xl"
                >
                  {activity.icon}
                </motion.div>
                
                {/* Overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === activity.id ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent flex items-end justify-center pb-4"
                >
                  <button
                    className="px-4 py-2 bg-white text-purple-600 hover:bg-white/90 rounded-lg text-sm font-medium transition-colors"
                  >
                    Select Activity
                  </button>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {activity.name}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {activity.description}
                  </p>
                </div>

                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3 h-3" />
                    <span>From ${activity.priceFrom}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3 h-3" />
                    <span>{activity.capacity}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentIndex === index
                ? 'bg-purple-600 w-6'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

