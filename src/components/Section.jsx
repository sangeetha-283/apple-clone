import React from "react";

const Section = ({ title, subtitle, image, invert }) => {
  return (
    <section
      className={`flex flex-col md:flex-row items-center justify-center ${
        invert ? "md:flex-row-reverse" : ""
      } min-h-screen bg-black text-white`}
    >
      <div className="md:w-1/2 flex justify-center">
        <img src={image} alt={title} className="w-full h-auto object-cover" />
      </div>
      <div className="md:w-1/2 text-center p-8">
        <h2 className="text-4xl font-semibold mb-4">{title}</h2>
        <p className="text-lg mb-6">{subtitle}</p>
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

export default Section;
