'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ThumbsUp, Check, Clock, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface VoteOption {
  id: string;
  name: string;
  time: string;
  votes: number;
  voters: string[]; // initials
}

interface GroupVotingCardProps {
  title: string;
  options: VoteOption[];
  friends: string[];
}

export function GroupVotingCard({ title, options: initialOptions, friends }: GroupVotingCardProps) {
  const [options, setOptions] = useState(initialOptions);
  const [hasVoted, setHasVoted] = useState(false);
  const [status, setStatus] = useState<'active' | 'completed'>('active');

  const handleVote = (optionId: string) => {
    if (hasVoted) return;
    
    setOptions(prev => prev.map(opt => {
      if (opt.id === optionId) {
        return {
          ...opt,
          votes: opt.votes + 1,
          voters: [...opt.voters, 'ME']
        };
      }
      return opt;
    }));
    setHasVoted(true);
    
    // Simulate friends voting after a delay
    setTimeout(() => {
        simulateFriendVotes();
    }, 2000);
  };

  const simulateFriendVotes = () => {
    // Randomly assign votes from friends
    let remainingFriends = [...friends];
    
    const interval = setInterval(() => {
        if (remainingFriends.length === 0) {
            clearInterval(interval);
            setStatus('completed');
            return;
        }
        
        const friend = remainingFriends.pop()!;
        const randomOptionIndex = Math.floor(Math.random() * options.length);
        
        setOptions(prev => prev.map((opt, idx) => {
            if (idx === randomOptionIndex) {
                return { ...opt, votes: opt.votes + 1, voters: [...opt.voters, friend.substring(0, 2).toUpperCase()] };
            }
            return opt;
        }));
        
    }, 1500);
  };

  const winner = status === 'completed' 
    ? options.reduce((prev, current) => (prev.votes > current.votes) ? prev : current)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="bg-black/60 border-purple-500/30 backdrop-blur-xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-4 border-b border-white/10">
            <div className="flex justify-between items-start">
                <div>
                    <Badge variant="secondary" className="mb-2 bg-purple-500/20 text-purple-200 hover:bg-purple-500/30">
                        <Users className="w-3 h-3 mr-1" /> Social Swarm
                    </Badge>
                    <CardTitle className="text-white text-lg">{title}</CardTitle>
                    <div className="text-xs text-white/50 mt-1">
                        Coordinating with {friends.join(', ')}
                    </div>
                </div>
                {status === 'active' && (
                    <div className="animate-pulse flex items-center gap-1 text-xs text-purple-300">
                        <Clock className="w-3 h-3" /> Voting Live
                    </div>
                )}
                {status === 'completed' && (
                    <div className="flex items-center gap-1 text-xs text-emerald-400 font-bold">
                        <Check className="w-3 h-3" /> Decided
                    </div>
                )}
            </div>
        </CardHeader>

        <CardContent className="p-4 space-y-3">
            {options.map((option) => (
                <div 
                    key={option.id}
                    onClick={() => status === 'active' && !hasVoted && handleVote(option.id)}
                    className={`
                        relative p-3 rounded-lg border transition-all duration-300
                        ${status === 'active' && !hasVoted ? 'cursor-pointer hover:border-purple-500/50 hover:bg-white/5' : ''}
                        ${winner?.id === option.id ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-black/20 border-white/5'}
                    `}
                >
                    {/* Progress Bar Background */}
                    <div 
                        className={`absolute left-0 top-0 bottom-0 rounded-lg transition-all duration-500 ${winner?.id === option.id ? 'bg-emerald-500/10' : 'bg-purple-500/10'}`}
                        style={{ width: `${(option.votes / (friends.length + 1)) * 100}%` }}
                    ></div>

                    <div className="relative flex justify-between items-center">
                        <div>
                            <div className="font-medium text-white">{option.name}</div>
                            <div className="text-xs text-white/50">{option.time}</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {option.voters.map((voter, i) => (
                                    <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-[8px] font-bold text-white ring-2 ring-black">
                                        {voter}
                                    </div>
                                ))}
                            </div>
                            <div className="font-bold text-white">{option.votes}</div>
                        </div>
                    </div>
                    
                    {winner?.id === option.id && (
                        <div className="absolute -right-1 -top-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                            <Check className="w-2 h-2 text-black" />
                        </div>
                    )}
                </div>
            ))}
        </CardContent>

        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <div className="text-xs text-white/30">
                {status === 'active' ? 'Waiting for everyone...' : 'Booking automatically...'}
            </div>
            {status === 'completed' && (
                <Button size="sm" className="bg-emerald-500 text-black hover:bg-emerald-600">
                    View Booking
                </Button>
            )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}

