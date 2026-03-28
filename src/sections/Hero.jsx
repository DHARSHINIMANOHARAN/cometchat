import React from "react";
import { motion } from "framer-motion";
import bannerImg from "../assets/banner.png";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-20 bg-[#0a0914] overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full relative z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex flex-col items-start text-left space-y-6">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[13px] font-medium text-purple-400 backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
            Full Stack AI Agent Platform
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white"
          >
            Ship the <span className="text-purple-600">agent.</span> <br />
            Skip the <span className="text-purple-400">plumbing.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-400 max-w-lg leading-relaxed"
          >
            Why are you still stitching together chat UIs, retries, moderation,
            notifications, and analytics — just to get your agent into users'
            hands?
            <br />
            <br />
            CometChat gives you the entire frontend + infra layer. Full stack.
            Modular. Production-ready.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
          >
            <button
              type="button"
              className="bg-transparent text-white px-10 py-2 rounded-lg font-semibold border border-white/20 hover:bg-white hover:text-purple-700 transition-all min-w-[200px]"
            >
              Schedule a Demo
            </button>
            <button
              className="relative flex items-center justify-center gap-2 px-6 py-2 rounded-lg 
bg-[#6852d6] text-white font-semibold overflow-hidden 
hover:bg-purple-700 transition-all duration-300"
            >
              <span className="absolute w-20 h-20 bg-white/40 rounded-full blur-xl"></span>

              <span className="relative z-10"> Try the Agent Builder</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          whileHover={{ y: -10 }}
          style={{ willChange: "transform, opacity" }}
        >
          <motion.img
            src={bannerImg}
            alt="CometChat Banner"
            loading="lazy"
            className="w-full max-w-lg h-auto object-cover rounded-[2rem] shadow-2xl"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
