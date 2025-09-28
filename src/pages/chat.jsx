// "use client"
// import { useState, useEffect, useRef } from "react"
// import { db, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "../lib/firebase"
// import { Send, Smile, ImageIcon } from "lucide-react"
// import { Button } from "../ui/button"
// import EmojiPicker from "emoji-picker-react"
// const cloudname="dnihfrryl"
// const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dnihfrryl/image/upload"
// const CLOUDINARY_UPLOAD_PRESET = "ml_default"

// const PublicChat = () => {
//   const [me, setMe] = useState({ id: "user_" + Math.floor(Math.random() * 1000), name: "Guest" })
//   const [messages, setMessages] = useState([])
//   const [text, setText] = useState("")
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false)
//   const [isUploading, setIsUploading] = useState(false)

//   const fileInputRef = useRef(null)
//   const messagesEndRef = useRef(null)

//   const chatCollection = collection(db, "public_chat")

//   // Load messages in real-time
//   useEffect(() => {
//     const q = query(chatCollection, orderBy("timestamp", "asc"))
//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
//       setMessages(msgs)
//     })
//     return () => unsubscribe()
//   }, [])

//   // Auto-scroll
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
//   }, [messages])

//   // Send text message
//   const sendMessage = async () => {
//     if (!text.trim()) return
//     await addDoc(chatCollection, {
//       text,
//       sender: me.id,
//       senderName: me.name,
//       timestamp: serverTimestamp()
//     })
//     setText("")
//   }

//   // Upload image to Cloudinary and send message
//   const handleImageUpload = async (e) => {

//     const file = e.target.files?.[0]
//     if (!file) return

//     setIsUploading(true)
//     try {
//       const formData = new FormData()
//       formData.append("file", file)
//       formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET)

//       const res = await fetch(CLOUDINARY_URL, {
//         method: "POST",
//         body: formData
//       })
//       const data = await res.json()
//       const imageUrl = data.secure_url

//       await addDoc(chatCollection, {
//         imageUrl,
//         sender: me.id,
//         senderName: me.name,
//         timestamp: serverTimestamp()
//       })
//     } catch (err) {
//       console.error("Image upload failed", err)
//       alert("Image upload failed")
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   const handleEmojiClick = (emojiData) => setText((prev) => prev + emojiData.emoji)

//   return (
//     <div className="flex flex-col h-screen bg-black text-white">
//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-black/10 to-black/20">
//         {messages.map((msg) => {
//           const mine = msg.sender === me.id
//           return (
//             <div key={msg.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
//               <div className={`rounded-2xl px-6 py-3 max-w-[70%] break-words shadow-lg ${mine ? "bg-gradient-to-r from-pink-500 to-purple-600" : "bg-white/10"}`}>
//                 {msg.text && <p>{msg.text}</p>}
//                 {msg.imageUrl && <img src={msg.imageUrl} alt="uploaded" className="rounded-xl max-w-[220px] mt-2" />}
//                 <div className="text-xs text-gray-300 mt-1">{msg.senderName}</div>
//               </div>
//             </div>
//           )
//         })}
//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Area */}
//       <div className="p-6 border-t border-white/10 backdrop-blur-xl bg-black/20 relative">
//         {showEmojiPicker && (
//           <div className="absolute bottom-20 left-6 z-50">
//             <EmojiPicker onEmojiClick={handleEmojiClick} />
//           </div>
//         )}

//         <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
//           <Button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className="p-2 bg-transparent">
//             <Smile className="w-5 h-5" />
//           </Button>

//           <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="p-2 bg-transparent">
//             <ImageIcon className="w-5 h-5" />
//           </Button>
//           <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />

//           <input
//             className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-lg"
//             type="text"
//             value={text}
//             placeholder={isUploading ? "Uploading image…" : "Type your message…"}
//             onChange={(e) => setText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//             disabled={isUploading}
//           />

