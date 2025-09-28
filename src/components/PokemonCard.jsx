// type Props = {
//   name: string;
//   onVote: () => void;
// };

// const pokemonImageUrl = (name: string) =>
//   `https://img.pokemondb.net/artwork/large/${encodeURIComponent(name)}.jpg`;

// export default function PokemonCard({ name, onVote }: Props) {
//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 280 }}>
//       <div
//         style={{
//           width: 260,
//           height: 260,
//           background: "#f6f7fb",
//           borderRadius: 12,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           overflow: "hidden",
//         }}
//       >
//         <img
//           src={pokemonImageUrl(name)}
//           alt={name}
//           style={{ maxWidth: "100%", maxHeight: "100%" }}
//           onError={(e) => {
//             (e.currentTarget as HTMLImageElement).src =
//               "https://img.pokemondb.net/sprites/black-white/normal/ditto.png";
//           }}
//         />
//       </div>
//       <strong>{name}</strong>
//       <button onClick={onVote}>Vote</button>
//     </div>
//   );
// }







// import React from "react";

// function PokemonCard({ name, votes, onVote }) {
//   return (
//     <div className="flex flex-row items-center border rounded-lg p-4 shadow-md w-40">
//       <img
//         src={`https://img.pokemondb.net/artwork/large/${name.toLowerCase()}.jpg`}
//         alt={name}
//         className="w-32 h-32 object-contain"
//       />
//       <p className="mt-2 capitalize font-semibold">{name}</p>
//       <p>Votes: {votes || 0}</p>
//       <button
//         onClick={onVote}
//         className="mt-2 bg-purple-600 text-white px-3 py-1 rounded"
//       >
//         Vote
//       </button>
//     </div>
//   );
// }

// export default PokemonCard;







"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Zap, Star, Heart } from "lucide-react"

function PokemonCard({ name, votes, onVote }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isVoting, setIsVoting] = useState(false)

  const handleVote = async () => {
    setIsVoting(true)
    await onVote()
    setTimeout(() => setIsVoting(false), 1000)
  }

  return (
    <motion.div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="rounded-3xl border-2 border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-8 w-96 h-[500px] flex flex-col items-center justify-between transition-all duration-500 hover:border-emerald-500/50 shadow-2xl hover:shadow-emerald-500/20">
        <div className="relative w-56 h-56 mb-6 overflow-hidden rounded-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
                "linear-gradient(45deg, rgba(34, 197, 94, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)",
                "linear-gradient(45deg, rgba(5, 150, 105, 0.2) 0%, rgba(79, 70, 229, 0.2) 100%)",
                "linear-gradient(45deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
              ],
            }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />

          <motion.img
            src={`https://img.pokemondb.net/artwork/large/${name.toLowerCase()}.jpg`}
            alt={name}
            className="w-full h-full object-contain relative z-10 transition-transform duration-500"
            whileHover={{ scale: 1.1, rotate: 5 }}
            onError={(e) => {
              e.target.src = `/placeholder.svg?height=224&width=224&query=${name} pokemon`
            }}
          />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 rounded-full border border-emerald-500/30 bg-gray-900/95 backdrop-blur-xl px-4 py-2"
          >
            <div className="flex items-center">
              <Heart className="w-4 h-4 text-red-500 mr-1" fill="currentColor" />
              <span className="text-sm font-bold text-emerald-400">{votes || 0}</span>
            </div>
          </motion.div>

          <div className="absolute top-3 left-3 flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < Math.min(5, Math.floor((votes || 0) / 10)) ? "text-yellow-500" : "text-gray-600"}`}
                fill="currentColor"
              />
            ))}
          </div>
        </div>

        <div className="text-center mb-6">
          <motion.h3
            className="text-3xl font-bold capitalize bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-2"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.2 }}
          >
            {name}
          </motion.h3>
          <div className="flex items-center justify-center text-emerald-300/80">
            <Zap className="w-4 h-4 mr-1" />
            <span className="text-sm">
              {votes || 0} {(votes || 0) === 1 ? "vote" : "votes"}
            </span>
          </div>
        </div>

        <motion.button
          onClick={handleVote}
          disabled={isVoting}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-500/25 ${
            isVoting ? "animate-pulse" : ""
          }`}
        >
          {isVoting ? (
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
              />
              Voting...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <Zap className="mr-2 h-5 w-5" fill="currentColor" />
              Vote for {name}
            </div>
          )}
        </motion.button>

        <motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 transition-opacity duration-300 pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
        />
      </div>
    </motion.div>
  )
}

export default PokemonCard


































// function PokemonCard({ name, onVote }) {
//   return (
//     <div className="border rounded p-4 flex flex-col items-center">
      
//       <img
//         src={`https://img.pokemondb.net/artwork/large/${name?.toLowerCase() || ''}.jpg`}
//         alt={name}
//         className="w-40 h-40 object-contain"
//       />
//       <p className="mt-2 capitalize">{name}</p>
//       <button
//         onClick={onVote}
//         className="mt-2 bg-purple-600 text-white px-3 py-1 rounded"
//       >
//         Vote1
//       </button>
//     </div>
//   );
// }

// export default PokemonCard;
