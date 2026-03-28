import React from "react";
import cardl from "../assets/cardl.png";
import cardr from "../assets/cardr.png";

export default function PlugLogicSection() {
  return (
    <section className=" text-white py-28 px-6 md:px-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <div className="flex flex-col items-center mb-16 relative">
          <div className="absolute top-20 w-[1px] h-20 bg-purple-500/20" />

          <div className="w-20 h-20 rounded-2xl bg-[#0b071a] border border-purple-500/20 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.4)]">
            ✨
          </div>

          <div className="absolute top-28 left-0 right-0 flex justify-between px-28">
            <div className="w-32 h-[1px] bg-purple-500/20" />
            <div className="w-32 h-[1px] bg-purple-500/20" />
          </div>
        </div>

        <h2 className="text-4xl font-semibold leading-tight mb-4">
          Plug In your logic.
          <br />
          Or build it here.
        </h2>

        <p className="text-gray-400 mb-16">
          Two paths. Same full-stack experience.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="border boder-[#0b071a] rounded-2xl p-8 text-left flex flex-col justify-between h-full">
            {/* TOP CONTENT */}
            <div>
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <span className="text-purple-400 text-sm">✦</span>
              </div>

              <h3 className="text-[18px] font-semibold mb-4">
                BYOB - Bring Your Own (Agent) Brain
              </h3>

              <ul className="space-y-3 text-[14px] text-gray-400 leading-relaxed">
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Use your existing LLM orchestration
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Plug into CometChat UI, mod, notifications, insights
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Modular and fast to implement
                </li>
              </ul>

              <p className="text-purple-400 text-sm mt-6">Learn more</p>
            </div>

            {/* BOTTOM IMAGE */}
            <div className="mt-10 flex justify-center">
              <img
                src={cardl}
                alt="byob ui"
                className="w-full rounded-md opacity-90"
              />
            </div>
          </div>

          <div className="border boder-[#0b071a] rounded-2xl p-8 text-left flex flex-col justify-between h-full">
            <div>
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <span className="text-purple-400 text-sm">⚙️</span>
              </div>

              <h3 className="text-[18px] font-semibold mb-4">
                Build Inside CometChat
              </h3>

              <ul className="space-y-3 text-[14px] text-gray-400 leading-relaxed">
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Visual Agent Builder
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Prompt logic, memory, retries
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 mt-[3px] text-xs">✦</span>
                  Simulate and ship from one place
                </li>
              </ul>

              <p className="text-purple-400 text-sm mt-6">Learn more</p>
            </div>

            <div className="mt-10 flex justify-center">
              <img src={cardr} alt="build ui" className="w-full opacity-90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
