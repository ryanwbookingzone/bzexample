"use client";

import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { Send, Monitor, Terminal, Cpu, Activity, Mic, MicOff } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LogMessage {
  id: string;
  type: "user" | "agent" | "system" | "error" | "success";
  content: string;
  timestamp: number;
}

export default function Home() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [status, setStatus] = useState("Disconnected");
  const [isListening, setIsListening] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  
  // Speech Recognition Ref
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const newSocket = io();
    
    newSocket.on("connect", () => {
      setStatus("Connected");
      addLog("system", "Connected to Desktop Agent Server");
    });

    newSocket.on("disconnect", () => {
      setStatus("Disconnected");
      addLog("error", "Disconnected from server");
    });

    newSocket.on("status", (data: { type: string; message: string }) => {
      addLog(data.type === "error" ? "error" : data.type === "success" ? "success" : "system", data.message);
    });

    newSocket.on("screenshot", (data: { url: string }) => {
      setScreenshot(data.url);
      addLog("agent", "Received new visual input");
    });

    setSocket(newSocket);

    // Initialize Speech Recognition
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          // Auto-submit on voice end? Optional. Let's fill input for now.
          // handleSubmit(null, transcript); 
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const addLog = (type: LogMessage["type"], content: string) => {
    setLogs((prev) => [
      ...prev,
      { id: Math.random().toString(36), type, content, timestamp: Date.now() },
    ]);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      addLog("error", "Speech recognition not supported in this browser.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSubmit = (e: React.FormEvent | null, overrideInput?: string) => {
    if (e) e.preventDefault();
    const val = overrideInput || input;
    if (!val.trim() || !socket) return;

    addLog("user", val);
    socket.emit("command", val);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col md:flex-row">
      {/* Left Sidebar - Controls */}
      <div className="w-full md:w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xl mb-4">
          <Cpu />
          <span>AutoDesk AI</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <div className={`w-2 h-2 rounded-full ${status === "Connected" ? "bg-green-500" : "bg-red-500"}`} />
          {status}
        </div>

        <div className="mt-4">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Quick Commands</h3>
          <div className="flex flex-col gap-2">
            {[
              "Open Outlook",
              "Email John about Meeting",
              "Open Calculator",
              "Screenshot",
              "Browse google.com",
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setInput(cmd);
                }}
                className="text-left text-sm p-2 hover:bg-zinc-800 rounded text-zinc-300 transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-zinc-800">
            <p className="text-xs text-zinc-500 mb-2">Voice Control</p>
            <button 
                onClick={toggleListening}
                className={cn(
                    "flex items-center justify-center gap-2 w-full py-3 rounded-md transition-all font-bold",
                    isListening 
                        ? "bg-red-500/20 text-red-400 animate-pulse border border-red-500/50" 
                        : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                )}
            >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                {isListening ? "Listening..." : "Start Voice"}
            </button>
        </div>
      </div>

      {/* Center - Chat Interface */}
      <div className="flex-1 flex flex-col bg-zinc-950 relative">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {logs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 gap-4">
              <Terminal size={48} />
              <p>Ready for instructions...</p>
            </div>
          )}
          
          {logs.map((log) => (
            <div
              key={log.id}
              className={cn(
                "flex flex-col max-w-[80%] p-3 rounded-lg",
                log.type === "user" ? "self-end bg-blue-600 text-white" : 
                log.type === "error" ? "self-start bg-red-900/30 text-red-200 border border-red-800" :
                log.type === "success" ? "self-start bg-green-900/30 text-green-200 border border-green-800" :
                "self-start bg-zinc-800 text-zinc-300"
              )}
            >
              <span className="text-sm">{log.content}</span>
              <span className="text-[10px] opacity-50 mt-1 self-end">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>

        <form onSubmit={(e) => handleSubmit(e)} className="p-4 bg-zinc-900 border-t border-zinc-800 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or say a command..."
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded-md px-4 py-2 text-zinc-100 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>

      {/* Right - Vision Panel */}
      <div className="w-full md:w-80 bg-zinc-900 border-l border-zinc-800 p-4 flex flex-col">
        <div className="flex items-center gap-2 text-sm font-bold text-zinc-400 mb-4">
          <Monitor size={16} />
          <span>Visual Context</span>
        </div>
        
        <div className="flex-1 bg-zinc-950 border-2 border-dashed border-zinc-800 rounded-lg flex items-center justify-center overflow-hidden relative group">
          {screenshot ? (
            <img 
              src={screenshot} 
              alt="Desktop View" 
              className="w-full h-auto object-contain"
            />
          ) : (
            <div className="text-center text-zinc-600 p-4">
              <Activity className="mx-auto mb-2 opacity-50" />
              <p className="text-xs">No visual data captured.</p>
              <p className="text-xs mt-1">Say "Screenshot" to capture.</p>
            </div>
          )}
        </div>
        
        <div className="mt-4 p-3 bg-zinc-800/50 rounded text-xs text-zinc-400 font-mono">
          STATUS: {status.toUpperCase()}<br/>
          VOICE: {isListening ? "LISTENING" : "OFF"}<br/>
          VISION: {screenshot ? "ACTIVE" : "STANDBY"}
        </div>
      </div>
    </div>
  );
}

