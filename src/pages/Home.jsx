




"use client"

import { VapiWidget } from "@vapi-ai/client-sdk-react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { auth } from "../firebase"
import PokemonCard from "../components/PokemonCard"
import { Sparkles, Zap, Trophy, RefreshCw, User } from "lucide-react"
import { doc, getDoc, setDoc, updateDoc, arrayUnion, increment, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase"
const Home = () => {
  const [user, setUser] = useState(null)
  const [pair, setPair] = useState(null)
  const [votes, setVotes] = useState({})
  const [loading, setLoading] = useState(true)
  const [showVoteAnimation, setShowVoteAnimation] = useState(false)

  // Track logged-in user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u))
    return unsubscribe
  }, [])

  // Fetch votes for a theme
  const fetchVotes = async (theme) => {
    try {
      const res = await fetch(`http://localhost:8000/api/votes?theme=${encodeURIComponent(theme)}`)
      const data = await res.json()
      setVotes(data || {})
    } catch (err) {
      console.error("Error fetching votes:", err)
      setVotes({})
    }
  }

  // // Fetch a unique AI-generated pair
  // const fetchPair = async () => {
  //   if (!user) return
  //   const userId = user.uid
  //   setLoading(true)
  //   try {
  //     const res = await fetch(`http://localhost:8000/api/generate_pair?user_id=${userId}`)
  //     if (!res.ok) throw new Error(`Server error: ${res.status}`)
  //     const data = await res.json()
  //     if (!data || !data.pokemon || data.pokemon.length === 0) {
  //       alert("No more unique pairs available!")
  //       setPair(null)
  //       return
  //     }
  //     setPair(data)
  //     fetchVotes(data.theme)
  //   } catch (err) {
  //     console.error("Error fetching pair:", err)
  //     alert("Failed to fetch pair. Try again later.")
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  
// // Vote for a Pokémon
// const vote = async (pokemon) => {
//   if (!pair || !user) return
//   setShowVoteAnimation(true)

//   try {
//     const voteRef = doc(db, "votes", pair.theme) // Each theme has a document
//     const voteSnap = await getDoc(voteRef)

//     if (!voteSnap.exists()) {
//       // First vote for this theme
//       await setDoc(voteRef, {
//         theme: pair.theme,
//         votes: [{ pokemon, userId: user.uid, count: 1, timestamp: serverTimestamp() }]
//       })
//     } else {
//       // Append or increment user's vote
//       const voteData = voteSnap.data()
//       const existingVote = voteData.votes.find((v) => v.pokemon === pokemon && v.userId === user.uid)
//       if (existingVote) {
//         // Increment existing vote
//         await updateDoc(voteRef, {
//           votes: voteData.votes.map((v) =>
//             v.pokemon === pokemon && v.userId === user.uid
//               ? { ...v, count: v.count + 1, timestamp: serverTimestamp() }
//               : v
//           )
//         })
//       } else {
//         // Add new vote entry
//         await updateDoc(voteRef, {
//           votes: arrayUnion({ pokemon, userId: user.uid, count: 1, timestamp: serverTimestamp() })
//         })
//       }
//     }

