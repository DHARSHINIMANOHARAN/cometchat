import React from "react";
import { motion } from "framer-motion";

export default function SDKSection() {
  const points = [
    "Resolution rates, fallback frequency, retry counts, latency",
    "Tool usage breakdowns, prompt paths, knowledge base hits",
    "Conversation-level analytics: drop-off points, re-engagement, success outcomes",
    "Sentiment markers and feedback loops",
    "Exportable, filterable, and privacy-respectful",
  ];
  return (
    <section className=" text-white py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="space-y-8">
          <div className="space-y-4">
            <h4 className="text-[#7C3AED] font-medium text-lg  tracking-wider">
              Insights dashboard
            </h4>
            <h2 className="text-4xl md:text-4xl font-medium leading-tight tracking-tight">
              Ship the agent. Then make it better. <br /> Without needing
              Mixpanel, Segment, or <br /> BI setups.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              From day one, you get built-in visibility into what your agent is
              doing - and how people are responding.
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
            You can’t improve what you can’t see. With us, you never ship blind.
          </p>
        </div>

        <div className="flex-1 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, y: 80, rotate: -8 }}
            whileInView={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 0.8 }}
            className="w-[340px] h-[200px] bg-[#0b071a] rounded-2xl border border-purple-500/20 p-4 shadow-xl"
          >
            <p className="text-xs text-gray-400 mb-2">
              Peak user activity by hour
            </p>
            <div className="grid grid-cols-12 gap-1">
              {Array.from({ length: 84 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-3 rounded ${
                    Math.random() > 0.6 ? "bg-purple-400/70" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, rotate: 8 }}
            whileInView={{ opacity: 1, y: 0, rotate: 6 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-[220px] h-[260px] bg-[#0b071a] rounded-2xl border border-purple-500/20 p-4 shadow-xl absolute top-32 left-40"
          >
            <p className="text-xs text-gray-400 mb-4">Inactive users cohort</p>

            <div className="w-32 h-32 mx-auto rounded-full bg-[conic-gradient(#a78bfa_30%,#c4b5fd_30%_60%,#ddd6fe_60%_80%,#ede9fe_80%)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
