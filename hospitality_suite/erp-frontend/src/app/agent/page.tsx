'use client';

import { useState, useRef, useEffect } from 'react';
import { useUIState, useActions } from 'ai/rsc';
import { AI } from './actions';
import { UserMessage, BotMessage } from '@/components/agent/message';
import { Send, Sparkles, Bell, Mic, MicOff, Activity, Video, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useToken,
  useLocalParticipant,
  ControlBar,
  useConnectionState,
  ConnectionState,
} from '@livekit/components-react';
import '@livekit/components-styles';

export default function AgentPage() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useUIState<typeof AI>();
  const actions = useActions<typeof AI>();
  const submitUserMessage = (actions as any).submitUserMessage;
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Voice Mode State (LiveKit)
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [roomName, setRoomName] = useState('agent-room-1');
  const [token, setToken] = useState('');
  const [liveKitUrl, setLiveKitUrl] = useState('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch LiveKit Token when Voice Mode starts
  useEffect(() => {
    if (isVoiceMode && !token) {
        (async () => {
            try {
                const resp = await fetch(`/api/livekit?room=${roomName}&username=user-web`);
                const data = await resp.json();
                if (data.error) {
                    toast.error(data.error);
                    setIsVoiceMode(false);
                    return;
                }
                setToken(data.token);
                setLiveKitUrl(data.serverUrl);
            } catch (e) {
                console.error(e);
                toast.error('Failed to connect to Voice Server');
                setIsVoiceMode(false);
            }
        })();
    }
  }, [isVoiceMode, roomName, token]);

  // Proactive Notification Simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 0) {
        const notificationMsg = (
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                    <Bell className="w-3 h-3" /> Proactive Alert
                </div>
                <div>
                    I noticed you usually go out on Fridays! <br/>
                    <strong>Neon Lanes</strong> has a rare VIP opening at 8:00 PM tonight.
                </div>
                <Button 
                    size="sm" 
                    variant="secondary" 
                    className="mt-2 w-fit bg-white/10 hover:bg-white/20 text-white border border-white/10"
                    onClick={() => {
                        handleQuickAction("Book Neon Lanes for 8 PM");
                    }}
                >
                    Book it now
                </Button>
            </div>
        );

        setMessages((current) => [
            ...current,
            {
                id: Date.now(),
                role: 'assistant',
                display: <BotMessage>{notificationMsg}</BotMessage>
            }
        ]);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [messages.length]);

  const toggleVoiceMode = () => {
      if (!isVoiceMode) {
          setIsVoiceMode(true);
          // Token fetch triggered by effect
      } else {
          setIsVoiceMode(false);
          setToken(''); // Reset token to disconnect
      }
  };

  const handleQuickAction = async (text: string) => {
      setInputValue(text);
      await handleSubmit(null, text);
  };

  const handleSubmit = async (e: React.FormEvent | null, overrideText?: string) => {
    if (e) e.preventDefault();
    const text = overrideText || inputValue;
    if (!text.trim()) return;

    // Add user message to UI
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now(),
        role: 'user',
        display: <UserMessage>{text}</UserMessage>,
      },
    ]);

    setInputValue('');

    // Submit to AI action
    const response = await submitUserMessage(text);
    
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: response.id,
        role: 'assistant',
        display: response.display,
      },
    ]);
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      {/* Header */}
      <header className="p-4 border-b border-white/10 backdrop-blur-md z-10 bg-black/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
                <h1 className="font-bold text-lg tracking-tight">BookingZone <span className="text-purple-400 font-light">AI Agent</span></h1>
                <p className="text-xs text-white/50 uppercase tracking-widest">Generative Booking Interface</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <Button
                variant="ghost"
                size="sm"
                className={`
                    text-xs font-mono uppercase tracking-wider border border-white/10 transition-all
                    ${isVoiceMode ? 'bg-red-500/20 text-red-200 border-red-500/50 animate-pulse' : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10'}
                `}
                onClick={toggleVoiceMode}
            >
                {isVoiceMode ? (
                    <><Activity className="w-3 h-3 mr-2" /> Live Connection</>
                ) : (
                    <><MicOff className="w-3 h-3 mr-2" /> Voice Mode Off</>
                )}
            </Button>
            <div className="text-xs text-white/30 font-mono hidden sm:block">
                v2030.4.0
            </div>
        </div>
      </header>

      {/* Voice Mode Overlay (LiveKit) */}
      {isVoiceMode && token && liveKitUrl && (
          <div className="absolute inset-0 z-20 bg-black/90 backdrop-blur-xl flex flex-col animate-in fade-in duration-500">
              <div className="absolute top-4 right-4 z-30">
                  <Button variant="ghost" size="icon" onClick={toggleVoiceMode} className="text-white/50 hover:text-white">
                      <X className="w-6 h-6" />
                  </Button>
              </div>
              
              <LiveKitRoom
                video={false}
                audio={true}
                token={token}
                serverUrl={liveKitUrl}
                connect={true}
                onDisconnected={() => setIsVoiceMode(false)}
                className="flex flex-col h-full justify-center items-center"
              >
                {/* Visualizer */}
                <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
                    <div className="absolute inset-0 bg-purple-500/20 rounded-full animate-ping duration-[3000ms]"></div>
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping duration-[2000ms] delay-700"></div>
                    <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
                    
                    <div className="relative z-10 w-40 h-40 bg-gradient-to-br from-black to-gray-900 rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(124,58,237,0.3)] border border-white/10">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white mb-1">AI Agent</div>
                            <div className="text-xs text-purple-400 font-mono">CONNECTED</div>
                        </div>
                    </div>
                </div>

                <div className="text-center space-y-4 max-w-md px-4">
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                        Listening to you...
                    </h2>
                    <p className="text-white/50 text-lg">
                        "I'm here. What can I book for you?"
                    </p>
                </div>

                <div className="mt-16 w-full max-w-sm">
                    <ControlBar variation="minimal" controls={{ microphone: true, camera: false, screenShare: false, chat: false }} />
                </div>
                
                <RoomAudioRenderer />
              </LiveKitRoom>
          </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <div className="max-w-2xl mx-auto space-y-6 py-8">
            {messages.length === 0 && (
                <div className="text-center space-y-6 mt-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                    <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-4">
                        <Sparkles className="w-8 h-8 text-purple-400" />
                    </div>
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
                        Where do you want to go tonight?
                    </h2>
                    <p className="text-white/50 max-w-md mx-auto">
                        I can coordinate with your friends, show 3D previews, and book instantly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-8">
                        {[
                            'Find a bowling alley', 
                            'Plan a night with Mike & Sarah', 
                            'Show me a 3D preview of Neon Lanes', 
                            'Any VR arcades nearby?'
                        ].map((suggestion) => (
                            <button 
                                key={suggestion}
                                onClick={() => handleQuickAction(suggestion)}
                                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm transition-colors text-white/70 hover:text-white"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            
            {messages.map((message) => (
                <div key={message.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {message.display}
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/10 bg-black/50 backdrop-blur-xl z-10">
        <div className="max-w-2xl mx-auto">
            <form onSubmit={(e) => handleSubmit(e)} className="relative flex items-center gap-2">
                <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask for venues, organize a group, or preview..."
                    className="bg-white/5 border-white/10 focus:border-purple-500/50 text-white h-12 pl-4 pr-12 rounded-xl transition-all shadow-lg shadow-purple-900/5"
                />
                <Button 
                    type="submit" 
                    size="icon"
                    className="absolute right-1 top-1 bottom-1 h-10 w-10 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all"
                    disabled={!inputValue.trim()}
                >
                    <Send className="w-4 h-4" />
                </Button>
            </form>
            <p className="text-[10px] text-center text-white/30 mt-2 font-mono">
                Powered by Vercel AI SDK & Google Gemini • Generative UI Demo
            </p>
        </div>
      </div>
    </div>
  );
}
