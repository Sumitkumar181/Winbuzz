import React from 'react'
import { useState } from "react";
import { HiMenu } from "react-icons/hi";
import { Link } from "react-router-dom";

import logo from "../../assets/Logo/winbuzz.png"
import { RxCross2 } from "react-icons/rx";


const games = [
    "cricket", "football", "tennis", "politics",
    "basketball", "volleyball", "hockey", "badminton", "golf",
    "baseball", "rugby", "table tennis", "swimming", "chess",
    "checkers", "backgammon", "poker", "bridge",
    "mahjong", "scrabble", "monopoly", "sudoku", "crossword",
    "carrom", "ludo", "snakes and ladders", "darts", "pool",
    "billiards", "bowling", "ping pong"
];


export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    
    const closeMenu = () => {
        setIsMenuOpen(false);
    }

    return (
        <div className='pt-6 bg-black  top-0 z-50'> 
            <nav className="bg-gradient-to-r from-california-gold via-kawaii-yellow/90 to-gold">
                <div className='flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8'> 

                  
                    <Link to="" className="h-8 w-28 sm:w-40">
                        <img src={logo} alt="logo" className="h-full w-full object-contain" />
                    </Link>

                   
                    <div className="hidden md:flex items-center gap-2 lg:gap-2">
                        <button className="py-1 px-4 rounded-full font-lato uppercase text-sm lg:text-sm font-bold border border-light-white text-black hover:bg-light-white transition-colors duration-300 cursor-pointer hover:opacity-90">
                            Rules
                        </button>

                       
                        <div className="flex items-center border border-light-white gap-1 rounded-full px-4 py-1 w-48">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 text-gold"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
                            </svg>

                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full outline-none placeholder:text-sm text-gray-700 placeholder-gray-600 bg-transparent"
                            />
                        </div>

                       
                        <button className="py-1 px-4 rounded-full font-lato uppercase text-sm lg:text-sm font-bold border border-light-white text-light-white hover:text-gold hover:bg-light-white transition-colors duration-300 cursor-pointer hover:opacity-90">
                            Login
                        </button>

                        <button className="py-1 px-4 rounded-full uppercase font-lato font-bold text-sm lg:text-sm border border-light-white text-light-white hover:text-gold hover:bg-light-white transition-colors duration-300 cursor-pointer hover:opacity-90">
                            Register
                        </button>
                    </div>

                   
                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-black text-2xl p-1">
                            {isMenuOpen ? <RxCross2 /> : <HiMenu />}
                        </button>
                    </div>

                </div>
            </nav>

          
            <div className={`md:hidden fixed top-0 left-0 w-64 h-full bg-black/95 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
                } z-40 p-6`}>
               
                <div className="flex justify-end mb-8">
                    <button onClick={closeMenu} className="text-gold text-2xl p-1">
                        <RxCross2 />
                    </button>
                </div>

                
                <div className="flex flex-col space-y-4">
                    <Link to="/" onClick={closeMenu} className="text-white hover:text-gold uppercase font-lato font-bold">
                        Home
                    </Link>
                    <button onClick={closeMenu} className="w-full py-2 rounded-full font-lato uppercase text-sm font-bold border border-light-white text-white hover:bg-light-white hover:text-black transition-colors duration-300">
                        Rules
                    </button>
                    <button onClick={closeMenu} className="w-full py-2 rounded-full font-lato uppercase text-sm font-bold border border-light-white text-white hover:bg-light-white hover:text-black transition-colors duration-300">
                        Login
                    </button>
                    <button onClick={closeMenu} className="w-full py-2 rounded-full uppercase font-lato font-bold text-sm border border-gold bg-gold text-black hover:opacity-90 transition-opacity duration-300">
                        Register
                    </button>

                    
                    <div className="flex items-center border border-light-white gap-1 rounded-full px-4 py-2 mt-4">
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-gold flex-shrink-0"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Search games..."
                            className="w-full outline-none placeholder:text-sm text-white placeholder-gray-400 bg-transparent"
                        />
                    </div>
                </div>
            </div>

            
            {isMenuOpen && (
                <div
                    onClick={closeMenu}
                    className="fixed inset-0 bg-black/50 md:hidden z-30"
                ></div>
            )}

           
            <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap py-1 px-4 scrollbar-hide">
                {games.map((game, index) => (
                    <div key={game} className="flex items-center gap-4">
                        <span className="uppercase text-[12px] font-bold font-lato text-white hover:text-gold transition-colors duration-300 cursor-pointer">
                            {game}
                        </span>
                        
                        {index !== games.length - 1 && (
                            <span className="h-1 w-1 bg-gold rounded-full flex-shrink-0"></span>
                        )}
                    </div>
                ))}
            </div>
            

           
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none; /* IE and Edge */
                    scrollbar-width: none; /* Firefox */
                }
            `}</style>
        </div>
    )
}