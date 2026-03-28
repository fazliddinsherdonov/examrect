import React from 'react';
import HomeHero from '../assets/HomeHero.png'

const Hero = () => {
    return (
        <section className="relative w-full h-175 flex items-center font-['Inter']">

            <div className="absolute inset-0 z-0">
                <img
                    src={HomeHero}
                    alt="Featured Post"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="w-290 mt-30 absolute inset-0 z-0 px-20">
                <div>
                    <p className="text-[#FFFF] uppercase tracking-[3px] font-semibold text-[16px] mb-6">
                        Posted on <span className="font-black">startup</span>
                    </p>

                    <h1 className="text-white text-[56px] font-bold leading-16 mb-6">
                        Step-by-step guide to choosing great font pairs
                    </h1>

                    <div className="flex items-center gap-2 text-[#FFFF] text-[16px] mb-6">
                        <span>By</span>
                        <span className="text-[#FFD050]  cursor-pointer transition">James West</span>
                        <span className="mx-2">|</span>
                        <span>May 23, 2022</span>
                    </div>

                    <p className="text-[#FFFFFF] text-[16px]  mb-8 ">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu <br /> fugiat nulla pariatur.
                        Excepteur sint occaecat cupidatat non proident.
                    </p>

                    <button className="bg-[#FFD050] cursor-pointer  text-[#232536] px-10 py-4 font-bold text-[18px]">
                        Read More {'>'}
                    </button>
                </div>
            </div>

        </section>
    );
};

export default Hero;