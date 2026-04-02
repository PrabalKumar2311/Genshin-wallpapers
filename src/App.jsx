import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import Masonry from "./components/Masonry";

import Home from "./pages/Home";
import Liked from "./pages/Liked";
import Downloads from "./pages/Downloads";
import Regions from "./components/Regions";
// import History from "./pages/History";

import { useEffect, useState, useLayoutEffect } from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const [wallpapers, setWallpapers] = useState([]);

  useEffect(() => {
    async function fetchWallpapers() {
      const res = await fetch("http://localhost:3000/wallpapers");
      const data = await res.json();
      setWallpapers(data);
    }
    fetchWallpapers();
  }, []);

  return (
    <div className="flex bg-(--bg) text-(--text) min-h-screen transition-colors duration-500">
      {/* <img src="./public"/> */}

      <Sidebar mode={mode} setMode={setMode} />

      <div className="flex-1">
        <Navbar mode={mode} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Regions/>
                <Masonry images={wallpapers} setWallpapers={setWallpapers} />
              </>
            }
          />
          <Route path="/liked" element={<Liked />} />
          <Route path="/downloads" element={<Downloads />} />
          {/* <Route path="/history" element={<History />} /> */}
        </Routes>

      </div>
    </div>
  );
}

export default App;