// import { useEffect, useState } from "react";
// import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
// import { db } from "../firebase";

// export default function StatsPreview() {
//   const [top, setTop] = useState<Array<{ name: string; wins: number }>>([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const load = async () => {
//       setLoading(true);
//       try {
//         const q = query(collection(db, "votes"), orderBy("ts", "desc"), limit(200));
//         const snap = await getDocs(q);
//         const counts: Record<string, number> = {};
//         snap.forEach((doc) => {
//           const data = doc.data() as any;
//           const winner = data.winner as string | undefined;
//           if (winner) counts[winner] = (counts[winner] || 0) + 1;
//         });
//         const arr = Object.entries(counts)
//           .map(([name, wins]) => ({ name, wins }))
//           .sort((a, b) => b.wins - a.wins)
//           .slice(0, 10);
//         setTop(arr);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   return (
//     <div>
//       <h3>Recent Top Pokémon</h3>
//       {loading ? (
//         <div>Loading...</div>
//       ) : (
//         <ol>
//           {top.map((t) => (
//             <li key={t.name}>
//               {t.name} — {t.wins} votes
//             </li>
//           ))}
//         </ol>
//       )}
//     </div>
//   );
// }











































// import { useEffect, useState } from "react";

// interface StatsPreviewProps {
//   theme: string;
// }

// function StatsPreview({ theme }: StatsPreviewProps) {
//   const [votes, setVotes] = useState<Record<string, number>>({});
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!theme) return;

//     const fetchVotes = async () => {
//       setLoading(true);
//       try {
//         const response = await fetch(
//           `http://localhost:8000/api/votes?theme=${encodeURIComponent(theme)}`
//         );

//         // Only parse JSON once
//         const data = await response.json();

//         console.log("Fetched votes:", data);
//         setVotes(data);
//       } catch (error) {
//         console.error("Error fetching votes:", error);
//         setVotes({});
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchVotes();
//   }, [theme]);

//   if (!theme) return null;

//   return (
//     <div className="mt-6 p-4 border rounded">
//       <h3 className="text-lg font-semibold">Stats for "{theme}"</h3>
//       {loading ? (
//         <p className="text-gray-600 text-sm">Loading stats...</p>
//       ) : Object.keys(votes).length === 0 ? (
//         <p className="text-gray-600 text-sm">No votes yet.</p>
//       ) : (
//         <ul className="text-gray-800 text-sm mt-2">
//           {Object.entries(votes).map(([pokemon, count]) => (
//             <li key={pokemon}>
//               {pokemon}: {count} vote{count > 1 ? "s" : ""}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default StatsPreview;





























// import { useEffect, useState } from "react";

// interface StatsPreviewProps {
//   theme: string;
//   pokemonList: string[];
// }

// interface Votes {
//   [pokemon: string]: number;
// }

// function StatsPreview({ theme, pokemonList }: StatsPreviewProps) {
//   const [votes, setVotes] = useState<Votes>({});

//   // Fetch votes for this theme
//   const fetchVotes = async () => {
//     try {
//       const res = await fetch(`http://localhost:8000/api/votes?theme=${encodeURIComponent(theme)}`);
//       const data = await res.json();
//       setVotes(data);
//     } catch (err) {
//       console.error("Failed to fetch votes:", err);
//     }
//   };

//   useEffect(() => {
//     fetchVotes();
//   }, [theme]);

//   // Handle voting
//   const vote = async (pokemon: string) => {
//     try {
//       await fetch("http://localhost:8000/api/vote", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ theme, pokemon }),
//       });
//       fetchVotes(); // Refresh votes after voting
//     } catch (err) {
//       console.error("Vote failed:", err);
//     }
//   };

//   return (
//     <div className="mt-6 p-4 border rounded">
//       <h3 className="text-lg font-semibold mb-2">Vote & Stats</h3>
//       {pokemonList.map((p) => (
//         <div key={p} className="flex items-center justify-between mb-2">
//           <span>{p}</span>
//           <div>
//             <button
//               className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
//               onClick={() => vote(p)}
//             >
//               Vote
//             </button>
//             <span>{votes[p] || 0} votes</span>
//           </div>
//         </div>
//       ))}
//       {pokemonList.length === 0 && <p>No votes yet.</p>}
//     </div>
//   );
// }

// export default StatsPreview;



























// import { useEffect, useState } from "react";

// function StatsPreview({ theme, pokemonList }) {
//   const [votes, setVotes] = useState({});

//   const fetchVotes = async () => {
//     try {
//       const res = await fetch(
//         `http://localhost:8000/api/votes?theme=${encodeURIComponent(theme)}`
//       );
//       const data = await res.json();
//       setVotes(data);
//     } catch (err) {
//       console.error("Failed to fetch votes:", err);
//     }
//   };

//   useEffect(() => {
//     fetchVotes();
//   }, [theme]);

//   const vote = async (pokemon) => {
//     try {
//       await fetch("http://localhost:8000/api/vote", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ theme, pokemon }),
//       });
//       fetchVotes();
//     } catch (err) {
//       console.error("Vote failed:", err);
//     }
//   };

//   return (
//     <div className="mt-6 p-4 border rounded">
//       <h3 className="text-lg font-semibold mb-2">Vote & Stats</h3>
//       {pokemonList.map((p) => (
//         <div key={p} className="flex items-center justify-between mb-2">
//           <span>{p}</span>
//           <div>
//             <button
//               className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
//               onClick={() => vote(p)}
//             >
//               Vote
//             </button>
//             <span>{votes[p] || 0} votes</span>
//           </div>
//         </div>
//       ))}
//       {pokemonList.length === 0 && <p>No votes yet.</p>}
//     </div>
//   );
// }

// export default StatsPreview;






import { useEffect, useState } from "react";
import { auth } from "../firebase"; // 👈 make sure you have this

function StatsPreview({ theme, pokemonList }) {
  const [votes, setVotes] = useState({});

  const fetchVotes = async () => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/votes?theme=${encodeURIComponent(theme)}`
      );
      const data = await res.json();
      setVotes(data);
    } catch (err) {
      console.error("Failed to fetch votes:", err);
    }
  };

  useEffect(() => {
    fetchVotes();
  }, [theme]);

  const vote = async (pokemon) => {
    try {
      const userId = auth.currentUser?.uid; // 👈 user ID
      if (!userId) {
        alert("You must be logged in to vote!");
        return;
      }

      await fetch("http://localhost:8000/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, pokemon, user_id: userId }),
      });

      fetchVotes();
    } catch (err) {
      console.error("Vote failed:", err);
    }
  };

  return (
    <div className="mt-6 p-4 border rounded">
      <h3 className="text-lg font-semibold mb-2">Vote & Stats</h3>
      {pokemonList.map((p) => (
        <div key={p} className="flex items-center justify-between mb-2">
          <span>{p}</span>
          <div>
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
              onClick={() => vote(p)}
            >
              Vote
            </button>
            <span>{votes[p] || 0} votes</span>
          </div>
        </div>
      ))}
      {pokemonList.length === 0 && <p>No votes yet.</p>}
    </div>
  );
}

export default StatsPreview;
