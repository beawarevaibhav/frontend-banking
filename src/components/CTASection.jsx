import React from "react";

const CTASection = () => {
  return (
    <div className="bg-gradient-to-red from-blue-900 to-blue-700 py-16 text-center text-blue-900">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Experience Smart Banking?
        </h2>

        <button className="bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-500 hover:scale-105 transition duration-300">
          Create Free Account
        </button>

      </div>
    </div>
  );
};

export default CTASection;