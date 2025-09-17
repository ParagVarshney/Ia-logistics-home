import React from "react";

const Hero = () => {
  return (
    <section
      className="min-h-screen bg-cover bg-center flex items-center justify-center text-center px-4 overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
          Dubai’s Full Service Logistics Provider
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-gray-200 mt-4 px-2">
          Fast, reliable, and cost-effective freight solutions with global reach
          and local expertise.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-center"
          >
            Request a Quote
          </a>
          <a
            href="#contact"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-200 text-center"
          >
            Track Shipment
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
