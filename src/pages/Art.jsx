
"use client"
import { useState, useEffect, useRef } from "react"
import { db, auth, collection, addDoc, query, orderBy, onSnapshot, updateDoc, doc, arrayUnion, serverTimestamp } from "../lib/firebase"

import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth"
import { Button } from "../ui/button"
import { Heart, ImageIcon, LogIn, LogOut } from "lucide-react"

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dnihfrryl/image/upload"
const CLOUDINARY_UPLOAD_PRESET = "w3ometec"

const ArtGallery = () => {
  const [arts, setArts] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [user, setUser] = useState(null)
  const fileInputRef = useRef(null)

  const artCollection = collection(db, "art_gallery")

  // ✅ Auth state listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
    })
    return () => unsub()
  }, [])

  // ✅ Real-time load arts
  useEffect(() => {
    const q = query(artCollection, orderBy("timestamp", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const posts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setArts(posts)
    })
    return () => unsubscribe()
  }, [])

  // ✅ Google login
  const login = async () => {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }

  // ✅ Logout
  const logout = async () => {
    await signOut(auth)
  }

  // ✅ Upload Art
  const handleUploadArt = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !user) return alert("Login to upload art")

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET)

      const res = await fetch(CLOUDINARY_URL, { method: "POST", body: formData })
      const data = await res.json()
      const imageUrl = data.secure_url
      if (!imageUrl) throw new Error("Upload failed")

      await addDoc(artCollection, {
        imageUrl,
        uploaderId: user.uid,
        uploaderName: user.displayName || "Anonymous",
        likes: 0,
        likedBy: [],
        timestamp: new Date()
      })
    } catch (err) {
      console.error("Art upload failed", err)
      alert("Art upload failed")
    } finally {
      setIsUploading(false)
    }
  }

  // ✅ Handle Like
  const handleLike = async (art) => {
    if (!user) return alert("Login to like art")
    if (art.likedBy?.includes(user.uid)) return // already liked

    const artRef = doc(db, "art_gallery", art.id)
    await updateDoc(artRef, {
      likes: (art.likes || 0) + 1,
      likedBy: arrayUnion(user.uid)
    })
  }

  return (
    <div className="flex flex-col h-screen bg-black text-white p-6">
      {/* Header with login/logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🎨 Art Gallery</h1>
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

      {/* Upload Button */}
      {user && (
        <div className="mb-6">
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="bg-gradient-to-r from-blue-500 to-green-600 text-white"
          >
            <ImageIcon className="w-5 h-5 mr-2" />
            {isUploading ? "Uploading…" : "Upload Your Art"}
          </Button>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleUploadArt} />
        </div>
      )}

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 overflow-y-auto">
        {arts.map((art) => (
          <div key={art.id} className="bg-white/10 rounded-2xl p-4 shadow-lg">
            <img src={art.imageUrl} alt="art" className="rounded-xl w-full h-64 object-cover" />
            <div className="flex justify-between items-center mt-3">
              <span className="text-sm text-gray-300">By {art.uploaderName}</span>
              <Button
                onClick={() => handleLike(art)}
                disabled={!user || art.likedBy?.includes(user.uid)}
                className={`flex items-center gap-1 ${
                  art.likedBy?.includes(user?.uid) ? "bg-red-600" : "bg-white/20"
                }`}
              >
                <Heart className="w-4 h-4" />
                {art.likes || 0}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ArtGallery
