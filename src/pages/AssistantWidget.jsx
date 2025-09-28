// "use client"

// import { VapiWidget } from "@vapi-ai/client-sdk-react"
// import { motion } from "framer-motion"

// export default function AssistantWidget() {
//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           className="absolute top-16 left-16 w-8 h-8 bg-yellow-400 rounded-full opacity-60"
//           animate={{
//             y: [0, -30, 0],
//             x: [0, 20, 0],
//             rotate: [0, 180, 360],
//           }}
//           transition={{
//             duration: 6,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//           }}
//         />
//         <motion.div
//           className="absolute top-1/3 right-12 w-6 h-6 bg-blue-400 rounded-full opacity-70"
//           animate={{
//             y: [0, 25, 0],
//             scale: [1, 1.3, 1],
//           }}
//           transition={{
//             duration: 4,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//           }}
//         />
//         <motion.div
//           className="absolute bottom-20 left-1/3 w-4 h-4 bg-red-400 rounded-full opacity-80"
//           animate={{
//             x: [0, 30, 0],
//             y: [0, -20, 0],
//           }}
//           transition={{
//             duration: 5,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//           }}
//         />
//       </div>

//       <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8 }}
//           className="w-full max-w-4xl"
//         >
//           {/* Header */}
//           <div className="text-center mb-8">
//             <motion.h1
//               className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-blue-500 bg-clip-text text-transparent mb-4"
//               initial={{ opacity: 0, y: -30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2, duration: 0.8 }}
//             >
//               💬 Pokedex Chat Assistant
//             </motion.h1>
//             <motion.p
//               className="text-gray-300 text-xl max-w-2xl mx-auto"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//             >
//               Your intelligent Pokemon companion! Chat with our AI to discover Pokemon facts, battle strategies, type
//               matchups, and more.
//             </motion.p>
//           </div>

//           {/* Chat Widget Container */}
//           <motion.div
//             className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl"
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6, duration: 0.8 }}
//           >
//             <div className="mb-6">
//               <h3 className="text-2xl font-semibold text-white mb-2 flex items-center">🤖 AI Pokemon Expert</h3>
//               <p className="text-gray-300">Type your questions below and get instant Pokemon knowledge!</p>
//             </div>

//             {/* Chat Widget
//             <div className="bg-black/20 rounded-2xl p-4 border border-white/10 min-h-[500px]">
//               <VapiWidget
//                 publicKey={import.meta.env.VITE_VAPI_PUBLIC_KEY}
//                 assistantId={import.meta.env.VITE_VAPI_ASSISTANT_ID}
//                 mode="chat"
//                 theme="dark"
//                 size="full"
//                 onMessage={(m) => console.log("Widget message:", m)}
//                 onError={(e) => console.error("Widget error:", e)}
//                 onCallStart={() => console.log("Voice started from widget")}
//                 onCallEnd={() => console.log("Voice ended from widget")}
//               />
//             </div> */}

//             {/* Chat Widget */}
// <div className="bg-black/20 rounded-2xl p-4 border border-white/10 min-h-[500px] flex flex-col">
//  <VapiWidget
//   publicKey={import.meta.env.VITE_VAPI_PUBLIC_KEY}
//   assistantId={import.meta.env.VITE_VAPI_ASSISTANT_ID}
//   mode="chat"                 // chat mode
//   theme="dark"
//   size="full"                 // full embedded widget
//   inline={true}               // 🔑 force render inside the div
//   showHeader={true}
//   showInput={true}
//   style={{ height: "100%", width: "100%" }}
// />


// </div>


//             {/* Feature Cards */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
//               <motion.div
//                 className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-4 border border-blue-500/30"
//                 whileHover={{ scale: 1.02 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <div className="text-2xl mb-2">🔍</div>
//                 <h4 className="font-semibold text-white mb-1">Pokemon Search</h4>
//                 <p className="text-gray-300 text-sm">Find any Pokemon instantly</p>
//               </motion.div>

