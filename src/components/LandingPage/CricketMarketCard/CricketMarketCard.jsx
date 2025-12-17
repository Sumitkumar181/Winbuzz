import { FaPlus } from "react-icons/fa";
import cricket_ball from "../../../assets/Images/cricket_ball.png"
import tv from "../../../assets/Images/tv.svg";


const odds = [
    { bg: "#f8d0ce", value: "190", odd: "2.94" },
    { bg: "#a5d9fe", value: "190", odd: "2.94" },
    { bg: "#f8d0ce", value: "190", odd: "2.94" },
    { bg: "#a5d9fe", value: "190", odd: "2.94" },
    { bg: "#f8d0ce", value: "190", odd: "2.94" },
    { bg: "#a5d9fe", value: "190", odd: "2.94" },
];

const markets = Array.from({ length: 10 });

export default function CricketMarketCard({gameName}) {
    return (
        <div className="rounded-xl overflow-hidden font-lato">

           
            <div className="h-[35px] flex w-full">

                
                <div className="flex-1 px-2 flex items-center justify-between
          bg-gradient-to-r from-california-gold via-kawaii-yellow/90 to-gold">

                    <div className="flex items-center gap-1">
                        <img src={cricket_ball} className="w-4 h-4" />
                        <h3 className="text-xs text-white font-semibold uppercase">
                            {gameName}
                        </h3>
                    </div>

                    <div className="flex gap-1">
                        {["Live", "Virtual", "Premium"].map((item) => (
                            <button
                                key={item}
                                className="h-[27px] px-2 border-[1.5px] border-[#a89437] rounded-full text-xs font-medium uppercase inline-flex items-center gap-1 hover:text-white hover:border-white transition"
                            >
                                <FaPlus />
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                
                <div className="flex-1 bg-[#333] text-white flex items-center justify-around">
                    {["1", "X", "2"].map((v) => (
                        <p key={v} className="font-medium text-sm">{v}</p>
                    ))}
                </div>
            </div>

           
            <div className="px-1 pt-1 pb-2.5 space-y-[2px]">
                {markets.map((_, i) => (
                    <MarketRow key={i} />
                ))}
            </div>

        </div>
    );
}





function MarketRow() {
    return (
        <div className="px-1.5 py-1 border-s-4 border-s-white
      hover:border-s-[#b9aa66]
      border-b-2 border-b-[#e5e5e5]
      bg-[#f8f9fa] flex gap-2.5 md:flex-row flex-col">

            {/* LEFT INFO */}
            <div className="md:w-1/2 flex justify-between items-center py-1">
                <div className="ps-2.5">
                    <p className="text-[9px] text-[#333]">
                        03/02/2025 13:00
                    </p>
                    <h6 className="text-[10px] font-semibold text-[#333]">
                        South Africa U-19 v England U-19
                    </h6>
                </div>

                <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-600 animate-flash" />
                    <img src={tv} className="h-5 w-5" />
                    <Badge text="F" />
                    <Badge text="BM" />
                </div>
            </div>

            {/* ODDS */}
            <div className="md:w-1/2 grid grid-cols-6 gap-1">
                {odds.map((item, i) => (
                    <OddsCell key={i} {...item} />
                ))}
            </div>
        </div>
    );
}



const Badge = ({ text }) => (
    <span className="text-[10px] w-[30px]
    bg-[#a08f45] rounded-full text-black
    font-semibold inline-flex items-center justify-center">
        {text}
    </span>
);


const OddsCell = ({ bg, value, odd }) => (
    <div
        style={{ backgroundColor: bg }}
        className="rounded-md flex flex-col items-center justify-center"
    >
        <p className="text-[9px] font-semibold text-black py-1.5 md:py-0">
            {value}
        </p>
        <p className="text-[12px] font-lato hidden md:block">
            {odd}
        </p>
    </div>
);
