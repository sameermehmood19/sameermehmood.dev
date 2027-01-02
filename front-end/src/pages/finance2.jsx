import "../styles/mt.css";

export default function Finanace2 () {
    return (
        <div className="h-dvh w-full flex flex-col items-center justify-center text-white gap-4">


            {/* heading */}
            <p className="mix-blend-difference text-[50px] kodchasan">FINANCE APP - EXPENSE TRACKER APP</p>

            {/* main component */}
            <div className=" h-[65%] w-[80%] flex items-center justify-center gap-2">


                {/* left section */}
                <div className="w-[25%] mt h-full flex flex-col">
                    <img className="w-[52%] rounded-2xl" src="/phone3.png" alt="" />
                </div>
                <div className="middle-sec-f2 w-[50%] h-full">


                    {/* mid-top text */}
                    <div className="h-1/3">
                        <p className="mix-blend-difference kodchasan text-center">The Finance App has developed a groundbreaking problem-solving framework that 
                            not only allows individuals to effortlessly monitor and manage their expenses 
                            but also empowers them to devise a comprehensive financial strategy to effectively 
                            save money, thereby enhancing their overall financial well-being and stability.</p>
                    </div>


                    {/* mid-bottom */}
                    <div className="h-1/2 w-full flex">


                        {/* bottom-left */}
                        <div className="h-full w-1/2">
                            <img className="w-[55%] rounded-2xl" src="/phone4.png" alt="photo4" />
                        </div>


                        {/* bottom-right */}
                        <div className="w-1/2 flex flex-col items-end">
                            <img className="w-[55%] rounded-2xl" src="/phone5.png" alt="photo5" />
                        </div>
                    </div>
                </div>


                {/* right section */}
                <div className="w-[25%] h-full flex flex-col items-end mt">
                    <img className="w-[52%] rounded-2xl" src="/phone6.png" alt="" />
                </div>
            </div>
        </div>
    )
}