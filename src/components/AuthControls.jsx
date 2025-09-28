// import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";
// import { auth } from "../firebase";
// import { useEffect, useState } from "react";

// export default function AuthControls() {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     return onAuthStateChanged(auth, (u) => setUser(u));
//   }, []);

//   const handleSignIn = async () => {
//     try {
//       const provider = new GoogleAuthProvider();
//       await signInWithPopup(auth, provider);
//     } catch (err) {
//       console.error("Sign in failed:", err);
//     }
//   };

//   const handleSignOut = async () => {
//     await signOut(auth);
//   };

//   return (
//     <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
//       {user ? (
//         <>
//           <img
//             src={user.photoURL ?? ""}
//             alt={user.displayName ?? "user"}
//             style={{ width: 36, height: 36, borderRadius: "50%" }}
//           />
//           <span>{user.displayName}</span>
//           <button onClick={handleSignOut}>Sign out</button>
//         </>
//       ) : (
//         <button onClick={handleSignIn}>Sign in with Google</button>
//       )}
//     </div>
//   );
// }










// import { signOut } from "firebase/auth";
// import { auth } from "../firebase";
// import type { User } from "firebase/auth";

// function AuthControls({ user }: { user: User | null }) {
//   if (!user) return null;

//   return (
//     <div className="mb-4 flex items-center justify-between">
//       <span className="font-medium">Hello, {user.displayName || "Trainer"}!</span>
//       <button
//         onClick={() => signOut(auth)}
//         className="bg-red-600 text-white px-3 py-1 rounded"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

// export default AuthControls;
































import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function AuthControls({ user }) {
  if (!user){
    console.log("user not found")
    return null;
  } 

  return (
    <div className="mb-4 flex items-center justify-between">
      <span className="font-medium">Hello, {user.displayName || "Trainer"}!</span>
      <button
        onClick={() => signOut(auth)}
        className="bg-red-600 text-white px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default AuthControls;
