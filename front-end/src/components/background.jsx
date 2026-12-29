import "../styles/background.css";

export default function Background() {
    return (
        <div className="absolute h-full w-full flex items-end justify-center">
            <img
                className="z-10 size-10/13"
                src="/image%208.svg"
                alt="Profile"
            />
        </div>
    );
}