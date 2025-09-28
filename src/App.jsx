

// import { useEffect, useState } from "react";
// import { addDoc, collection, serverTimestamp } from "firebase/firestore";
// import { db, auth } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import type { User } from "firebase/auth";
// import AuthControls from "./components/AuthControls";
// import PokemonCard from "./components/PokemonCard";
// import StatsPreview from "./components/StatsPreview";
// import type { PairResponse } from "./types";


// export default function App() {
//   const [user, setUser] = useState<User | null>(null);
//   const [pair, setPair] = useState<PairResponse | null>(null);
//   const [loadingPair, setLoadingPair] = useState(false);
//   const [submittingVote, setSubmittingVote] = useState(false);
//   const [message, setMessage] = useState<string | null>(null);

//   // Track user state
//   useEffect(() => {
//     return onAuthStateChanged(auth, (u) => setUser(u));
//   }, []);

//   // Fetch a pair from backend
//   const fetchPair = async () => {
//     setLoadingPair(true);
//     try {
//       const res = await fetch("http://localhost:8000/api/generate_pair"); // <-- FastAPI backend
//       if (!res.ok) throw new Error("Failed to fetch pair");
//       const data: PairResponse = await res.json();
//       setPair(data);
//     } catch (err) {
//       console.error(err);
//       setMessage("Could not load Pokémon pair.");
//     } finally {
//       setLoadingPair(false);
//     }
//   };

//   useEffect(() => {
//     fetchPair();
//   }, []);

//   // Handle voting
//   const submitVote = async (winnerIndex: number) => {
//     if (!pair) return;
//     setSubmittingVote(true);
//     try {
//       const votesCol = collection(db, "votes");
//       await addDoc(votesCol, {
//         theme: pair.theme,
//         pair: pair.pokemon,
//         winner: pair.pokemon[winnerIndex],
//         loser: pair.pokemon[1 - winnerIndex],
//         user: user ? { uid: user.uid, name: user.displayName } : null,
//         ts: serverTimestamp(),
//       });
//       setMessage(`You voted for ${pair.pokemon[winnerIndex]}!`);
//       fetchPair(); // load new pair
//     } catch (err) {
//       console.error(err);
//       setMessage("Error recording vote.");
//     } finally {
//       setSubmittingVote(false);
//     }
//   };

//   return (
//     <div style={{ padding: 24, fontFamily: "Inter, sans-serif" }}>
//       <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
//         <h1>Pokémon Ranker</h1>
//         <AuthControls />
//       </header>

//       <section style={{ marginBottom: 16 }}>
//         <p>
//           Theme: <strong>{pair ? pair.theme : "Loading..."}</strong>
//         </p>
//       </section>

//       {loadingPair || !pair ? (
//         <div>Loading...</div>
//       ) : (
//         <div style={{ display: "flex", gap: 24 }}>
//           <PokemonCard name={pair.pokemon[0]} onVote={() => submitVote(0)} />
//           <div style={{ display: "flex", alignItems: "center" }}>- OR -</div>
//           <PokemonCard name={pair.pokemon[1]} onVote={() => submitVote(1)} />
//         </div>
//       )}

//       {message && <div style={{ marginTop: 16 }}>{message}</div>}

//       <hr style={{ margin: "24px 0" }} />

//       <StatsPreview />
//     </div>
//   );
// }





























// import { useEffect, useState } from "react";
// import { addDoc, collection, serverTimestamp } from "firebase/firestore";
// import { db, auth } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import type { User } from "firebase/auth";

// import AuthControls from "./components/AuthControls";
// import PokemonCard from "./components/PokemonCard";
// import StatsPreview from "./components/StatsPreview";
// import type { PairResponse } from "./types";

// function App() {
//   const [user, setUser] = useState<User | null>(null);
//   const [pair, setPair] = useState<PairResponse | null>(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//     return () => unsubscribe();
//   }, []);

//   const fetchPair = async () => {
//     // Example static data — replace with GenAI later
//     const fake: PairResponse = {
//       theme: "Cutest Pokémon",
//       pokemon: ["pikachu", "eevee"],
//     };
//     setPair(fake);
//   };

//   const handleVote = async (choice: string) => {
//     if (!pair || !user) return;
//     await addDoc(collection(db, "votes"), {
//       theme: pair.theme,
//       choice,
//       userId: user.uid,
//       timestamp: serverTimestamp(),
//     });
//     fetchPair();
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Pokémon Ranking WebApp</h1>
//       <AuthControls user={user} />

//       {user && !pair && (
//         <button
//           onClick={fetchPair}
//           className="px-4 py-2 bg-blue-600 text-white rounded"
//         >
//           Start Ranking
//         </button>
//       )}

//       {pair && (
//         <div>
//           <h2 className="text-xl font-semibold mb-2">{pair.theme}</h2>
//           <div className="flex gap-4">
//             {pair.pokemon.map((name) => (
//               <PokemonCard
//                 key={name}
//                 name={name}
//                 onVote={() => handleVote(name)}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//     <StatsPreview theme={currentTheme} />
//     </div>
//   );
// }

// export default App;


































// import { useState, useEffect } from "react";
// import StatsPreview from "./components/StatsPreview";

// interface Pair {
//   theme: string;
//   pokemon: string[];
// }

// function App() {
//   const [pair, setPair] = useState<Pair | null>(null);

//   // Fetch generated Pokémon pair
//   const fetchPair = async () => {
//     try {
//       const res = await fetch("http://localhost:8000/api/generate_pair");
//       const data = await res.json();
//       setPair(data);
//     } catch (err) {
//       console.error("Failed to fetch pair:", err);
//     }
//   };

//   useEffect(() => {
//     fetchPair();
//   }, []);

//   if (!pair) return <div className="p-4">Loading pair...</div>;

//   return (
//     <div className="p-4 max-w-xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Pokémon Ranking WebApp</h1>
//       <h2 className="text-xl mb-2">Theme: {pair.theme}</h2>
//       <p className="mb-4">Pokémon: {pair.pokemon.join(", ")}</p>

//       <StatsPreview theme={pair.theme} pokemonList={pair.pokemon} />

//       <button
//         className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
//         onClick={fetchPair}
//       >
//         Next Pair
//       </button>
//     </div>
//   );
// }

// export default App;














import { useState, useEffect } from "react";
import StatsPreview from "./components/StatsPreview";

function App() {
  const [pair, setPair] = useState(null);

  const fetchPair = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/generate_pair");
      const data = await res.json();
      setPair(data);
    } catch (err) {
      console.error("Failed to fetch pair:", err);
    }
  };

  useEffect(() => {
    fetchPair();
  }, []);

  if (!pair) return <div className="p-4">Loading pair...</div>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Pokémon Ranking WebApp</h1>
      <h2 className="text-xl mb-2">Theme: {pair.theme}</h2>
      <p className="mb-4">Pokémon: {pair.pokemon.join(", ")}</p>

      <StatsPreview theme={pair.theme} pokemonList={pair.pokemon} />

      <button
        className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
        onClick={fetchPair}
      >
        Next Pair
      </button>
      <div className="position: fixed z-index: 9999 bottom: 1.5rem right: 1.5rem">
        
      </div>
    </div>
  );
}

export default App;
