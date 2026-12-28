import Dashboard from "../index_page/dashboard";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";
import Background from "../background/background";
import "./landing.css";

export default function Landing() {
  return(

    <div className="h-screen flex flex-col bg-[linear-gradient(90deg,white_50%,black_50%)]">
      <Background/>
      <Navbar/>
      <Dashboard/>
      <Footer/>
    </div>
  );
}