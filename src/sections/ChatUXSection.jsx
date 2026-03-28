import React from "react";
import { motion } from "framer-motion";

const ChatUXSection = () => {
  const points = [
    "Token streaming with dynamic “thinking...” states",
    "Retry/stop buttons with full control logic",
    "Memory pills, prompt banners, and agent selectors",
    "Structured tool replies with inline citations",
    "Slash commands, modals, and frontend triggers",
    "Low/No-code Chat Builder, or more control via UI Kits and SDKs",
    "Fully AG-UI protocol compatible - including tool call rendering",
  ];


  const floatingAnim = {
    y: ["0%", "-3%", "0%"],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <section className=" text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
       
        <div className="space-y-8">
          <div className="space-y-4">
            <h4 className="text-[#7C3AED] font-medium text-lg  tracking-wider">
              Production-ready chat UI
            </h4>
            <h2 className="text-4xl md:text-4xl font-medium leading-tight tracking-tight">
              The UX layer your agent deserves. <br />
              <span>Built for LLM-native interactions.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              It’s not just a pretty shell. It’s UX that teaches trust, guides behavior, and makes your agent feel alive.
            </p>
          </div>

          <ul className="space-y-4">
            {points.map((point, index) => (
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className="flex items-start gap-4 group"
              >
                <span className="text-[#7C3AED] text-xl ">✦</span>
                <span className="text-gray-300 text-base md:text-lg group-hover:text-white transition-colors">
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            Notifications aren't a growth hack. They're UX glue. And we built
            them so you wouldn’t have to.{" "}
          </p>
        </div>

       
        <div className="relative flex justify-center lg:justify-end items-center gap-6 h-[600px]">
        
          <motion.div
            initial={{ y: 100, opacity: 0, rotate: -5 }}
            whileInView={{ y: 0, opacity: 1, rotate: -3 }}
            animate={floatingAnim} 
            transition={{ duration: 0.8 }}
            className="relative w-[280px] h-[550px] bg-[#111] border border-white/10 rounded-[3rem] p-3 shadow-[0_20px_50px_rgba(124,58,237,0.2)] z-20"
          >
            <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col p-6">
              <div className="flex justify-between items-center mb-12">
                <div className="w-8 h-8 rounded-full bg-[#7C3AED]/20 flex items-center justify-center">
                  <span className="text-[#7C3AED] text-[10px]">✦</span>
                </div>
                <div className="w-12 h-1 bg-white/10 rounded-full"></div>
                <div className="w-4 h-4 rounded-full bg-white/5"></div>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 rounded-2xl bg-[#7C3AED]/10 flex items-center justify-center border border-[#7C3AED]/20 shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                >
                  <span className="text-[#7C3AED] text-3xl font-bold">✦</span>
                </motion.div>
                <div className="text-center space-y-2">
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest">
                    Assistant Active
                  </p>
                  <h3 className="text-2xl font-bold">How can I help?</h3>
                </div>
                <div className="grid grid-cols-2 gap-2 w-full">
                  {["Create image", "Analyze data"].map((btn) => (
                    <div
                      key={btn}
                      className="py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-[9px] text-center text-gray-400 hover:bg-white/10 transition cursor-pointer"
                    >
                      {btn}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto h-12 w-full bg-zinc-900/50 rounded-2xl border border-white/5 flex items-center px-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse mr-3"></div>
                <span className="text-gray-600 text-[10px]">
                  Agent is thinking...
                </span>
              </div>
            </div>
          </motion.div>

          
          <motion.div
            initial={{ y: 150, opacity: 0, rotate: 5 }}
            whileInView={{ y: 50, opacity: 0.4, rotate: 3 }}
            animate={{
              y: [50, 70, 50],
              transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="hidden md:block relative w-[280px] h-[550px] bg-[#111] border border-white/10 rounded-[3rem] p-3 shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-700"
          >
            <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden border border-white/5 p-6 opacity-30">
              <div className="space-y-6">
                <div className="w-2/3 h-4 bg-zinc-800 rounded-full"></div>
                <div className="w-full h-32 bg-[#7C3AED]/10 border border-[#7C3AED]/20 rounded-2xl"></div>
                <div className="w-3/4 h-4 bg-zinc-800 rounded-full"></div>
                <div className="w-1/2 h-4 bg-zinc-800 rounded-full ml-auto"></div>
              </div>
            </div>
          </motion.div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7C3AED]/10 blur-[140px] rounded-full -z-10 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default ChatUXSection;
