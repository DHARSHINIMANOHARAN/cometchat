import React from "react";
import { motion } from "framer-motion";

const logos = [
  "NoBroker",
  "Kahoot!",
  "MyGate",
  "HDFC Bank",
  "Livspace",
  "Junglee Games",
  "Bodybuilding.com",
];

const LogoScroll = () => {
  return (
    <div className="relative w-full bg-[#0a0914] py-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10"></div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10"></div>

      <div className="absolute left-0 top-0 h-full w-42 bg-gradient-to-r from-[#050505] to-transparent z-10"></div>

      <div className="absolute right-0 top-0 h-full w-42 bg-gradient-to-l from-[#050505] to-transparent z-10"></div>

      <div className="flex overflow-hidden">
        <motion.div
          className="flex gap-20 items-center whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="text-2xl md:text-3xl font-bold text-gray-600 hover:text-white transition-colors cursor-default"
            >
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LogoScroll;
