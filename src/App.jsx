import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Gallery from "./components/pokemon/Gallery";
import NavBar from "./components/NavBar";
import VideoContainer from "./components/VideoContainer";
import Footer from "./components/Footer";
import About from "./components/About";
import Game from "./components/pokemon/Game";
import Snake from "./components/snake/Snake";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <VideoContainer />
      <div className="page-container">
        <NavBar />
        <div className="container-fluid tm-content-container">
          <ul className="cd-hero-slider mb-0 py-5">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/game" element={<Game />} />
              <Route path="/snake" element={<Snake />} />
            </Routes>
          </ul>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
