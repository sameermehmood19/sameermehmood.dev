import Dashboard from "../components/dashboard";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Background from "../components/background";
import Projects from "./projects";
import "../styles/landing.css";

export default function Landing() {
  return(
    <div className="bg-black w-full">
      <div className="h-screen flex flex-col bg-[linear-gradient(90deg,white_50%,black_50%)]">
        <Background/>
        <Navbar/>
        <Dashboard/>
        <Footer/>
      </div>
      <Projects/>
    </div>
  );
}