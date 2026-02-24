import React from "react";
import { CheckCircle } from "lucide-react"; // icon library

const FeaturesSection = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Take Control of Your Finances
          </h2>

          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span>Live Balance Updates</span>
            </li>

            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span>Secure Login with JWT</span>
            </li>

            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span>Admin Control Panel</span>
            </li>

            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span>Loan Approval System</span>
            </li>
          </ul>

          <button className="mt-8 bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg transition duration-300 shadow-md">
            Explore Dashboard
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center">
          <img
            src="/dashboard.png"
            alt="Dashboard Preview"
            className="w-full max-w-md drop-shadow-xl rounded-xl"
          />
        </div>

      </div>
    </div>
  );
};

export default FeaturesSection;