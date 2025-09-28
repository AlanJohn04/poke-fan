"use client"

import { useEffect, useRef, useState } from "react"
import Vapi from "@vapi-ai/web"
import { motion } from "framer-motion"

export default function VoiceButton() {
  const [status, setStatus] = useState("idle")
  const [transcript, setTranscript] = useState([])
  const vapiRef = useRef(null)

  useEffect(() => {
    const vapi = new Vapi(import.meta.env.VITE_VAPI_PUBLIC_KEY)
    vapi.on("call-start", () => setStatus("in-call"))
    vapi.on("call-end", () => setStatus("idle"))
    vapi.on("message", (msg) => {
      if (msg?.type === "transcript") {
        setTranscript((t) => [...t, `${msg.role}: ${msg.transcript}`])
      }
    })
    vapiRef.current = vapi
    return () => vapi.stop?.()
  }, [])

  const start = async () => {
    await vapiRef.current?.start(import.meta.env.VITE_VAPI_ASSISTANT_ID)
  }

  const stop = async () => {
    await vapiRef.current?.stop()
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full opacity-70"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-6 h-6 bg-red-400 rounded-full opacity-60"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-3 h-3 bg-green-400 rounded-full opacity-80"
          animate={{
            y: [0, -25, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.h1
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-blue-500 bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              🎤 Pokedex Voice Assistant
            </motion.h1>
            <motion.p
              className="text-gray-300 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Ask me anything about Pokemon! Voice-powered Pokemon encyclopedia.
            </motion.p>
          </div>

          {/* Voice Controls Card */}
          <motion.div
            className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-6">
              <motion.button
                onClick={start}
                disabled={status === "in-call"}
                className={`px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-300 ${
                  status === "in-call"
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl"
                }`}
                whileHover={status !== "in-call" ? { scale: 1.05 } : {}}
                whileTap={status !== "in-call" ? { scale: 0.95 } : {}}
              >
                🎙️ Start Voice Chat
              </motion.button>

              <motion.button
                onClick={stop}
                disabled={status !== "in-call"}
                className={`px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-300 ${
                  status !== "in-call"
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 shadow-lg hover:shadow-xl"
                }`}
                whileHover={status === "in-call" ? { scale: 1.05 } : {}}
                whileTap={status === "in-call" ? { scale: 0.95 } : {}}
              >
                ⛔ End Call
              </motion.button>
            </div>

            {/* Status Indicator */}
            <div className="text-center mb-6">
              <motion.div
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                  status === "in-call"
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-gray-500/20 text-gray-300 border border-gray-500/30"
                }`}
                animate={status === "in-call" ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <div className={`w-2 h-2 rounded-full mr-2 ${status === "in-call" ? "bg-green-400" : "bg-gray-400"}`} />
                Status: {status === "in-call" ? "🔴 Live" : "⚫ Idle"}
              </motion.div>
            </div>
          </motion.div>

          {/* Transcript Card */}
          <motion.div
            className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">📝 Conversation Transcript</h3>
            <div className="bg-black/20 rounded-2xl p-4 max-h-64 overflow-y-auto border border-white/10">
              {transcript.length === 0 ? (
                <p className="text-gray-400 text-center py-8">
                  Start a voice conversation to see the transcript here...
                </p>
              ) : (
                <div className="space-y-2">
                  {transcript.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-3 rounded-xl ${
                        line.startsWith("user:")
                          ? "bg-blue-500/20 text-blue-200 ml-4"
                          : "bg-purple-500/20 text-purple-200 mr-4"
                      }`}
                    >
                      {line}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
