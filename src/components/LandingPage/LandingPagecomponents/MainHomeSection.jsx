import cricket from "../../../assets/Images/cricket.svg";
import football from "../../../assets/Images/football.svg";
import tennis from "../../../assets/Images/tennis.svg";
import politics from "../../../assets/Images/polities.svg";
import casino from "../../../assets/Images/casino.svg";
import sportsbook from "../../../assets/Images/sportbook.svg";
import horse from "../../../assets/Images/horseracing.svg";
import greyhound from "../../../assets/Images/greyroundracing.svg";
import binary from "../../../assets/Images/binary.svg";
import hockey from "../../../assets/Images/hockey.svg";
import Mixed from "../../../assets/Images/mixed.svg"
import darts from "../../../assets/Images/darts.svg"
import rugby from "../../../assets/Images/rugby.svg"
import kabaddi from "../../../assets/Images/kabbddi.svg";
import basketball from "../../../assets/Images/basketball.svg";
import baseball from "../../../assets/Images/baseball.svg";
import tableTennis from "../../../assets/Images/tabletannies.svg";
import volleyball from "../../../assets/Images/volleyball.svg";
import { IoIosArrowForward } from "react-icons/io";
import inplayico from "../../../assets/Images/inplayico.png";
import tv from "../../../assets/Images/tv.svg"
import cricket_ball from "../../../assets/Images/cricket_ball.png"
import { FaPlus } from "react-icons/fa6";



import avaitor from "../../../assets/Images/GifImage/avaitor.gif";
import mines from "../../../assets/Images/GifImage/mines.gif";
import chicken from "../../../assets/Images/GifImage/chicken.gif";
import live_prediction from "../../../assets/Images/GifImage/live_prediction.gif";

import baccrat from "../../../assets/Images/GifImage/baccrat.webp";
import routtle from "../../../assets/Images/GifImage/routtle.webp";
import black_jack from "../../../assets/Images/GifImage/black_jack.webp";
import teenpatti from "../../../assets/Images/GifImage/teenpatti.webp";
import CricketMarketCard from "../CricketMarketCard/CricketMarketCard";

import roulette from "../../../assets/Images/roulette.webp";
import lucky7 from "../../../assets/Images/lucky7.webp";
import sicbo from "../../../assets/Images/sicbo.webp";
import andarbahar from "../../../assets/Images/andar-bahar.webp";
import mac88 from "../../../assets/Images/mac88.webp";
import omac88 from "../../../assets/Images/omac88.webp"
import macexcite from "../../../assets/Images/mac_excite.webp"
import turbogame from "../../../assets/Images/turbogame.webp"
import spribe from "../../../assets/Images/spribe.webp"



import CasinoJokerBet from "../../../assets/Images/CasinoJokerBet.webp";
import casinoFruitRace1 from "../../../assets/Images/casinoFruitRace1.webp"
import blackJackCasinoGame from "../../../assets/Images/blackJackCasinoGame.webp"
import wheelBetCasinoNew from "../../../assets/Images/CasinoJokerBet.webp"
import casinoPoker from "../../../assets/Images/casinoPoker.webp"
import casinoBetNumber from "../../../assets/Images/casinoBetNumber.webp"





const gifCard = [
    {
        id: 1,
        img: avaitor,
        name: "Aviator",
        category: "crash"
    },
    {
        id: 2,
        img: mines,
        name: "Mines",
        category: "puzzle"
    },
    {
        id: 3,
        img: chicken,
        name: "Chicken",
        category: "arcade"
    },
    {
        id: 4,
        img: live_prediction,
        name: "Live Prediction",
        category: "prediction"
    },
    {
        id: 5,
        img: baccrat,
        name: "Baccarat",
        category: "card"
    },
    {
        id: 6,
        img: routtle,
        name: "Roulette",
        category: "casino"
    },
    {
        id: 7,
        img: black_jack,
        name: "Black Jack",
        category: "card"
    },
    {
        id: 8,
        img: teenpatti,
        name: "Teen Patti",
        category: "card"
    }
];




const categories = [
    { name: "Cricket", icon: cricket },
    { name: "Football", icon: football },
    { name: "Tennis", icon: tennis },
    { name: "Politics", icon: politics },
    { name: "Casino", icon: casino },
    { name: "Sports Book", icon: sportsbook },
    { name: "Horse Racing", icon: horse },
    { name: "Greyhound Racing", icon: greyhound },
    { name: "Binary", icon: binary },
    { name: "Kabaddi", icon: kabaddi },
    { name: "Basketball", icon: basketball },
    { name: "Baseball", icon: baseball },
    { name: "Table Tennis", icon: tableTennis },
    { name: "Volleyball", icon: volleyball },
];






