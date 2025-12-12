"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Minus, Plus } from 'lucide-react'

interface PartySizeSelectorProps {
  onSizeSelect: (size: number) => void
}

export function PartySizeSelector({ onSizeSelect }: PartySizeSelectorProps) {
  const [partySize, setPartySize] = useState(2)
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null)

  const presets = [
    { size: 1, label: 'Solo', icon: '🙋' },
    { size: 2, label: 'Couple', icon: '👫' },
    { size: 4, label: 'Small Group', icon: '👨‍👩‍👧‍👦' },
    { size: 6, label: 'Group', icon: '👥' },
    { size: 10, label: 'Large Group', icon: '🎉' },
    { size: 15, label: 'Party', icon: '🎊' },
  ]

  const handlePresetClick = (size: number) => {
    setPartySize(size)
    setSelectedPreset(size)
  }

  const handleIncrement = () => {
    setPartySize(prev => Math.min(50, prev + 1))
    setSelectedPreset(null)
  }

  const handleDecrement = () => {
    setPartySize(prev => Math.max(1, prev - 1))
    setSelectedPreset(null)
  }

  const handleConfirm = () => {
    onSizeSelect(partySize)
  }

  const getPriceEstimate = () => {
    const basePrice = 25
    const groupDiscount = partySize >= 10 ? 0.15 : partySize >= 6 ? 0.10 : 0
    const pricePerPerson = basePrice * (1 - groupDiscount)
    const total = pricePerPerson * partySize
    return { pricePerPerson, total, groupDiscount }
  }

  const estimate = getPriceEstimate()

  return (
    <div className="w-full my-4">
      <div className="p-6 bg-white rounded-lg border border-gray-200 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            How many guests?
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Select your party size
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {presets.map((preset, index) => (
            <motion.button
              key={preset.size}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handlePresetClick(preset.size)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedPreset === preset.size || (selectedPreset === null && partySize === preset.size)
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 bg-white'
              }`}
            >
              <div className="text-3xl mb-2">{preset.icon}</div>
              <div className="text-sm font-semibold text-gray-900">{preset.label}</div>
              <div className="text-xs text-gray-600 mt-1">{preset.size} {preset.size === 1 ? 'person' : 'people'}</div>
            </motion.button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg">
            <button
              onClick={handleDecrement}
              disabled={partySize <= 1}
              className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 hover:border-purple-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{partySize}</div>
              <div className="text-sm text-gray-600">
                {partySize === 1 ? 'person' : 'people'}
              </div>
            </div>

            <button
              onClick={handleIncrement}
              disabled={partySize >= 50}
              className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 hover:border-purple-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700">Price per person:</span>
              <span className="text-lg font-semibold text-purple-600">
                ${estimate.pricePerPerson.toFixed(2)}
              </span>
            </div>
            {estimate.groupDiscount > 0 && (
              <div className="text-xs text-green-600 mb-2">
                🎉 {(estimate.groupDiscount * 100).toFixed(0)}% group discount applied!
              </div>
            )}
            <div className="flex items-center justify-between pt-2 border-t border-purple-200">
              <span className="text-sm font-semibold text-gray-900">Estimated Total:</span>
              <span className="text-2xl font-bold text-purple-600">
                ${estimate.total.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 font-semibold transition-colors"
          >
            Continue with {partySize} {partySize === 1 ? 'Guest' : 'Guests'}
          </button>
        </div>
      </div>
    </div>
  )
}
