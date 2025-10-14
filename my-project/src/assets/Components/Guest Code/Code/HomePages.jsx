import Header from "./Header";
import Footer from "../Code/Footer"

import Bg from "../Images/Bg4.png";
import image1 from '../Images/image1.jpg'
import image2 from '../Images/image2.jpg'
import image3 from '../Images/image3.webp'
import Bed from '../Images/Bed.png'
import Calendar from '../Images/Calender.png'
import People from '../Images/People.png'
import Images1 from '../Images/Images1.jpg'
import Images2 from '../Images/Images2.jpg'
import Images3 from '../Images/Images3.webp'
import Images4 from '../Images/Images4.jpg'
import Bicol from '../Images/Bicol.jpg'
import Palawan from '../Images/Palawan.jpeg'
import Cebu from '../Images/cebu.jpg'
import Baguio from '../Images/Baguio.jpg'
import Manila from '../Images/Manila.webp'

import React, { useState, useEffect } from "react";

import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";


function Home() {

  const [liked1, setLiked1] = useState(false);
  const [liked2, setLiked2] = useState(false);
  const [liked3, setLiked3] = useState(false);
  const [liked4, setLiked4] = useState(false);

   const destinations = [
    { name: "Manila", img: Manila },
    { name: "Baguio", img: Baguio },
    { name: "Palawan", img: Palawan },
    { name: "Bicol", img: Bicol },
    { name: "Cebu", img: Cebu },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  // ✅ Moves forward by 1
  const next = () => {
    setStartIndex((prev) =>
      prev + 1 >= destinations.length ? 0 : prev + 1
    );
  };

  // ✅ Moves backward by 1
  const prev = () => {
    setStartIndex((prev) =>
      prev - 1 < 0 ? destinations.length - 1 : prev - 1
    );
  };



  // ✅ Compute visible destinations
  const visibleDestinations = [];
  for (let i = 0; i < visibleCount; i++) {
    const index = (startIndex + i) % destinations.length;
    visibleDestinations.push(destinations[index]);
  }


      

  return (
    <div className="">
   
    <div
  className="relative min-h-screen bg-cover bg-center bg-no-repeat rounded-3xl m-3 overflow-hidden"
  style={{ backgroundImage: `url(${Bg})` }}
>
  <Header />

  <div className="p-10">
    <div className="flex justify-center">
      <div>
        <h1 className="pt-5 text-5xl font-extrabold font-[Montserrat] tracking-widest text-white">
          Welcome to <br /> Stay Link
        </h1>
      </div>
    </div>

    <div className="pt-50">
      <div className="flex justify-center py-5 space-x-2 backdrop-blur-md bg-white/30 p-10 rounded-2xl">
        <div className="flex items-center bg-white border border-amber-400 w-90">
          <img src={Bed} className="w-15" alt="bed" />
          <input
            type="text"
            placeholder="Where are you going ?"
            className="h-10 outline-none border-none focus:ring-0"
          />
        </div>

        <div className="flex items-center bg-white border border-amber-400 w-90">
          <img src={Calendar} className="w-15" alt="calendar" />
          <input
            type="text"
            placeholder="Choose on What Day ?"
            className="h-10"
          />
        </div>

        <div className="flex items-center bg-white border border-amber-400 w-90">
          <img src={People} className="w-15" alt="people" />
          <input
            type="text"
            placeholder="How many guest ?"
            className="h-10"
          />
        </div>

        <button className="w-50 bg-amber-200 rounded-xl font-semibold hover:bg-amber-300 transition text-2xl text-cyan-950">
          Search
        </button>
      </div>
    </div>
  </div>
</div>


       <div className="p-10 pt-20">
      {/* Title */}
      <h1 className="text-3xl font-bold pl-4 pb-6">
        Explore our <br /> signature Rooms
      </h1>

      {/* Image Section */}
      <div className="flex justify-center space-x-5">
        {/* Left Image */}
        <div className="relative">
          <img
            src={Images4}
            className={`rounded-3xl w-140 h-116 object-cover transition duration-200 ${
              liked1 ? "brightness-75" : ""
            }`}
          />
          <button
            onClick={() => setLiked1(!liked1)}
            className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-full p-1 hover:scale-110 transition"
          >
            {liked1 ? (
              <HeartSolid className="w-6 h-6 text-red-500" />
            ) : (
              <HeartOutline className="w-6 h-6 text-gray-500" />
            )}
          </button>
        </div>

        {/* Right Column */}
        <div>
          <div className="relative">
            <img
              src={Images1}
              className={`rounded-3xl w-195 h-60 object-cover transition duration-200 ${
                liked2 ? "brightness-75" : ""
              }`}
            />
            <button
              onClick={() => setLiked2(!liked2)}
              className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-full p-1 hover:scale-110 transition"
            >
              {liked2 ? (
                <HeartSolid className="w-6 h-6 text-red-500" />
              ) : (
                <HeartOutline className="w-6 h-6 text-gray-500" />
              )}
            </button>
          </div>

          <div className="flex space-x-4 pt-5">
            <div className="relative">
              <img
                src={Images1}
                className={`rounded-3xl w-100 h-50 object-cover transition duration-200 ${
                  liked3 ? "brightness-75" : ""
                }`}
              />
              <button
                onClick={() => setLiked3(!liked3)}
                className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-full p-1 hover:scale-110 transition"
              >
                {liked3 ? (
                  <HeartSolid className="w-6 h-6 text-red-500" />
                ) : (
                  <HeartOutline className="w-6 h-6 text-gray-500" />
                )}
              </button>
            </div>

            <div className="relative">
              <img
                src={Images3}
                className={`rounded-3xl w-100 h-50 object-cover transition duration-200 ${
                  liked4 ? "brightness-75" : ""
                }`}
              />
              <button
                onClick={() => setLiked4(!liked4)}
                className="absolute top-2 right-2 bg-white/70 backdrop-blur-sm rounded-full p-1 hover:scale-110 transition"
              >
                {liked4 ? (
                  <HeartSolid className="w-6 h-6 text-red-500" />
                ) : (
                  <HeartOutline className="w-6 h-6 text-gray-500" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>



  
      <div className="p-10">
      {/* Header */}
      <h1 className="font-bold text-3xl px-5 mb-6">
        Top destinations in the Philippines
      </h1>

      {/* Carousel section */}
      <div className="flex items-center space-x-4">
        {/* Left button */}
        <button
          onClick={prev}
          className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
        >
          <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
        </button>

        {/* Image container */}
        <div className="flex space-x-5 overflow-hidden transition-all duration-500 ease-in-out">
          {visibleDestinations.map((dest, index) => (
            <div key={index} className="flex-shrink-0 w-72">
              <img
                src={dest.img}
                alt={dest.name}
                className="rounded-2xl w-full h-48 object-cover shadow-md hover:scale-105 transition-transform duration-300"
              />
              <h1 className="text-center pt-2 font-semibold">{dest.name}</h1>
            </div>
          ))}
        </div>

        {/* Right button */}
        <button
          onClick={next}
          className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
        >
          <ArrowRightIcon className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </div>


            {/* {Beg} */}
            <div>
              <div>
                <div className="px-15 py-10">
                    <h1 className="text-3xl font-bold">Fine Dining & <br/></h1>
                    <h2 className="text-2xl font-semibold">Exceptional Amenities</h2>
                </div>

                <div className="block w-180">

                  <div className="flex px-17 justify-between space-x-2  ">

                    <div className="bg-blue-500 outline-gray-900 w-70 h-30 rounded-2xl">
                      <h1 className="text-4xl font-bold px-7 py-3">Lounge</h1>
                      <p className="pt-3 text-gray-600 px-7  ">Breakfast, Lunch, Dinner</p>
                    </div> 

                     <div className="bg-blue-500 outline-gray-900 w-70 h-30 rounded-2xl">
                      <h1 className="text-4xl font-bold px-7 py-3">Spa</h1>
                      <p className="pt-3 text-gray-600 px-7    ">Couple’s Massage, Reflexology</p>
                    </div> 

                   </div>

                   <div className="flex px-17 justify-between pt-5">

                    <div className="bg-blue-500 outline-gray-900 w-70 h-30 rounded-2xl">
                      <h1 className="text-4xl font-bold px-7 py-3">Fitness</h1>
                      <p className="pt-3   text-gray-600 px-7 ">Open 24/7</p>
                    </div> 


                      <div className="bg-blue-500 outline-gray-900 w-70 h-30 rounded-2xl">
                      <h1 className="text-[25px] font-bold px-5 py-4">Tourist Attraction</h1>
                      <p className=" text-gray-600 px-5 ">Open 24/7</p>
                    </div> 

                  </div>

                </div>

                
              </div>

            </div>


            <div className="mt-20">
  <Footer />
</div>
   
    </div>
  );
}

export default Home;


