import { Check, ChevronRight, X } from "lucide-react";
import React from "react";

const features = [
  "Pre-built Chat UI Kits",
  "Scalable Infrastructure",
  "Advanced Content Moderation",
  "Push Notifications & Webhooks",
  "Real-time Analytics Dashboard",
  "Multi-language Support",
];

const Features = () => {
  return (
    <section className="bg-[#0a0914] py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-xl md:text-5xl font-medium text-white leading-tight">
            Everything your agent needs to go from prototype to product – fixed.
          </h2>

          <p className="text-gray-400 mt-6 max-w-md">
            Modular when you want control. All-in-one when you just need to
            launch.
          </p>
        </div>

        <div className="space-y-4">
          {[
            ["Broken UI patterns", "Plug-and-play chat UI"],
            ["Duct-taped retries & feedback", "Robust feedback loops"],
            ["Manual guardrails", "Prebuilt safety net"],
            ["No alerts when things go wrong", "System alerts + observability"],
          ].map(([left, right], i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex flex-1 gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-lg text-white text-sm">
                <X className="text-red-400" /> {left}
              </div>

              <div className="text-purple-400 flex  ">
                <ChevronRight size={14} />
                <ChevronRight size={14} />
                <ChevronRight size={14} />
              </div>

              <div className="flex flex-1 gap-3 bg-black border border-purple-500/30 px-4 py-3 rounded-lg text-white text-sm shadow-blue-400 shadow-sm">
                <Check className="text-purple-400" /> {right}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Features;
