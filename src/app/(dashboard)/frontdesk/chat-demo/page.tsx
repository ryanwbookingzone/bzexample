"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { AdaptiveChatContainer } from '@/components/ai-chat/adaptive-chat-container'
import { MessageSquare } from 'lucide-react'

export default function ChatDemoPage() {
  const [isChatOpen, setIsChatOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Adaptive AI Chat Experience
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            First principles approach: conversational interface that seamlessly transforms into embedded application flows
          </p>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Concept Explanation */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                💡 Concept: Embedded UI Flow
              </h2>
              <div className="space-y-4 text-sm text-gray-600">
                <p>
                  Traditional chatbots are limited to text responses. This adaptive chat interface
                  takes a first-principles approach:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>Dynamic Expansion:</strong> Chat expands to use available white space
                    when entering booking flows
                  </li>
                  <li>
                    <strong>Embedded Components:</strong> Real UI components (carousels, date pickers,
                    forms) appear inline with the conversation
                  </li>
                  <li>
                    <strong>Natural Flow:</strong> Seamlessly transitions between conversation and
                    visual selection, just like the original BookingZone booking process
                  </li>
                  <li>
                    <strong>Context Preservation:</strong> Maintains conversation history while
                    showing rich interfaces
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 shadow-lg text-white">
              <h2 className="text-xl font-bold mb-4">
                🚀 Try These Commands
              </h2>
              <div className="space-y-3">
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-semibold mb-1">"I want to make a booking"</div>
                  <div className="text-sm text-white/80">
                    Chat expands and shows activity carousel → time picker → party size → add-ons
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-semibold mb-1">"What are your hours?"</div>
                  <div className="text-sm text-white/80">
                    Displays interactive hours schedule with today highlighted
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-semibold mb-1">"Check in"</div>
                  <div className="text-sm text-white/80">
                    Shows reservation search with live results
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Implementation Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                ⚙️ Technical Implementation
              </h2>
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Chat States:</h3>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li><code className="bg-gray-100 px-1 rounded">minimized</code> - Compact mode</li>
                    <li><code className="bg-gray-100 px-1 rounded">normal</code> - Standard chat (450px)</li>
                    <li><code className="bg-gray-100 px-1 rounded">expanded</code> - Larger for rich content (800px)</li>
                    <li><code className="bg-gray-100 px-1 rounded">fullscreen</code> - Fills available space for flows</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Message Types:</h3>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li><code className="bg-gray-100 px-1 rounded">text</code> - Standard chat messages</li>
                    <li><code className="bg-gray-100 px-1 rounded">component</code> - Embedded React components</li>
                    <li><code className="bg-gray-100 px-1 rounded">action-buttons</code> - Quick action buttons</li>
                    <li><code className="bg-gray-100 px-1 rounded">embedded-flow</code> - Multi-step flows</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Embedded Components:</h3>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li><code className="bg-purple-100 px-1 rounded text-purple-700">ActivityCarousel</code> - Interactive activity selection</li>
                    <li><code className="bg-purple-100 px-1 rounded text-purple-700">TimeSlotPicker</code> - Date & time selection with availability</li>
                    <li><code className="bg-purple-100 px-1 rounded text-purple-700">PartySizeSelector</code> - Group size with pricing</li>
                    <li><code className="bg-purple-100 px-1 rounded text-purple-700">HoursDisplay</code> - Operating hours schedule</li>
                    <li><code className="bg-purple-100 px-1 rounded text-purple-700">CheckInSearch</code> - Reservation search & check-in</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 shadow-lg text-white">
              <h2 className="text-xl font-bold mb-4">
                ✨ Benefits
              </h2>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-200">✓</span>
                  <span><strong>Better UX:</strong> Combines conversational ease with visual selection efficiency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-200">✓</span>
                  <span><strong>Space Efficiency:</strong> Uses available white space intelligently</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-200">✓</span>
                  <span><strong>Lower Friction:</strong> No page transitions, everything in-chat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-200">✓</span>
                  <span><strong>Contextual:</strong> AI understands intent and shows relevant components</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-200">✓</span>
                  <span><strong>Scalable:</strong> Easy to add new embedded components for any flow</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chat Toggle Button */}
      {!isChatOpen && (
        <Button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-2xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 z-40"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}

      {/* Adaptive Chat Container */}
      <AdaptiveChatContainer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  )
}

