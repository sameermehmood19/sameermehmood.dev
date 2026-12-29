import Projects from "./pages/projects";
import Landing from "./pages/landing";

import "./App.css";

export default function App() {
  return(

    <div className="bg-black w-full">
      <Landing/>
      <Projects/>
    </div>
  );
}