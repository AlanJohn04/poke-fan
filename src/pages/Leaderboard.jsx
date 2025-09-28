// // import React, { useEffect, useState } from "react";
// // import { db } from "../firebase"
// // import { collection, getDocs } from "firebase/firestore"

// // const Leaderboard = () => {
// //   const [questions, setQuestions] = useState([]);

// //   const fetchLeaderboard = async () => {
// //     try {
// //       const res = await fetch("http://localhost:8000/api/leaderboard");
// //       const data = await res.json();
// //       console.log("Leaderboard API response:", data);

// //       if (Array.isArray(data)) {
// //         setQuestions(data);
// //       } else {
// //         setQuestions([]);
// //       }
// //     } catch (err) {
// //       console.error("Error fetching leaderboard:", err);
// //       setQuestions([]);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchLeaderboard();
// //     const interval = setInterval(fetchLeaderboard, 5000); // refresh every 5s
// //     return () => clearInterval(interval);
// //   }, []);

// //   return (
// //     <div className="p-6 max-w-3xl mx-auto">
// //       <h1 className="text-2xl font-bold mb-6 text-center">
// //         🌍 Global Pokémon Leaderboard
// //       </h1>

// //       {questions.length === 0 ? (
// //         <p className="text-gray-500 text-center">No votes yet!</p>
// //       ) : (
// //         <div className="space-y-6">
// //           {questions.map((q) => (
// //             <div
// //               key={q.id}
// //               className="p-6 bg-white shadow-lg rounded-xl border hover:shadow-xl transition"
// //             >
// //               <h2 className="text-lg font-semibold mb-3">{q.text}</h2>
// //               <ul className="space-y-2">
// //                 {q.votes.map((v) => (
// //                   <li
// //                     key={v.pokemon}
// //                     className="flex justify-between px-3 py-2 bg-gray-50 rounded"
// //                   >
// //                     <span className="capitalize">{v.pokemon}</span>
// //                     <span className="font-semibold">{v.count} votes</span>
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Leaderboard;









// import React, { useEffect, useState } from "react"
// import { db } from "../lib/firebase"
// import { collection, getDocs } from "firebase/firestore"
// import { motion } from "framer-motion"

// const Leaderboard = () => {
//   const [leaderboard, setLeaderboard] = useState([])
//   const [loading, setLoading] = useState(true)

//   // Fetch leaderboard data
//   const fetchLeaderboard = async () => {
//     setLoading(true)
//     try {
//       const snap = await getDocs(collection(db, "votes"))
//       const data = snap.docs.map((doc) => {
//         const q = doc.data()
//         const votesObj = q.votes || {} // votes is an object (map)

//         // Convert to array for processing
//         const votesArr = Object.entries(votesObj).map(([pokemon, v]) => ({
//           pokemon,
//           count: v.count || 0,
//           userIds: v.userIds || [],
//         }))

//         // Total votes for this theme
//         const totalVotes = votesArr.reduce((sum, v) => sum + v.count, 0)

//         return {
//           id: doc.id,
//           theme: q.theme,
//           totalVotes,
//           votes: votesArr,
//         }
//       })
//       setLeaderboard(data)
//     } catch (err) {
//       console.error("Error fetching leaderboard:", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchLeaderboard()
//   }, [])

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Loading Leaderboard...
//       </div>
//     )
//   }

//   return (
//     <div className="p-6 text-white">
//       <h2 className="text-3xl font-bold mb-6">🏆 Leaderboard</h2>
//       {leaderboard.map((q) => (
//         <motion.div
//           key={q.id}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//           className="mb-8 p-4 rounded-xl bg-gray-800 shadow-lg"
//         >
//           <h3 className="text-xl font-semibold mb-4">{q.theme}</h3>
//           {q.votes
//             .sort((a, b) => b.count - a.count)
//             .map((v, index) => {
//               const percentage =
//                 q.totalVotes > 0 ? (v.count / q.totalVotes) * 100 : 0
//               return (
//                 <motion.div
//                   key={v.pokemon}
//                   className="mb-3"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: index * 0.1 }}
//                 >
//                   <div className="flex justify-between mb-1">
//                     <span className="font-medium">{v.pokemon}</span>
//                     <span className="text-sm text-gray-400">
//                       {v.count} votes
//                     </span>
//                   </div>
//                   <div className="w-full bg-gray-700 rounded-full h-3">
//                     <motion.div
//                       className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
//                       style={{ width: `${percentage}%` }}
//                       initial={{ width: 0 }}
//                       animate={{ width: `${percentage}%` }}
//                       transition={{ duration: 0.5 }}
//                     />
//                   </div>
//                 </motion.div>
//               )
//             })}
//         </motion.div>
//       ))}
//     </div>
//   )
// }

