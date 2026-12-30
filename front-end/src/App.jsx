import { BrowserRouter, Routes, Route } from "react-router";
import Landing from "./pages/landing";
import Home from "./pages/home";
import About from "./pages/about";
import Resume from "./pages/resume";
import Histyl from "./pages/histyl";

import "./App.css";

export default function App() {
  return(

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/resume" element={<Resume/>}/>
        <Route path="/histyl" element={<Histyl/>}/>        
      </Routes>
    </BrowserRouter>
  );
}