export default function Dashboard({gameName}) {
    return (
        <div className="flex flex-col lg:flex-row bg-gray-100 min-h-screen font-lato">

            <aside
                className="
    w-full lg:w-56
    bg-white shadow-2xl
    border-b lg:border-b-0 lg:border-r border-gray-300
    px-2
  "
            >
                {/* CATEGORY LIST */}
                <div
                    className="
      flex lg:flex-col
      gap-2
      overflow-x-auto lg:overflow-x-visible
      scrollbar-thin
      scrollbar-thumb-gray-300 scrollbar-track-transparent
      py-2
    "
                >
                    {categories.map((item, index) => (
                        <div
                            key={index}
                            className="
          group
          flex items-center justify-center lg:justify-between
          gap-2
          min-w-[120px] lg:min-w-full
          border lg:border-b border-[#efefef]
          rounded lg:rounded-none
          px-3 py-2
          cursor-pointer
          transition-all duration-300
          hover:bg-[#efefef]
        "
                        >
                            {/* ICON + NAME */}
                            <div className="flex items-center gap-2">
                                <img
                                    src={item.icon}
                                    alt={item.name}
                                    className="w-5 h-5 object-contain"
                                />
                                <span className="text-xs md:text-sm font-semibold capitalize whitespace-nowrap">
                                    {item.name}
                                </span>
                            </div>

                            {/* ARROW → only desktop */}
                            <IoIosArrowForward className="hidden lg:block text-gray-300" />
                        </div>
                    ))}
                </div>

                {/* BOTTOM TEXT → hide on mobile */}
                <p className="hidden lg:flex text-sm py-2 px-4 items-center">
                    Get Instant ID on whatsapp
                </p>
            </aside>


            <div className="flex-1 flex flex-col">
                <div className="flex flex-col xl:flex-row">
                    <main className="flex-1 px-2 sm:px-3 py-2">

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 mb-4">
                            {gifCard.map((game, i) => (
                                <div
                                    key={i}
                                    className=" rounded-lg flex items-center justify-center text-white font-bold text-xl"
                                >
                                    <img src={game.img} alt={game.name} className="h-full w-full object-contain" />
                                </div>
                            )
                            )}
                        </div>


                        <div className="flex items-center gap-2 mb-2">
                            <img src={inplayico} alt="" className=" h-5 w-5  object-contain" />
                            <span className=" text-dark-charcoal font-bold text-sm font-lato  py-1 rounded-full">
                                INPLAY
                            </span>
                        </div>
                        <CricketMarketCard gameName="Cricket" />
                        <CricketMarketCard gameName="Tennis" />
                        <CricketMarketCard gameName="Football" />
                    </main>

                    <aside className="w-full xl:w-8 p-3">
                        <div className=" rounded shadow mb-4 p-3 ">
                            <div>
                                <div className="bg-gradient-to-r from-california-gold via-kawaii-yellow/90 to-gold py-1 px-2">
                                    <h3 className="font-medium text-sm text-white ">Play Games</h3>
                                </div>
                            </div>


                            <div className="h-60 sm:h-72
    w-full bg-white rounded
    overflow-y-auto
    scrollbar-thin scrollbar-thumb-orange-700 scrollbar-track-orange-300">

                                <div className="flex flex-col items-center gap-3 py-3">
                                    <img src={roulette} alt="roulette" className="w-full object-contain" />
                                    <img src={lucky7} alt="lucky7" className="w-full object-contain" />
                                    <img src={sicbo} alt="sicbo" className="w-full object-contain" />
                                    <img src={andarbahar} alt="andarbahar" className="w-full object-contain" />
                                </div>

                            </div>
                        </div>


                        <div className="bg-white rounded shadow p-3">
                            <h3 className="font-semibold mb-2">Play Games</h3>


                            <div
                                className="h-64 sm:h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
                            >
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="h-20 bg-white rounded">
                                        <img src={mac88} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                    <div className="h-20 bg-white rounded">
                                        <img src={omac88} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                    <div className="h-20 bg-white rounded">
                                        <img src={macexcite} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                    <div className="h-20 bg-white rounded">
                                        <img src={turbogame} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                    <div className="h-20 bg-white rounded">
                                        <img src={spribe} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                    <div className="h-20 bg-white rounded">
                                        <img src={mac88} alt="mac88" className="h-full w-full object-contain" />
                                    </div>
                                </div>
                            </div>
                        </div>


                    </aside>

                </div>
                <section className="bg-white mt-3 p-3 sm:p-4 shadow">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        {/* CARD 1 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={CasinoJokerBet}
                                alt="Casino Joker Bet"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* CARD 2 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={casinoFruitRace1}
                                alt="Casino Fruit Race"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* CARD 3 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={blackJackCasinoGame}
                                alt="Black Jack Casino"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* CARD 4 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={wheelBetCasinoNew}
                                alt="Wheel Bet Casino"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* CARD 5 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={casinoPoker}
                                alt="Casino Poker"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* CARD 6 */}
                        <div className="group relative h-72 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img
                                src={casinoBetNumber}
                                alt="Casino Bet Number"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    className="relative px-7 py-2 bg-yellow-500 text-black font-semibold
    skew-x-[-12deg]  overflow-hidden
    translate-y-6 group-hover:translate-y-0
    transition-all duration-500"
                                >
                                    <span className="block skew-x-[12deg]">
                                        Play Now
                                    </span>
                                </button>
                            </div>
                        </div>

                    </div>
                </section>


            </div>
            

          




           


        </div>
    );
}