// export default Leaderboard





"use client"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Trophy,
  Crown,
  Medal,
  TrendingUp,
  Award,
  Target,
  Activity,
  RefreshCw,
  Filter,
  Search,
  ChevronDown,
  Sparkles,
  Plus,
} from "lucide-react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase" // adjust to your firebase.js path

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"
import { cn } from "../lib/utils"

const Leaderboard = () => {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const navigate = useNavigate()
 
  // Fetch leaderboard data
  const fetchLeaderboard = async () => {
    setLoading(true)
    try {
      const snap = await getDocs(collection(db, "votes"))
      const data = snap.docs.map((doc) => {
        const q = doc.data()
        const votesObj = q.votes || {} // votes is an object (map)

        // Convert to array for processing
        const votesArr = Object.entries(votesObj).map(([pokemon, v]) => ({
          pokemon,
          count: v.count || 0,
          userIds: v.userIds || [],
        }))

        // Total votes for this theme
        const totalVotes = votesArr.reduce((sum, v) => sum + v.count, 0)

        return {
          id: doc.id,
          theme: q.theme,
          totalVotes,
          votes: votesArr,
        }
      })
      setQuestions(data)
    } catch (err) {
      console.error("Error fetching leaderboard:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeaderboard()
    const interval = setInterval(fetchLeaderboard, (5000*60)) // refresh every 5s
    return () => clearInterval(interval)
  }, [])

  
// useEffect(() => {
  // const unsubscribe = onSnapshot(collection(db, "votes"), (snapshot) => {
  //   const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  //   setVotes(data)
  // })

//   return () => unsubscribe() // cleanup listener
// }, [])

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
            y: (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: -50,
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
          }}
          transition={{
            duration: Math.random() * 20 + 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        >
          {i % 3 === 0 && <Trophy className="w-6 h-6 text-yellow-500/20" />}
          {i % 3 === 1 && <Sparkles className="w-6 h-6 text-blue-500/20" fill="currentColor" />}
          {i % 3 === 2 && <Crown className="w-6 h-6 text-purple-500/20" fill="currentColor" />}
        </motion.div>
      ))}
    </div>
  )

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return <Crown className="w-6 h-6 text-yellow-500" fill="currentColor" />
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 2:
        return <Award className="w-6 h-6 text-amber-600" />
      default:
        return <Trophy className="w-5 h-5 text-blue-500" />
    }
  }

  const getRankColors = (index) => {
    switch (index) {
      case 0:
        return "from-yellow-500/20 to-amber-500/20 border-yellow-500/30"
      case 1:
        return "from-gray-400/20 to-slate-400/20 border-gray-400/30"
      case 2:
        return "from-amber-600/20 to-orange-500/20 border-amber-600/30"
      default:
        return "from-blue-500/20 to-purple-500/20 border-blue-500/30"
    }
  }

  // const filteredQuestions = questions.filter((q) => q.text.toLowerCase().includes(searchTerm.toLowerCase()))

  const filteredQuestions = questions.filter((q) =>
  q.theme.toLowerCase().includes(searchTerm.toLowerCase())
)


  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 30% 70%, rgba(234, 179, 8, 0.3) 0%, rgba(239, 68, 68, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 70% 30%, rgba(16, 185, 129, 0.3) 0%, rgba(139, 92, 246, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <FloatingElements />

      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="text-center space-y-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-500 to-orange-600 mb-4"
            >
              <Trophy className="w-10 h-10 text-white" fill="currentColor" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Global Pokemon Leaderboard
            </h1>
            <p className="text-xl text-blue-300 max-w-2xl mx-auto">
              Discover which Pokemon reign supreme in our community voting battles
            </p>
          </div>

          <div className="mt-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
              <Input
                type="search"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl bg-gray-800/50 border-blue-500/20 text-white placeholder:text-blue-300/50 pl-10 pr-4 py-3"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="rounded-2xl bg-transparent border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                onClick={fetchLeaderboard}
                disabled={loading}
              >
                <RefreshCw className={cn("mr-2 h-4 w-4", loading && "animate-spin")} />
                Refresh
              </Button>
              <Button
                variant="outline"
                className="rounded-2xl bg-transparent border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filter
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-blue-600 border-4 border-white relative mb-4"
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-gray-800"></div>
            </motion.div>
            <p className="text-blue-300 text-lg">Loading Pokemon battles...</p>
          </motion.div>
        ) : filteredQuestions.length === 0 ? (
          /* Enhanced empty state with better styling */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center mx-auto mb-6">
              <Activity className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">No Battles Yet!</h3>
            <p className="text-blue-300 text-lg">Be the first to start voting on Pokemon battles</p>
            <Button className="mt-6 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"     onClick={() => navigate('/vote')}>
              <Plus className="mr-2 h-4 w-4" />
              Start First Battle
            </Button>
          </motion.div>
        ) : (
          /* Completely redesigned question cards with modern styling */
          <div className="space-y-6">
            <AnimatePresence>
              {filteredQuestions.map((q, questionIndex) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: questionIndex * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Card className="rounded-3xl border-2 border-blue-500/20 bg-gray-800/50 backdrop-blur-xl text-white transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                            {q.text}
                          </CardTitle>
                          <CardDescription className="text-blue-300 mt-1">
                            Battle #{q.id} • {q.votes.reduce((sum, v) => sum + v.count, 0)} total votes
                          </CardDescription>
                        </div>
                        <Badge
                          variant="outline"
                          className="rounded-xl bg-blue-500/20 text-blue-300 border-blue-500/30 px-3 py-1"
                        >
                          <TrendingUp className="w-4 h-4 mr-1" />
                          Live
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {q.votes
                          .sort((a, b) => b.count - a.count)
                          .map((v, index) => {
                            const totalVotes = q.votes.reduce((sum, vote) => sum + vote.count, 0)
                            const percentage = totalVotes > 0 ? (v.count / totalVotes) * 100 : 0

                            return (
                              <motion.div
                                key={v.pokemon}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={cn(
                                  "relative overflow-hidden rounded-2xl p-4 transition-all duration-300 hover:scale-[1.02]",
                                  "bg-gradient-to-r",
                                  getRankColors(index),
                                )}
                              >
                                <div className="flex items-center justify-between relative z-10">
                                  <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                      {getRankIcon(index)}
                                      <span className="text-2xl font-bold text-white">#{index + 1}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <Avatar className="h-12 w-12 border-2 border-white/30">
                                        <AvatarImage
                                          src={`/.jpg?key=rsrjf&height=48&width=48&query=${v.pokemon} pokemon`}
                                          alt={v.pokemon}
                                        />
                                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">
                                          {v.pokemon.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <h4 className="text-lg font-bold text-white capitalize">{v.pokemon}</h4>
                                        <p className="text-sm text-white/70">{percentage.toFixed(1)}% of votes</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-2xl font-bold text-white">{v.count}</div>
                                    <div className="text-sm text-white/70">votes</div>
                                  </div>
                                </div>

                                <div className="mt-3 relative">
                                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${percentage}%` }}
                                      transition={{ duration: 1, delay: index * 0.2 }}
                                      className="h-full bg-gradient-to-r from-white/60 to-white/80 rounded-full"
                                    />
                                  </div>
                                </div>

                                {index < 3 && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                    className="absolute top-2 right-2"
                                  >
                                    <Badge
                                      className={cn(
                                        "rounded-xl px-2 py-1 text-xs font-bold",
                                        index === 0 && "bg-yellow-500 text-yellow-900",
                                        index === 1 && "bg-gray-400 text-gray-900",
                                        index === 2 && "bg-amber-600 text-amber-900",
                                      )}
                                    >
                                      {index === 0 && "🥇 CHAMPION"}
                                      {index === 1 && "🥈 RUNNER-UP"}
                                      {index === 2 && "🥉 THIRD PLACE"}
                                    </Badge>
                                  </motion.div>
                                )}
                              </motion.div>
                            )
                          })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leaderboard
