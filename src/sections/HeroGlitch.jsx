import React from "react";

const HeroGlitch = () => {
  const img = "/your-image.jpg";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-200 via-purple-100 to-white relative overflow-hidden">
      <h1 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-12 text-center">
        What if your photo felt{" "}
        <span className="text-purple-500 italic">alive?</span>
      </h1>

      <div className="relative w-[320px] md:w-[380px] h-[520px] overflow-hidden">
        <img
          src={img}
          alt="base"
          className="absolute inset-0 w-full h-full object-cover rounded-lg shadow-xl"
        />

        <img
          src={img}
          alt="slice1"
          className="absolute inset-0 w-full h-full object-cover opacity-90 translate-x-2 -translate-y-2"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 22%, 0 30%)",
          }}
        />

        <img
          src={img}
          alt="slice2"
          className="absolute inset-0 w-full h-full object-cover opacity-80 -translate-x-3 translate-y-2"
          style={{
            clipPath: "polygon(0 30%, 100% 22%, 100% 50%, 0 55%)",
          }}
        />

        <img
          src={img}
          alt="slice3"
          className="absolute inset-0 w-full h-full object-cover opacity-85 translate-x-4 translate-y-1"
          style={{
            clipPath: "polygon(0 55%, 100% 50%, 100% 75%, 0 80%)",
          }}
        />

        <img
          src={img}
          alt="slice4"
          className="absolute inset-0 w-full h-full object-cover opacity-75 -translate-x-2 translate-y-3"
          style={{
            clipPath: "polygon(0 80%, 100% 75%, 100% 100%, 0 100%)",
          }}
        />
      </div>
    </div>
  );
};

export default HeroGlitch;
