import Navbar from "../components/navbar";

export default function Resume () {
    return (
        <div className="bg-black h-screen w-full">
            <Navbar/>
            <p className="flex items-center justify-center  h-screen w-full">
                <div className="border-2 border-double border-amber-50 h-[480px] w-[1200px] flex flex-col items-center justify-center ">
                    <p className="pro-font text-white text-6xl">Something is taking shape.</p>
                    <p className="text-white text-2xl">This page is currently being crafted. New things are on the way.</p>
                </div>
            </p>
        </div>
    )
}