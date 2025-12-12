'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Box, Maximize, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ImmersiveViewProps {
  venueName: string;
  type: 'video' | '3d';
  url?: string; 
}

export function ImmersiveView({ venueName, type, url }: ImmersiveViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && url) {
      videoRef.current.play().catch(e => console.log("Autoplay blocked", e));
    }
  }, [url]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md aspect-[16/9] relative rounded-xl overflow-hidden border border-white/20 shadow-2xl group"
    >
      {/* Simulated 3D Environment / Video Loop */}
      <div className="absolute inset-0 bg-black flex items-center justify-center">
        {url ? (
            <video 
                ref={videoRef}
                src={url}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                loop
                muted
                playsInline
            />
        ) : (
            <div className="text-center p-4">
                <Box className="w-12 h-12 text-purple-500 mx-auto mb-2 opacity-50" />
                <p className="text-sm text-white/50">Preview unavailable for this venue</p>
            </div>
        )}
        
        {/* "Splatting" effect overlay simulation */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
        
        {/* Scanning Grid Overlay (Sci-fi feel) */}
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20 pointer-events-none"></div>
      </div>

      {/* UI Overlay */}
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <Badge variant="outline" className="bg-black/50 backdrop-blur-md border-purple-500/50 text-purple-200">
            <Box className="w-3 h-3 mr-1" /> Immersive Twin
        </Badge>
        {url && (
            <Badge variant="outline" className="bg-black/50 backdrop-blur-md border-white/20 text-white/80">
                LIVE
            </Badge>
        )}
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-white font-bold text-lg drop-shadow-lg">{venueName}</h3>
        <div className="flex justify-between items-end">
            <p className="text-xs text-white/70 max-w-[70%]">
                Experience the vibe before you arrive. 
                {type === '3d' ? ' Gaussian Splat Reconstruction.' : ' Real-time Ambience.'}
            </p>
            {url && (
                <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110">
                    <Maximize className="w-4 h-4 text-white" />
                </button>
            )}
        </div>
      </div>
    </motion.div>
  );
}
