"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minimize2, Maximize2, Send, Mic } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Import embedded components
import { ActivityCarousel } from './embedded/activity-carousel'
import { TimeSlotPicker } from './embedded/time-slot-picker'
import { PartySizeSelector } from './embedded/party-size-selector'
import { HoursDisplay } from './embedded/hours-display'
import { CheckInSearch } from './embedded/check-in-search'

type ChatSize = 'minimized' | 'normal' | 'expanded' | 'fullscreen'
type MessageType = 'text' | 'component' | 'action-buttons' | 'embedded-flow'

interface ChatMessage {
  id: string
  type: MessageType
  content?: string
  component?: React.ComponentType<any>
  componentProps?: any
  timestamp: Date
  sender: 'user' | 'assistant'
}

interface AdaptiveChatContainerProps {
  isOpen: boolean
  onClose: () => void
}

export function AdaptiveChatContainer({ isOpen, onClose }: AdaptiveChatContainerProps) {
  const [chatSize, setChatSize] = useState<ChatSize>('normal')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'text',
      content: "Hi! I'm your AI assistant. I can help you with bookings, questions, or navigate the system. How can I help you today?",
      timestamp: new Date(),
      sender: 'assistant'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isInFlow, setIsInFlow] = useState(false)

  // Size configurations
  const sizeConfig = {
    minimized: 'w-[400px] h-[600px]',
    normal: 'w-[450px] h-[650px]',
    expanded: 'w-[800px] h-[700px]',
    fullscreen: 'w-[calc(100vw-280px)] h-[calc(100vh-100px)]' // Account for sidebar
  }

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'text',
      content,
      timestamp: new Date(),
      sender: 'user'
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')

    // Process user intent and respond with embedded components
    handleUserIntent(content)
  }

  const handleUserIntent = (userInput: string) => {
    const input = userInput.toLowerCase()

    // Detect booking intent
    if (input.includes('booking') || input.includes('book') || input.includes('reserve')) {
      enterBookingFlow()
    } 
    // Detect hours/schedule intent
    else if (input.includes('hours') || input.includes('open') || input.includes('schedule')) {
      showHoursComponent()
    }
    // Detect check-in intent
    else if (input.includes('check in') || input.includes('check-in') || input.includes('arrival')) {
      showCheckInComponent()
    }
    // Default text response
    else {
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'text',
          content: "I can help you with: making bookings, checking hours, finding reservations, or answering questions. What would you like to do?",
          timestamp: new Date(),
          sender: 'assistant'
        }
        setMessages(prev => [...prev, assistantMessage])
      }, 500)
    }
  }

  const enterBookingFlow = () => {
    // Expand chat to use available space
    setChatSize('fullscreen')
    setIsInFlow(true)

    // Add text introduction
    setTimeout(() => {
      const introMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'text',
        content: "🎉 Great! Let's make a booking. What activity are you interested in? We have bowling, laser tag, arcade, birthday parties, and more.",
        timestamp: new Date(),
        sender: 'assistant'
      }
      setMessages(prev => [...prev, introMessage])

      // Then inject the activity carousel component
      setTimeout(() => {
        const componentMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'component',
          component: ActivityCarousel,
          componentProps: {
            onActivitySelect: handleActivitySelected
          },
          timestamp: new Date(),
          sender: 'assistant'
        }
        setMessages(prev => [...prev, componentMessage])
      }, 300)
    }, 500)
  }

  const handleActivitySelected = (activity: any) => {
    // User selected an activity
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'text',
      content: `I'd like to book ${activity.name}`,
      timestamp: new Date(),
      sender: 'user'
    }
    setMessages(prev => [...prev, userMessage])

    // Show time selection
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'text',
        content: `Perfect choice! ${activity.name} is a lot of fun. When would you like to come?`,
        timestamp: new Date(),
        sender: 'assistant'
      }
      setMessages(prev => [...prev, assistantMessage])

      // Inject time picker
      setTimeout(() => {
        const componentMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'component',
          component: TimeSlotPicker,
          componentProps: {
            activityId: activity.id,
            activityName: activity.name,
            onTimeSelect: handleTimeSelected
          },
          timestamp: new Date(),
          sender: 'assistant'
        }
        setMessages(prev => [...prev, componentMessage])
      }, 300)
    }, 500)
  }

  const handleTimeSelected = (date: Date, timeSlot: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'text',
      content: `${date.toLocaleDateString()} at ${timeSlot}`,
      timestamp: new Date(),
      sender: 'user'
    }
    setMessages(prev => [...prev, userMessage])

    // Continue flow with party size, add-ons, etc.
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'text',
        content: "Excellent! How many people will be joining you?",
        timestamp: new Date(),
        sender: 'assistant'
      }
      setMessages(prev => [...prev, assistantMessage])

      // Inject party size selector
      setTimeout(() => {
        const componentMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'component',
          component: PartySizeSelector,
          componentProps: {
            onSizeSelect: handlePartySizeSelected
          },
          timestamp: new Date(),
          sender: 'assistant'
        }
        setMessages(prev => [...prev, componentMessage])
      }, 300)
    }, 500)
  }

  const handlePartySizeSelected = (size: number) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'text',
      content: `${size} ${size === 1 ? 'person' : 'people'}`,
      timestamp: new Date(),
      sender: 'user'
    }
    setMessages(prev => [...prev, userMessage])

    // Show add-ons, then payment
    // ... continue the flow
  }

  const showHoursComponent = () => {
    setChatSize('expanded')
    
    setTimeout(() => {
      const componentMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'component',
        component: HoursDisplay,
        timestamp: new Date(),
        sender: 'assistant'
      }
      setMessages(prev => [...prev, componentMessage])
    }, 500)
  }

  const showCheckInComponent = () => {
    setChatSize('expanded')
    
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'text',
        content: "Let's get you checked in! Search for your reservation below:",
        timestamp: new Date(),
        sender: 'assistant'
      }
      setMessages(prev => [...prev, assistantMessage])

      setTimeout(() => {
        const componentMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'component',
          component: CheckInSearch,
          timestamp: new Date(),
          sender: 'assistant'
        }
        setMessages(prev => [...prev, componentMessage])
      }, 300)
    }, 500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'fixed bottom-4 right-4 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden z-50',
            sizeConfig[chatSize]
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-600 to-blue-600">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">AI Assistant</h3>
                <p className="text-white/80 text-xs">Powered by Grok + Gemini</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {chatSize === 'fullscreen' && isInFlow && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setChatSize('normal')
                    setIsInFlow(false)
                  }}
                  className="text-white hover:bg-white/20"
                >
                  <Minimize2 className="w-4 h-4" />
                </Button>
              )}
              {chatSize !== 'fullscreen' && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setChatSize('fullscreen')}
                  className="text-white hover:bg-white/20"
                >
                  <Maximize2 className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  'flex',
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.type === 'text' ? (
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-2',
                      message.sender === 'user'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    )}
                  >
                    <p className="text-sm">{message.content}</p>
                    <span className="text-xs opacity-70 mt-1 block">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ) : message.type === 'component' && message.component ? (
                  <div className="w-full">
                    <message.component {...message.componentProps} />
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          {!isInFlow && (
            <div className="px-4 py-2 border-t bg-gray-50">
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUserIntent('I want to make a booking')}
                  className="text-xs"
                >
                  📅 Book Now
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUserIntent('check hours')}
                  className="text-xs"
                >
                  🕐 Check Hours
                </Button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Mic className="w-4 h-4" />
              </Button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage(inputValue)
                  }
                }}
                placeholder="Type your message or click icons..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                className="shrink-0 bg-gradient-to-r from-purple-600 to-blue-600"
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
