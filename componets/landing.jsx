"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

import HeadPhone from "../public/head.png";
import PlayStation from "../public/playstation.png";
import MacBook from "../public/macbook.png";

export default function Landing() {
  const slides = [
    {
      image: HeadPhone,
      offer: "Limited Time Offer 30% Off",
      title: "Experience Pure Sound – Your Perfect Headphones Awaits!",
    },
    {
      image: PlayStation,
      offer: "Exclusive Deal – Save Big on Gaming!",
      title: "Next-Level Gaming Starts Here – Discover PlayStation 5 Today!",
    },
    {
      image: MacBook,
      offer: "Limited Time Offer 15% Off",
      title: "Power Meets Elegance – Apple MacBook Pro is Here for You!",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div>
        <div className="flex flex-col items-center justify-center mt-10 overflow-visible ">
        {/* SLIDER CONTAINER */}
        <div className="flex relative w-[95%] md:w-[80%] h-[260px] md:h-[320px] overflow-hidden rounded-2xl shadow-md bg-[#f5f7fb]">
            {/* SLIDES WRAPPER */}
            <div
            className="flex h-full transition-transform duration-[900ms] ease-in-out"
            style={{
                transform: `translateX(-${current * 100}%)`,
                width: `${slides.length * 100}%`,
            }}
            >
            {slides.map((item, index) => (
            <div
                key={index}
                className="flex items-center justify-between flex-shrink-0 w-full px-6 md:px-12 h-full"
            >
                {/* TEXT SECTION */}
                <div className="w-[60%] text-left space-y-3">
                <p className="text-sm text-orange-500 font-semibold">{item.offer}</p>
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 leading-snug">
                    {item.title}
                </h1>

                <div className="flex items-center gap-4 mt-4">
                    <button className="bg-orange-500 text-white px-3 py-1 text-[12px] rounded-full font-medium hover:bg-orange-400 transition-all duration-300">
                    Buy now
                    </button>
                    <button className="flex items-center gap-1 text-gray-700 font-medium hover:underline hover:translate-x-1 transition-transform duration-300 text-[12px]">
                    Find more <span aria-hidden>→</span>
                    </button>
                </div>
                </div>

                {/* IMAGE SECTION */}
                <div className="w-[40%] flex justify-center ">
                <Image
                    src={item.image}
                    alt={item.title}
                    width={200}
                    height={200}
                    className="object-contain transition-transform duration-700 ease-in-out hover:scale-105"
                    priority={index === 0}
                />
                </div>
            </div>
            ))}

            </div>
        </div>

        {/* DOTS INDICATOR */}
        <div className="flex justify-center mt-4 space-x-2">
            {slides.map((_, idx) => (
            <button
                key={idx}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none ${
                idx === current ? "bg-orange-500 scale-110" : "bg-gray-300"
                }`}
            />
            ))}
        </div>
        </div>

            {/* Popular products */}
        <div className="w-[95%] md:w-[80%] mx-auto mt-10 mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Popular products
          </h2>

          <div className="flex flex-wrap justify-start gap-10">
            {slides.map((ab, index) => (
              <div
                key={index}
                className="bg-[#f5f7fb] shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl flex flex-col items-center p-4 w-[200px]"
              >
                {/* Image */}
                <div className="bg-gray-100 rounded-xl flex items-center justify-center w-full h-[150px] overflow-hidden mb-3">
                  <Image
                    src={ab.image}
                    alt={ab.title}
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>

                {/* Product Title */}
                <h3 className="text-gray-800 font-medium text-center text-sm mb-1">
                  {ab.title.length > 25 ? ab.title.slice(0, 25) + "..." : ab.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-500 text-sm mb-1">
                  <span>⭐</span>
                  <span>4.5</span>
                </div>

                {/* Price */}
                <p className="font-semibold text-gray-900 mb-3">${ab.price}</p>

                {/* Button */}
                {/* <button className="text-sm font-semibold text-blue-600 border border-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-200">
                  Buy now
                </button> */}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center mt-10 "><button className="text-sm font-semibold text-blue-600 border border-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-200 cursor-pointer" >See More</button></div>
        </div>

        {/* Featured Products */}

       <div className="w-[95%] md:w-[80%] mx-auto ">
         <h2 className="text-2xl  font-semibold text-center text-gray-800 mb-10">
            Featured Products
          </h2>
          <div className="flex flex-wrap justify-center gap-10 mb-30">

            {slides.map((item, index) => (
              <div
                key={index}
                className="relative w-full sm:w-[400px] h-[500px] rounded-sm overflow-hidden shadow-lg group"
              >
                {/* Next.js Image fill (recommended) */}
                <Image
                  src={item.image}
                  alt={item.title || 'product'}
                  // fill
                  // style={{ objectFit: 'cover' }}
                  // sizes="(max-width: 640px) 100vw, 300px"
                  width={300}
                  height={300}
                />

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300"></div>

                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm mb-4 text-gray-200">{item.offer}</p>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm px-4 py-2 rounded-md flex items-center gap-1">
                    Buy now
                    {/* svg */}
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

{/* middle part */}
      <div className="w-[95%] md:w-[80%] mx-auto my-10 bg-[#edf0f8] rounded-2xl flex flex-col md:flex-row items-center justify-between p-6 md:p-10 relative overflow-hidden">
  {/* Left Product Image */}
  <div className="flex-1 flex justify-center md:justify-start mb-6 md:mb-0">
    <Image
      src={HeadPhone}
      alt="Controller"
      // className="w-[180px] md:w-[220px] object-contain z-10"
      width={100}
      height={100}
    />
  </div>

  {/* Center Text */}
  <div className="flex-1 text-center md:text-center px-4">
    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
      Level Up Your <br className="hidden md:block" /> Gaming Experience
    </h2>
    <p className="text-gray-600 mb-5">
      From immersive sound to precise controls — <br className="hidden md:block" /> everything you need to win
    </p>
    <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm px-6 py-2 rounded-md inline-flex items-center gap-2">
      Buy now
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-4 h-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 4.5L21 12l-7.5 7.5M21 12H3"
        />
      </svg>
    </button>
  </div>

  {/* Right Product Image */}
  <div className="flex-1 flex justify-center md:justify-end relative">

    <Image
      src={MacBook}
      alt="Controller Black"
      // className="hidden md:block absolute top-0 right-0 w-[100px] opacity-90"
      width={100}
      height={100}
    />
  </div>
      </div>

            {/* subsCribe */}
      <div className="w-full py-16 flex flex-col items-center justify-center bg-white">
  {/* Heading */}
  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-2">
    Subscribe now &amp; get <span className="text-orange-500">20% off</span>
  </h2>

  {/* Subtext */}
  <p className="text-gray-500 text-center mb-6">
    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
  </p>

  {/* Input + Button */}
  <form
    onSubmit={(e) => e.preventDefault()}
    className="flex w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] shadow-sm"
  >
    <input
      type="email"
      placeholder="Enter your email id"
      className="flex-1 px-4 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-700"
      required
    />
    <button
      type="submit"
      className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-r-md transition-all"
    >
      Subscribe
    </button>
  </form>
</div>
     
    </div>
  );
}
