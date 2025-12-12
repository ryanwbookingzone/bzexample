import React from 'react';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';

export function UserMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end mb-4">
      <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%] shadow-lg shadow-blue-900/20">
        {children}
      </div>
      <div className="w-8 h-8 rounded-full bg-blue-900/50 ml-2 flex items-center justify-center border border-blue-500/30">
        <User className="w-4 h-4 text-blue-200" />
      </div>
    </div>
  );
}

export function BotMessage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex justify-start mb-4", className)}>
      <div className="w-8 h-8 rounded-full bg-purple-900/50 mr-2 flex items-center justify-center border border-purple-500/30 shrink-0">
        <Bot className="w-4 h-4 text-purple-200" />
      </div>
      <div className="text-white/90 max-w-[85%] space-y-2">
        {children}
      </div>
    </div>
  );
}

export function Spinner() {
    return (
        <div className="flex space-x-1 items-center h-6">
            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></div>
        </div>
    )
}



