// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";


// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>
// );



















































// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );













import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import './index.css'
import Leaderboard from "./pages/Leaderboard";
import Dashboard from "./pages/Dashboard";
import Pokedex from "./pages/Pokedex";
import PokeScan from "./pages/pokescan";
import PublicChat from "./pages/chat";
import ArtGallery from "./pages/Art";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/vote" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leader" element={<Leaderboard />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/dex" element={<Pokedex />} />
        <Route path="/scan" element={<PokeScan />} />
        <Route path="/chat" element={<PublicChat />} />
        <Route path="/art" element={<ArtGallery />} />

      </Routes>
    </BrowserRouter>
    
  </React.StrictMode>

);
