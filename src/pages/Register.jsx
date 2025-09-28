// import { useState } from "react";
// import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
// import { auth } from "../firebase";
// import { Link, useNavigate } from "react-router-dom";

// function Register() {
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     const email = name + "@gmail.com";

//     try {
//       const userCredential = await createUserWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );
//       if (userCredential.user) {
//         await updateProfile(userCredential.user, { displayName: name });
//         console.log("welcome "+userCredential.user.displayName)
//       }
//       navigate("/");
//     } catch (err) {
//       console.error(err);
//       alert("Registration failed");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-6">
//       <h2 className="text-xl font-bold mb-4">Register</h2>
//       <form onSubmit={handleRegister} className="flex flex-col gap-4">
//         <input
//           type="text"
//           placeholder="Display Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border p-2 rounded"
//         />
        
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="border p-2 rounded"
//         />
//         <button type="submit" className="bg-green-600 text-white py-2 rounded">
//           Register
//         </button>
//       </form>
//       <p className="mt-2 text-sm">
//         Already have an account?{" "}
//         <Link to="/login" className="text-blue-500">
//           Login
//         </Link>
//       </p>
//     </div>
//   );
// }

// export default Register;











"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth } from "../firebase"
import { Link, useNavigate } from "react-router-dom"
import { Eye, EyeOff, User, Lock, Sparkles, Crown } from "lucide-react"

function Register() {
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    const email = name + "@gmail.com"

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      if (userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name })
        console.log("Welcome " + userCredential.user.displayName)
      }
      navigate("/")
    } catch (err) {
      console.error(err)
      alert("Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-purple-500/10"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            scale: Math.random() * 0.4 + 0.3,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -50,
            x: Math.random() * window.innerWidth,
            rotate: -360,
          }}
          transition={{
            duration: Math.random() * 12 + 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: Math.random() * 8,
          }}
        >
          {i % 2 === 0 ? (
            <Crown className="w-6 h-6" fill="currentColor" />
          ) : (
            <Sparkles className="w-6 h-6" fill="currentColor" />
          )}
        </motion.div>
      ))}
    </div>
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-pink-900/20">
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.3) 0%, rgba(236, 72, 153, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, rgba(219, 39, 119, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 60% 60%, rgba(147, 51, 234, 0.3) 0%, rgba(244, 114, 182, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.3) 0%, rgba(236, 72, 153, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <FloatingElements />

      <div className="flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-purple-500/20 bg-gray-900/95 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center"
              >
                <Crown className="w-8 h-8 text-white" fill="currentColor" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                Join the Battle
              </h1>
              <p className="text-purple-300/80">Create your account and start voting</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-300">Display Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-purple-400" />
                  <input
                    type="text"
                    placeholder="Choose your trainer name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-800/50 border border-purple-500/20 text-white placeholder:text-purple-300/50 focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-300">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-purple-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a secure password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 rounded-2xl bg-gray-800/50 border border-purple-500/20 text-white placeholder:text-purple-300/50 focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white py-3 rounded-2xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-purple-500/25"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
                    />
                    Creating Account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-purple-300/80">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-purple-400 hover:text-purple-300 font-semibold transition-colors duration-300"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Register
