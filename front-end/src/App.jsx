import Projects from "./projects/projects";
import Landing from "./Landing/landing";
import "./App.css";

export default function App() {
  return(

    <div className="bg-black w-full">
      <Landing/>
      <Projects/>
    </div>
  );
}