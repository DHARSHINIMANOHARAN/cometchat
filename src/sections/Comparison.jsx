import React from "react";
import { motion } from "framer-motion";

import notification from "../assets/notification.png";
const Comparison = () => {
  const points = [
    "Native push, email, and SMS support",
    "Retry logic, delivery throttling, and batching",
    "Trigger-based delivery rules - unread X mins, fallback triggered, user went silent",
    "Threaded email replies (yes, replies go back to chat!)",
    "Integrates with SendGrid, Twilio, or your custom providers",
    "User-level frequency + preference settings",
  ];

  return (
    <section className=" text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h4 className="text-[#7C3AED] font-medium text-lg  tracking-wider">
              Multichannel notifications engine
            </h4>
            <h2 className="text-4xl md:text-4xl font-medium leading-tight tracking-tight">
              Your agent is only helpful if people <br /> come back to talk to
              it.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Most agents get ghosted. Yours won’t.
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
                <span className="text-[#7C3AED] text-xl">✦</span>
                <span className="text-gray-300 text-base md:text-lg group-hover:text-white transition-colors">
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            Notifications aren't a growth hack. They're UX glue. And we built
            them so you wouldn’t have to.
          </p>
        </div>
        <div className="relative h-[500px] w-full flex items-center justify-center">
          <div className="absolute w-[300px] h-[300px] border border-white/5 rounded-full"></div>
          <div className="absolute w-[450px] h-[450px] border border-white/5 rounded-full opacity-50"></div>

          <motion.div
            className="flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            whileHover={{ y: -10 }}
            style={{ willChange: "transform, opacity" }}
          >
            <motion.img
              src={notification}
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

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/10 blur-[120px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
