import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed  top-0 left-0 w-full z-50  border-white/10 bg-[#0a0914]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between ">
        <div className="flex items-center gap-2">
          <span className="text-xl  tracking-tight">
            comet<span className="text-2xl font-bold">chat</span>{" "}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Platform", "Solutions", "Developers", "Resources", "Pricing"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-400 hover:text-purple-500 transition-colors"
              >
                {item}
              </a>
            ),
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium hover:text-purple-400 transition">
            Log In
          </button>
          <button
            className="relative flex items-center justify-center gap-2 px-6 py-2 rounded-lg 
bg-[#6852d6] text-white font-semibold overflow-hidden 
hover:bg-purple-700 transition-all duration-300"
          >
            <span className="absolute w-20 h-20 bg-white/40 rounded-full blur-xl"></span>

            <span className="relative z-10">Schedule a Demo</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
