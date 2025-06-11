"use client";

import {FiArrowRight} from "react-icons/fi";
import {
  FaBullseye,
  FaChartLine,
  FaStar,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";
import {useState, useEffect} from "react";
import heroImg from "../assets/hero.avif";

const ImprovedThemedHero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-base-100">
      {/* Background Image with Parallax Effect */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-[15s] ease-out`}
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      />

      {/* Enhanced Multi-layer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-base-100/95 via-[#1111117f] to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base-300/30" />

      {/* Main Content Container */}
      <div className="relative h-full flex items-center">
        {/* Enhanced Curved Overlay with Clip Path */}
        <div
  className="absolute left-0 top-0 h-full w-full md:w-[60%] lg:w-[50%] bg-gradient-to-br from-primary/90 via-primary/80 to-primary/60 shadow-xl transition-all duration-1000 ease-in-out"
  style={{
    clipPath: "polygon(0 0, 90% 0, 75% 100%, 0% 100%)",
    backdropFilter: "blur(4px)",
  }}
>
          {/* Subtle Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent" />
          </div>

          <div className="relative h-full flex items-center justify-start pl-8 md:pl-16 lg:pl-20">
            <div className="text-primary-content space-y-8 max-w-lg">
              {/* Enhanced Badge */}
              <div
                className={`inline-flex items-center gap-3 bg-white/15 backdrop-blur-md rounded-full px-5 py-3 text-sm font-medium border border-white/20 shadow-lg transition-all duration-700 delay-300 hover:bg-white/20 hover:scale-105 `}
              >
                <div className="bg-secondary/90 p-1.5 rounded-full animate-pulse shadow-lg">
                  <FaStar className="text-white text-sm" />
                </div>
                <span className="text-white font-semibold">
                  Community Impact Platform
                </span>
              </div>

              {/* Enhanced Main Heading */}
              <div className={`transition-all duration-700 delay-500 `}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-base-content mb-4">
  Join Hands for a{" "}
  <span className="relative">
    <span className="text-accent drop-shadow-lg">Better Tomorrow</span>
    <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent/50 rounded-full animate-pulse" />
  </span>
</h1>
              </div>

              {/* Enhanced Description */}
              <p
                className={`text-lg md:text-xl leading-relaxed text-white/95 transition-all duration-700 delay-700 `}
              >
                Discover, create, and take part in social development events
                that uplift your community — from road cleanups to tree
                plantations.
              </p>

              {/* Enhanced Stats with Animation */}
              <div
                className={`flex gap-8 py-6 transition-all duration-700 delay-900`}
              >
                <div className="text-center group hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-accent">50+</div>
                  <div className="text-sm text-white/80 flex items-center gap-1 justify-center">
                    <FaCalendarAlt className="text-xs" />
                    Events
                  </div>
                </div>
                <div className="text-center group hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-accent">500+</div>
                  <div className="text-sm text-white/80 flex items-center gap-1 justify-center">
                    <FaUsers className="text-xs" />
                    Volunteers
                  </div>
                </div>
                <div className="text-center group hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-accent">50+</div>
                  <div className="text-sm text-white/80">Cities</div>
                </div>
              </div>

              {/* Enhanced Action Button */}
              <div className={`pt-0 transition-all duration-700 delay-1100 `}>
                <button className="group relative btn btn-secondary font-bold px-10 py-4 rounded-full text-lg transition-all duration-300  shadow-2xl overflow-hidden">
                  <span className="relative flex items-center gap-3">
                    Explore Events
                    <FiArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Right Side Content */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden lg:block">
          <div className={`space-y-6 transition-all duration-1000 delay-1300 `}>
            {/* Enhanced Feature Cards */}
            <div className="bg-base-300/20 dark:bg-base-100/10 backdrop-blur-lg rounded-3xl p-6 border border-primary/30 hover:bg-base-300/30 dark:hover:bg-base-100/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl group">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <FaBullseye className="text-white text-xl" />
                </div>
                <div className="text-white">
                  <div className="font-bold text-lg">Impact Tracking</div>
                  <div className="text-sm text-white/80">
                    Real-time metrics & analytics
                  </div>
                </div>
              </div>
            </div>

            <div
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-secondary/30 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-2xl group"
              style={{animationDelay: "1s"}}
            >
              <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <FaChartLine className="text-white text-xl" />
                </div>
                <div className="text-white">
                  <div className="font-bold text-lg">Community Growth</div>
                  <div className="text-sm text-white/80">
                    Expanding network daily
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImprovedThemedHero;
