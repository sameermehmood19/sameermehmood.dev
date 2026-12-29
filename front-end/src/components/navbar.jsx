import "../styles/navbar.css";
import Home from "../pages/home";
import About from "../pages/about";
import Resume from "../pages/resume";
import Histyl from "../pages/histyl";

export default function Navbar () {
    return(
        <div className="w-full flex justify-between nav-height fixed text-white mix-blend-difference z-50" >
            <div id="logo" className="text flex items-center">
                <text className="z-20 cursor-pointer">Sameer Rajput</text>
            </div>
            <div className="flex mix-blend-difference text-white nav-width">
                <ul className="flex w-full justify-evenly items-center list-none">
                    <li className="key">Home</li>
                    <li className="key">About</li>
                    <li className="key">Resume</li>
                    <li className="key flex">HIS <div className="bg-white"><text className="text-black">TYL</text></div></li>
                </ul>
            </div>
        </div>
    );
}