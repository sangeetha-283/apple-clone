import React from "react";

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center text-white flex flex-col justify-center items-center min-h-screen"
      style={{
        backgroundImage: 'url("/images/hero_iphone.jpg")',
      }}
    >
      <div className="bg-black bg-opacity-40 absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl font-semibold mb-4">iPhone 17 Pro</h1>
        <p className="text-xl mb-6">Built for Apple Intelligence.</p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200">
            Learn more
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
