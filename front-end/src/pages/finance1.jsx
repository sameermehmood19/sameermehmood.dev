export default function Finanace1 () {
    return (
        <div className="h-dvh w-full flex flex-col items-center justify-center gap-5 text-white mt ">

            {/* heading */}
            <p className="mix-blend-difference text-[50px] kodchasan">FINANCE APP - EXPENSE TRACKER APP</p>

            {/* main component */}
            <div className="bg-[#EA5B5F] h-[70%] w-[80%] flex items-center justify-center gap-2">
                <div className="left-mobile w-[30%] h-full flex flex-col justify-start items-end">
                    <img className="w-[55%] rounded-2xl" src="/phone1.png" alt="finance" />
                </div>
                <div className="right-mobile w-[30%] h-full flex flex-col justify-end items-start">
                    <img className="w-[55%] rounded-2xl" src="/phone2.png" alt="finance app" />
                </div>
            </div>
        </div>
    )
}