//     // Auto-fetch next pair after voting
//     setTimeout(() => {
//       fetchPair()
//       setShowVoteAnimation(false)
//     }, 2000)
//   } catch (err) {
//     console.error("Error storing vote in Firestore:", err)
//     alert("Vote failed. Try again.")
//     setShowVoteAnimation(false)
//   }
// }


  // ✅ Fetch a unique AI-generated pair (from backend API)
  const fetchPair = async () => {
    if (!user) return
    setLoading(true)
    try {
      const res = await fetch(
        `http://localhost:8000/api/generate_pair?user_id=${user.uid}`
      )
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const data = await res.json()
      if (!data || !data.pokemon || data.pokemon.length === 0) {
        alert("No more unique pairs available!")
        setPair(null)
        return
      }
      setPair(data)
    } catch (err) {
      console.error("Error fetching pair:", err)
      alert("Failed to fetch pair. Try again later.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) fetchPair()
  }, [user])

  // ✅ Voting handler
  const vote = async (pokemon) => {
    if (!pair || !user) return
    setShowVoteAnimation(true)

    try {
      const voteRef = doc(db, "votes", pair.theme)
      const voteSnap = await getDoc(voteRef)

      if (!voteSnap.exists()) {
        // first vote for this theme
        await setDoc(voteRef, {
          theme: pair.theme,
          createdAt: serverTimestamp(),
          votes: {
            [pokemon]: { count: 1, userIds: [user.uid] },
          },
        })
      } else {
        const voteData = voteSnap.data()
        const votes = voteData.votes || {}

        if (votes[pokemon]) {
          // increment
          await updateDoc(voteRef, {
            [`votes.${pokemon}.count`]: votes[pokemon].count + 1,
            [`votes.${pokemon}.userIds`]: arrayUnion(user.uid),
          })
        } else {
          // new entry
          await updateDoc(voteRef, {
            [`votes.${pokemon}`]: { count: 1, userIds: [user.uid] },
          })
        }
      }

      // auto load next pair
      setTimeout(() => {
        fetchPair()
        setShowVoteAnimation(false)
      }, 1500)
    } catch (err) {
      console.error("Error storing vote in Firestore:", err)
      alert("Vote failed. Try again.")
      setShowVoteAnimation(false)
    }
  }


  // Automatically fetch a pair once user is ready
  useEffect(() => {
    if (user) fetchPair()
  }, [user])

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-emerald-500/10"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            scale: Math.random() * 0.5 + 0.3,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -50,
            x: Math.random() * window.innerWidth,
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 20 + 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: Math.random() * 15,
          }}
        >
          {i % 3 === 0 ? (
            <Sparkles className="w-4 h-4" fill="currentColor" />
          ) : i % 3 === 1 ? (
            <Zap className="w-4 h-4" fill="currentColor" />
          ) : (
            <Trophy className="w-4 h-4" fill="currentColor" />
          )}
        </motion.div>
      ))}
    </div>
  )

  if (!user) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-900/20 to-blue-900/20">
        <motion.div
          className="absolute inset-0 -z-10 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.3) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
              "radial-gradient(circle at 30% 70%, rgba(34, 197, 94, 0.3) 0%, rgba(99, 102, 241, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
              "radial-gradient(circle at 70% 30%, rgba(5, 150, 105, 0.3) 0%, rgba(79, 70, 229, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            ],
          }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <FloatingElements />

        <div className="flex items-center justify-center min-h-screen p-6">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-12 text-center max-w-lg"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center"
            >
              <Sparkles className="w-12 h-12 text-white" fill="currentColor" />
            </motion.div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Pokemon Battle Arena
            </h1>
            <p className="text-emerald-300/80 text-lg mb-8">
              Please log in to participate in the ultimate Pokemon voting experience!
            </p>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="w-32 h-32 mx-auto"
            >
              <img src="/classic-pokeball.png" alt="Pokeball" className="w-full h-full rounded-full shadow-lg" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-900/20 to-blue-900/20">
        <FloatingElements />
        <div className="flex items-center justify-center min-h-screen p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-12 text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Preparing Battle
            </h2>
            <p className="text-emerald-300/80">Finding the perfect Pokemon matchup...</p>
          </motion.div>
        </div>
      </div>
    )
  }

  if (!pair) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-900/20 to-blue-900/20">
        <FloatingElements />
        <div className="flex items-center justify-center min-h-screen p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-12 text-center"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-32 h-32 mx-auto mb-6"
            >
              <Trophy className="w-full h-full text-yellow-500" fill="currentColor" />
            </motion.div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4">
              Battle Complete!
            </h2>
            <p className="text-emerald-300/80 text-lg">No more unique pairs available. You've conquered them all!</p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-900/20 to-blue-900/20">
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 25% 75%, rgba(16, 185, 129, 0.3) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 75% 25%, rgba(34, 197, 94, 0.3) 0%, rgba(99, 102, 241, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(5, 150, 105, 0.3) 0%, rgba(79, 70, 229, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 25% 75%, rgba(16, 185, 129, 0.3) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <FloatingElements />

      <div className="max-w-7xl mx-auto p-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-7xl font-bold bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 text-balance">
            Pokemon Battle Arena
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-8 max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center mb-4">
              <Zap className="w-8 h-8 text-yellow-500 mr-3" fill="currentColor" />
              <h2 className="text-3xl font-semibold text-white">Battle Theme</h2>
              <Zap className="w-8 h-8 text-yellow-500 ml-3" fill="currentColor" />
            </div>
            <p className="text-2xl text-emerald-300 text-pretty">{pair.theme}</p>
          </motion.div>
        </motion.div>

        <div className="flex flex-col xl:flex-row gap-12 justify-center items-center mb-16 scrollbar-thin scrollbar-thumb-emerald-500/30 scrollbar-track-transparent">
          <AnimatePresence mode="wait">
            {pair.pokemon.map((pokemon, index) => (
              <motion.div
                key={pokemon}
                initial={{ opacity: 0, x: index === 0 ? -100 : 100, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <PokemonCard name={pokemon} votes={votes[pokemon]} onVote={() => vote(pokemon)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex justify-center mb-12">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="rounded-full w-24 h-24 border-4 border-emerald-500/30 bg-gray-900/95 backdrop-blur-xl flex items-center justify-center shadow-2xl"
          >
            <span className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              VS
            </span>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-2xl border border-emerald-500/30 bg-gray-900/95 backdrop-blur-xl px-8 py-4 font-semibold text-emerald-300 hover:bg-emerald-500/10 transition-all duration-300 shadow-lg"
            onClick={fetchPair}
            disabled={loading}
          >
            <RefreshCw className="mr-3 h-5 w-5 inline" />
            Skip Battle
          </motion.button>

          <div className="rounded-2xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl px-6 py-3">
            <div className="flex items-center text-emerald-300">
              <User className="mr-2 h-5 w-5" />
              <span className="text-sm">
                Trainer: <span className="font-semibold text-emerald-400">{user.displayName}</span>
              </span>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showVoteAnimation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                className="rounded-3xl border border-emerald-500/20 bg-gray-900/95 backdrop-blur-xl p-12 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full mx-auto mb-6"
                />
                <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  Vote Registered!
                </h3>
                <p className="text-emerald-300/80 text-lg">Preparing next battle...</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Voice Assistant Widget */}
      <VapiWidget
        publicKey={import.meta.env.VITE_VAPI_PUBLIC_KEY}
        assistantId={import.meta.env.VITE_VAPI_ASSISTANT_ID}
        mode="chat"
        theme="dark"
        size="full"
        onMessage={(m) => console.log("Widget message:", m)}
        onError={(e) => console.error("Widget error:", e)}
        onCallStart={() => console.log("Voice started from widget")}
        onCallEnd={() => console.log("Voice ended from widget")}
      />
    </div>
  )
}

export default Home














// "use client"
// import React, { useEffect, useState } from "react"
// import { motion } from "framer-motion"
// import { db, auth } from "../lib/firebase"
// import {
//   doc,
//   getDoc,
//   setDoc,
//   updateDoc,
//   arrayUnion,
//   serverTimestamp,
// } from "firebase/firestore"
// import { onAuthStateChanged } from "firebase/auth"
// import { Button } from "../ui/button"
// import { motion, AnimatePresence } from "framer-motion"

// const Vote = () => {
//   const [user, setUser] = useState(null)
//   const [pair, setPair] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [showVoteAnimation, setShowVoteAnimation] = useState(false)

//   // ✅ Auth state
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (u) => setUser(u))
//     return () => unsub()
//   }, [])

//   // ✅ Fetch a unique AI-generated pair (from backend API)
//   const fetchPair = async () => {
//     if (!user) return
//     setLoading(true)
//     try {
//       const res = await fetch(
//         `http://localhost:8000/api/generate_pair?user_id=${user.uid}`
//       )
//       if (!res.ok) throw new Error(`Server error: ${res.status}`)
//       const data = await res.json()
//       if (!data || !data.pokemon || data.pokemon.length === 0) {
//         alert("No more unique pairs available!")
//         setPair(null)
//         return
//       }
//       setPair(data)
//     } catch (err) {
//       console.error("Error fetching pair:", err)
//       alert("Failed to fetch pair. Try again later.")
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     if (user) fetchPair()
//   }, [user])

//   // ✅ Voting handler
//   const vote = async (pokemon) => {
//     if (!pair || !user) return
//     setShowVoteAnimation(true)

//     try {
//       const voteRef = doc(db, "votes", pair.theme)
//       const voteSnap = await getDoc(voteRef)

//       if (!voteSnap.exists()) {
//         // first vote for this theme
//         await setDoc(voteRef, {
//           theme: pair.theme,
//           createdAt: serverTimestamp(),
//           votes: {
//             [pokemon]: { count: 1, userIds: [user.uid] },
//           },
//         })
//       } else {
//         const voteData = voteSnap.data()
//         const votes = voteData.votes || {}

//         if (votes[pokemon]) {
//           // increment
//           await updateDoc(voteRef, {
//             [`votes.${pokemon}.count`]: votes[pokemon].count + 1,
//             [`votes.${pokemon}.userIds`]: arrayUnion(user.uid),
//           })
//         } else {
//           // new entry
//           await updateDoc(voteRef, {
//             [`votes.${pokemon}`]: { count: 1, userIds: [user.uid] },
//           })
//         }
//       }

//       // auto load next pair
//       setTimeout(() => {
//         fetchPair()
//         setShowVoteAnimation(false)
//       }, 1500)
//     } catch (err) {
//       console.error("Error storing vote in Firestore:", err)
//       alert("Vote failed. Try again.")
//       setShowVoteAnimation(false)
//     }
//   }

//   if (!user) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Please log in to vote.
//       </div>
//     )
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Loading pair...
//       </div>
//     )
//   }

//   if (!pair) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         No battles available.
//       </div>
//     )
//   }

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6">
//       <h2 className="text-2xl font-bold mb-6">{pair.theme}</h2>
//        <div className="flex flex-col xl:flex-row gap-12 justify-center items-center mb-16">
//            <AnimatePresence mode="wait">
//              {pair.pokemon.map((pokemon, index) => (
//                <motion.div
//                  key={pokemon}
//                  initial={{ opacity: 0, x: index === 0 ? -100 : 100, scale: 0.8 }}
//                  animate={{ opacity: 1, x: 0, scale: 1 }}
//                  exit={{ opacity: 0, scale: 0.8 }}
//                  transition={{ duration: 0.6, delay: index * 0.2 }}
//                >
//                  <PokemonCard name={pokemon} votes={votes[pokemon]} onVote={() => vote(pokemon)} />
//                </motion.div>
//              ))}
//            </AnimatePresence>
//          </div>
//       {showVoteAnimation && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="mt-6 text-green-400 text-xl"
//         >
//           ✅ Vote Registered!
//         </motion.div>
//       )}
//     </div>
//   )
// }

// export default Vote
