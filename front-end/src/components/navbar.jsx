import { Link } from "react-router";
import "../styles/navbar.css";

export default function Navbar () {
    return(
        <div className="w-full flex justify-between nav-height fixed text-white mix-blend-difference z-50" >
            <div id="logo" className="text flex items-center">
                <span className="z-20 cursor-pointer">
                    <Link to="/">Sameer Rajput</Link>
                </span>
            </div>
            <div className="flex mix-blend-difference text-white nav-width">
                <ul className="flex w-full justify-evenly items-center list-none">
                    <li className="key">
                        <Link to="/home">Home</Link>
                    </li>
                    <li className="key">
                        <Link to="/about">About</Link>
                    </li>
                    <li className="key">
                        <Link to="/resume">Resume</Link>
                    </li>
                    <li className="key">
                        <Link to="/histyl" className="flex">HIS <div className="bg-white"><text className="text-black">TYL</text></div></Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}