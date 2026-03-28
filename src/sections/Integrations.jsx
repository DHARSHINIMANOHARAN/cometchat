import React from "react";
import { motion } from "framer-motion";

import centerCircle from "../assets/developer/stars-01.png";
import icon1 from "../assets/developer/Icon-1.png";
import icon2 from "../assets/developer/Icon-2.png";
import icon3 from "../assets/developer/Icon-3.png";
import icon4 from "../assets/developer/Icon.png";
import { Star } from "lucide-react";

const Integrations = () => {
  return (
    <section className=" bg-[#0a0914] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div className="w-full max-w-5xl mx-auto px-10 py-20">
          <div>
            <h2 className="text-xl sticky top-10s md:text-4xl font-medium text-white leading-tight">
              Everything you’d end up <br />{" "}
              <span className="text-purple-400">already done.</span>
            </h2>
            <div className="flex items-center">
              <Star size={14} className="text-purple-700" /> &nbsp;&nbsp;&nbsp;
              <p className="text-gray-400 mt-6 max-w-md">
                A complete frontend and system layer for AI agents. Plug in your
                LLM backend or build the brain with ours.
              </p>
            </div>
            <div className="flex items-center">
              <Star size={14} className="text-purple-700" /> &nbsp;&nbsp;&nbsp;
              <p className="text-gray-400 mt-6 max-w-md">
                CometChat is the only full stack agent platform that combines
                logic, UI, moderation, notifications, and insights - without
                glue code.
              </p>
            </div>
            <div className="flex items-center">
              <Star size={14} className="text-purple-700" /> &nbsp;&nbsp;&nbsp;
              <p className="text-gray-400 mt-6 max-w-md">
                Each of these is battle-tested, used and trusted in production
                by real companies, across real user scenarios.
              </p>
            </div>
          </div>
        </div>

        <div className="z-10 flex justify-center items-center">
          <motion.div
            className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center"
            whileHover="hover"
          >
            <div className="absolute inset-0 border border-purple-500/10 rounded-full"></div>
            <div className="absolute inset-16 border border-purple-500/10 rounded-full"></div>

            <motion.div
              className="absolute inset-0 w-full h-full"
              variants={{
                hover: { rotate: 360, opacity: 1 },
              }}
              initial={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent rotate-45"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent -rotate-45"></div>
            </motion.div>

            <div className="relative z-20 w-24 h-24 md:w-32 md:h-32 p-3 bg-white rounded-[2rem] shadow-[0_0_60px_rgba(168,85,247,0.3)] flex items-center justify-center">
              <img
                src={centerCircle}
                alt="Hub Center"
                className="w-full h-full object-contain"
              />
            </div>

            <motion.div
              className="absolute inset-0 w-full h-full z-10"
              variants={{
                hover: { rotate: 360 },
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute top-4 left-4 md:top-8 md:left-8">
                <SatelliteImage img={icon1} />
              </div>

              <div className="absolute top-4 right-4 md:top-8 md:right-8">
                <SatelliteImage img={icon2} />
              </div>

              <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
                <SatelliteImage img={icon3} />
              </div>

              <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8">
                <SatelliteImage img={icon4} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Internal Component for Satellite Images
const SatelliteImage = ({ img }) => (
  <motion.div
    className="w-12 h-12 md:w-16 md:h-16 bg-zinc-900 border border-white/10 rounded-2xl p-2 flex items-center justify-center overflow-hidden shadow-xl"
    whileHover={{ scale: 1.2, borderColor: "rgba(168,85,247,0.5)" }}
  >
    {/* Counter-rotate the image so the icon stays upright while the orbit rotates */}
    <motion.img
      src={img}
      className="w-full h-full object-contain"
      variants={{
        hover: { rotate: -360 },
      }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
    />
  </motion.div>
);

export default Integrations;
