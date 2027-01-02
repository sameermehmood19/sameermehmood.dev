import Dashboard from "../components/dashboard";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Background from "../components/background";
import Projects from "./projects";
import "../styles/landing.css";

import Finanace1 from "./finance1";
import Finanace2 from "./finance2";
import Finanace3 from "./finance3";

export default function Landing() {
  return(
    <div className="w-full bg-[linear-gradient(90deg,white_50%,black_50%)]">
      <div className="h-screen flex flex-col bg-[linear-gradient(90deg,white_50%,black_50%)]">
        <Background/>
        <Navbar/>
        <Dashboard/>
        <Footer/>
      </div>
      <Projects/>
      <Finanace1/>
      <Finanace2/>
      <Finanace3/>
    </div>
  );
}