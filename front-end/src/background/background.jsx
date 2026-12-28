import "./background.css";
import Profile from "D:/Portfolio/front-end/public/image 8.svg";

export default function Background () {
    return (
        <div className="absolute h-full w-full flex items-end justify-center">
            <img className="z-10 size-10/13" src={Profile} alt="..." />
        </div>
    )
}