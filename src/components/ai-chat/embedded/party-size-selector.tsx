"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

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
    // Example pricing logic
    const basePrice = 25
    const groupDiscount = partySize >= 10 ? 0.15 : partySize >= 6 ? 0.10 : 0
    const pricePerPerson = basePrice * (1 - groupDiscount)
    const total = pricePerPerson * partySize
    return { pricePerPerson, total, discount: groupDiscount * 100 }
  }

  const estimate = getPriceEstimate()

  return (
    <div className="w-full my-4">
      <Card className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Party Size
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            How many people will be joining?
          </p>
        </div>

        {/* Quick Presets */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Quick Select
          </label>
          <div className="grid grid-cols-3 gap-3">
            {presets.map((preset, index) => (
              <motion.button
                key={preset.size}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handlePresetClick(preset.size)}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${selectedPreset === preset.size || partySize === preset.size
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300 bg-white'
                  }
                `}
              >
                <div className="text-3xl mb-2">{preset.icon}</div>
                <div className={`text-sm font-semibold ${
                  selectedPreset === preset.size || partySize === preset.size
                    ? 'text-purple-600'
                    : 'text-gray-900'
                }`}>
                  {preset.label}
                </div>
                <div className={`text-xs mt-1 ${
                  selectedPreset === preset.size || partySize === preset.size
                    ? 'text-purple-600'
                    : 'text-gray-500'
                }`}>
                  {preset.size} {preset.size === 1 ? 'person' : 'people'}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Custom Counter */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">
            Custom Size
          </label>
          <div className="flex items-center justify-center gap-6">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDecrement}
              disabled={partySize <= 1}
              className="h-12 w-12 rounded-full"
            >
              <Minus className="w-5 h-5" />
            </Button>

            <motion.div
              key={partySize}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="text-5xl font-bold text-purple-600">
                {partySize}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {partySize === 1 ? 'person' : 'people'}
              </div>
            </motion.div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleIncrement}
              disabled={partySize >= 50}
              className="h-12 w-12 rounded-full"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Price Estimate */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Price per person:</span>
            <span className="text-sm font-semibold text-gray-900">
              ${estimate.pricePerPerson.toFixed(2)}
            </span>
          </div>

          {estimate.discount > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-green-600">Group discount:</span>
              <span className="text-sm font-semibold text-green-600">
                -{estimate.discount}%
              </span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-purple-200">
            <span className="font-semibold text-gray-900">Estimated Total:</span>
            <span className="text-2xl font-bold text-purple-600">
              ${estimate.total.toFixed(2)}
            </span>
          </div>

          {partySize >= 10 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-center text-green-600 pt-2 border-t border-purple-200"
            >
              🎉 You're eligible for a group discount!
            </motion.div>
          )}
        </motion.div>

        {/* Tips */}
        <div className="space-y-2 text-xs text-gray-600 bg-blue-50 rounded-lg p-4">
          <div className="font-semibold text-gray-900 mb-2">💡 Tips:</div>
          <ul className="space-y-1 list-disc list-inside">
            <li>Groups of 6+ get 10% off</li>
            <li>Groups of 10+ get 15% off</li>
            <li>Parties of 20+ should call for special packages</li>
            <li>You can adjust the party size later if needed</li>
          </ul>
        </div>

        {/* Confirm Button */}
        <Button
          onClick={handleConfirm}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 text-lg font-semibold"
        >
          Continue with {partySize} {partySize === 1 ? 'Person' : 'People'}
        </Button>
      </Card>
    </div>
  )
}

