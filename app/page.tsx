"use client"

import { ChevronDown, Plus, Mic, Volume2 } from "lucide-react"

export default function ChatGPTPage() {
  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#404040]">
        {/* Left: BIXBY dropdown */}
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <span className="text-white font-medium">BIXBY</span>
          <ChevronDown size={18} className="text-gray-400" />
        </div>

        <div className="flex-1" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        {/* Input Area */}
        <div className="w-full max-w-2xl">
          <div className="relative flex items-center bg-[#3a3a3a] rounded-full px-6 py-4 shadow-lg hover:bg-[#404040] transition-colors">
            {/* Plus icon */}
            <Plus size={20} className="text-gray-400 mr-4" />

            {/* Input field */}
            <input
              type="text"
              placeholder="Ask anything"
              className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-base"
            />

            {/* Right icons with animations */}
            <div className="flex items-center gap-3 ml-4">
              {/* Animated Microphone */}
              <button className="text-gray-400 hover:text-white transition-colors relative">
                <Mic size={20} />
                <style>{`
                  @keyframes pulse-mic {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.6; }
                  }
                  .mic-pulse {
                    animation: pulse-mic 2s ease-in-out infinite;
                  }
                `}</style>
                <div
                  className="absolute inset-0 rounded-full border border-gray-400 animate-pulse"
                  style={{
                    animation: "pulse-mic 2s ease-in-out infinite",
                  }}
                />
              </button>

              {/* Animated Speaker */}
              <button className="text-gray-400 hover:text-white transition-colors relative">
                <Volume2 size={20} />
                <style>{`
                  @keyframes pulse-speaker {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.1); opacity: 0.7; }
                  }
                  .speaker-pulse {
                    animation: pulse-speaker 2s ease-in-out infinite;
                  }
                `}</style>
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    animation: "pulse-speaker 2s ease-in-out infinite",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
