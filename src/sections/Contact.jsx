import React from "react";

const Contact = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-purple-500 opacity-10 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 400"
          className="w-full h-[1100px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,300 C360,200 1080,200 1440,300 L1440,400 L0,400 Z"
            fill="#05010d"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 -mt-10">
        <div className="mb-8">
          <div className="w-14 h-14 rounded-xl  border border-purple-500/30 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.6)]">
            <span className="text-white text-xl font-bold">r</span>
          </div>
        </div>

        <h1 className="text-white text-[30px] md:text-[40px] font-semibold leading-[1.2] max-w-175 mt-20">
          You don’t need to build it <br />
          all to ship it all
        </h1>
        <p className="text-gray-400 mt-5 max-w-130 text-[14px] md:text-[16px] leading-relaxed">
          Start with chat. Or go full stack. Build fast, scale securely, and
          focus on what your agent does - not what it’s missing.
        </p>

        <div className="flex gap-4 mt-7">
          <button className="px-5 py-2.5 rounded-md border border-gray-600 text-gray-200 text-sm hover:bg-white/10 transition">
            Talk to Us
          </button>

          <button className="px-5 py-2.5 rounded-md bg-purple-400 text-white text-sm hover:bg-purple-600 transition shadow-[0_0_20px_rgba(168,85,247,0.6)]">
            Try the Agent Builder
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