//               <motion.div
//                 className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl p-4 border border-red-500/30"
//                 whileHover={{ scale: 1.02 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <div className="text-2xl mb-2">⚔️</div>
//                 <h4 className="font-semibold text-white mb-1">Battle Analysis</h4>
//                 <p className="text-gray-300 text-sm">Type advantages & strategies</p>
//               </motion.div>

//               <motion.div
//                 className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-4 border border-green-500/30"
//                 whileHover={{ scale: 1.02 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <div className="text-2xl mb-2">📊</div>
//                 <h4 className="font-semibold text-white mb-1">Stats & Moves</h4>
//                 <p className="text-gray-300 text-sm">Complete Pokemon data</p>
//               </motion.div>
//             </div>
//           </motion.div>

//           {/* Quick Actions */}
//           <motion.div
//             className="mt-8 text-center"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8, duration: 0.6 }}
//           >
//             <p className="text-gray-400 mb-4">Try asking:</p>
//             <div className="flex flex-wrap justify-center gap-3">
//               {[
//                 "What is Pikachu's type?",
//                 "Best moves for Charizard",
//                 "Water vs Fire matchup",
//                 "Legendary Pokemon list",
//               ].map((question, index) => (
//                 <motion.span
//                   key={index}
//                   className="px-4 py-2 bg-white/10 rounded-full text-sm text-gray-300 border border-white/20"
//                   whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   "{question}"
//                 </motion.span>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }











"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function AssistantWidget() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")

  const sendMessage = async () => {
    if (!input.trim()) return

    // add user message
    setMessages([...messages, { sender: "user", text: input }])

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      })
      const data = await res.json()

      // add bot reply
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }])
    } catch (err) {
      console.error("Error:", err)
    }

    setInput("")
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-16 left-16 w-8 h-8 bg-yellow-400 rounded-full opacity-60"
          animate={{ y: [0, -30, 0], x: [0, 20, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-12 w-6 h-6 bg-blue-400 rounded-full opacity-70"
          animate={{ y: [0, 25, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-4 h-4 bg-red-400 rounded-full opacity-80"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-4xl"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.h1
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-blue-500 bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              💬 Pokechat Assistant
            </motion.h1>
            <motion.p
              className="text-gray-300 text-xl max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Your intelligent Pokemon companion! Chat with our AI to discover Pokemon facts, battle strategies, type
              matchups, and more.
            </motion.p>
          </div>

          {/* Chat Container */}
          <motion.div
            className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl flex flex-col min-h-[500px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-white mb-2 flex items-center">🤖 AI Pokemon Expert</h3>
              <p className="text-gray-300">Type your questions below and get instant Pokemon knowledge!</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto bg-black/20 rounded-2xl p-4 border border-white/10 space-y-3 mb-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white self-end ml-auto"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 p-3 rounded-xl border border-gray-300"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 rounded-xl bg-yellow-500 text-black font-bold"
              >
                Send
              </button>
            </div>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <motion.div
              className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-4 border border-blue-500/30"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-2xl mb-2">🔍</div>
              <h4 className="font-semibold text-white mb-1">Pokemon Search</h4>
              <p className="text-gray-300 text-sm">Find any Pokemon instantly</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl p-4 border border-red-500/30"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-2xl mb-2">⚔️</div>
              <h4 className="font-semibold text-white mb-1">Battle Analysis</h4>
              <p className="text-gray-300 text-sm">Type advantages & strategies</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-4 border border-green-500/30"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-2xl mb-2">📊</div>
              <h4 className="font-semibold text-white mb-1">Stats & Moves</h4>
              <p className="text-gray-300 text-sm">Complete Pokemon data</p>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <p className="text-gray-400 mb-4">Try asking:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "What is Pikachu's type?",
                "Best moves for Charizard",
                "Water vs Fire matchup",
                "Legendary Pokemon list",
              ].map((question, index) => (
                <motion.span
                  key={index}
                  onClick={() => {
                    setInput(question)
                    sendMessage()
                  }}
                  className="px-4 py-2 bg-white/10 rounded-full text-sm text-gray-300 border border-white/20 cursor-pointer"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                  transition={{ duration: 0.2 }}
                >
                  "{question}"
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