//           <Button
//             onClick={sendMessage}
//             disabled={!text.trim() || isUploading}
//             className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl"
//           >
//             <Send className="w-5 h-5" />
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default PublicChat






"use client"
import { useState, useEffect, useRef } from "react"
import {
  db,
  auth,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "../lib/firebase"
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth"
import { Send, Smile, ImageIcon, LogIn, LogOut } from "lucide-react"
import { Button } from "../ui/button"
import EmojiPicker from "emoji-picker-react"

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dnihfrryl/image/upload"
const CLOUDINARY_UPLOAD_PRESET = "ml_default"

const PublicChat = () => {
  const [user, setUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState("")
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const fileInputRef = useRef(null)
  const messagesEndRef = useRef(null)

  const chatCollection = collection(db, "public_chat")

  // ✅ Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u))
    return () => unsub()
  }, [])

  // ✅ Load messages
  useEffect(() => {
    if (!user) return
    const q = query(chatCollection, orderBy("timestamp", "asc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setMessages(msgs)
    })
    return () => unsubscribe()
  }, [user])

  // ✅ Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // ✅ Login with Google
  const login = async () => {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }

  // ✅ Logout
  const logout = async () => {
    await signOut(auth)
  }

  // ✅ Send text message
  const sendMessage = async () => {
    if (!text.trim() || !user) return
    await addDoc(chatCollection, {
      text,
      senderId: user.uid,
      senderName: user.displayName || "Anonymous",
      timestamp: serverTimestamp()
    })
    setText("")
  }

  // ✅ Upload image to Cloudinary
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET)

      const res = await fetch(CLOUDINARY_URL, { method: "POST", body: formData })
      const data = await res.json()
      const imageUrl = data.secure_url
      if (!imageUrl) throw new Error("Upload failed")

      await addDoc(chatCollection, {
        imageUrl,
        senderId: user.uid,
        senderName: user.displayName || "Anonymous",
        timestamp: serverTimestamp()
      })
    } catch (err) {
      console.error("Image upload failed", err)
      alert("Image upload failed")
    } finally {
      setIsUploading(false)
    }
  }

  const handleEmojiClick = (emojiData) => setText((prev) => prev + emojiData.emoji)

  return (
    <div className="flex flex-col h-screen bg-black text-white">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/10">
        <h1 className="text-xl font-bold">💬 Public Chat</h1>
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300">{user.displayName}</span>
            <Button onClick={logout} className="bg-red-600 flex items-center gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        ) : (
          <Button onClick={login} className="bg-green-600 flex items-center gap-2">
            <LogIn className="w-4 h-4" /> Login with Google
          </Button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-black/10 to-black/20">
        {messages.map((msg) => {
          const mine = user && msg.senderId === user.uid
          return (
            <div key={msg.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div className={`rounded-2xl px-6 py-3 max-w-[70%] break-words shadow-lg ${mine ? "bg-gradient-to-r from-pink-500 to-purple-600" : "bg-white/10"}`}>
                {msg.text && <p>{msg.text}</p>}
                {msg.imageUrl && <img src={msg.imageUrl} alt="uploaded" className="rounded-xl max-w-[220px] mt-2" />}
                <div className="text-xs text-gray-300 mt-1">{msg.senderName}</div>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {user && (
        <div className="p-6 border-t border-white/10 backdrop-blur-xl bg-black/20 relative">
          {showEmojiPicker && (
            <div className="absolute bottom-20 left-6 z-50">
              <EmojiPicker onEmojiClick={handleEmojiClick} />
            </div>
          )}

          <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
            <Button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className="p-2 bg-transparent">
              <Smile className="w-5 h-5" />
            </Button>

            <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="p-2 bg-transparent">
              <ImageIcon className="w-5 h-5" />
            </Button>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />

            <input
              className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-lg"
              type="text"
              value={text}
              placeholder={isUploading ? "Uploading image…" : "Type your message…"}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={isUploading}
            />

            <Button
              onClick={sendMessage}
              disabled={!text.trim() || isUploading}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PublicChat
