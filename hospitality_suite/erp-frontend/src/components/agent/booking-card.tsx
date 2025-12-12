'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Star, Users, ArrowRight, CheckCircle } from 'lucide-react';
import { Venue } from '@/lib/api-client'; // Imported from API Client now
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface BookingCardProps {
  venue: Venue;
  proposedTime?: string;
}

export function BookingCard({ venue, proposedTime }: BookingCardProps) {
  const [status, setStatus] = useState<'idle' | 'booking' | 'confirmed'>('idle');

  const handleBook = async () => {
    setStatus('booking');
    // TODO: Call real booking API
    // await createBooking({ ... })
    
    // For now, we simulate the network delay of the booking action itself
    // but the data *displayed* is real from the API.
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('confirmed');
  };

  if (status === 'confirmed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-emerald-950/30 border border-emerald-500/50 rounded-xl p-6 backdrop-blur-md"
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Booking Confirmed!</h3>
            <p className="text-emerald-200/70 mt-1">You're all set for {venue.name}</p>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-lg w-full border border-emerald-500/20">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-emerald-200/60">Time</span>
              <span className="text-white font-medium">{proposedTime || venue.nextAvailable}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-emerald-200/60">Guests</span>
              <span className="text-white font-medium">4 People</span>
            </div>
          </div>
          <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-semibold">
            Add to Wallet
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md group"
    >
      <Card className="bg-black/40 border-white/10 backdrop-blur-xl overflow-hidden hover:border-purple-500/50 transition-all duration-500">
        <div className="relative h-32 bg-gradient-to-br from-purple-900/50 to-blue-900/50">
            {/* Real Image or Fallback Pattern */}
            {venue.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={venue.imageUrl} alt={venue.name} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            ) : (
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-30"></div>
            )}
            
            <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full">
                <div className="flex justify-between items-end">
                    <h3 className="text-xl font-bold text-white">{venue.name}</h3>
                    <Badge variant="secondary" className="bg-purple-500/20 text-purple-200 border-purple-500/30 backdrop-blur-sm">
                        {venue.type}
                    </Badge>
                </div>
            </div>
        </div>
        
        <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between text-sm text-white/70">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-medium text-white">{venue.rating}</span>
                    <span className="text-white/40">({venue.priceRange})</span>
                </div>
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>{venue.distance}</span>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-white/80 bg-white/5 p-2 rounded-lg border border-white/5">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span>Next: <span className="text-purple-200 font-medium">{venue.nextAvailable}</span></span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
                {venue.features.map((feat, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider text-white/40 bg-white/5 px-2 py-1 rounded border border-white/5">
                        {feat}
                    </span>
                ))}
            </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
            <Button 
                onClick={handleBook} 
                disabled={status === 'booking'}
                className="w-full bg-white/10 hover:bg-white/20 hover:text-purple-200 text-white border border-white/10 transition-all duration-300"
            >
                {status === 'booking' ? (
                    <span className="flex items-center gap-2">Processing...</span>
                ) : (
                    <span className="flex items-center gap-2">
                        Book Now <ArrowRight className="w-4 h-4" />
                    </span>
                )}
            </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
