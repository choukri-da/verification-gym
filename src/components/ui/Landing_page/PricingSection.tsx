import React from "react";

const PricingSection: React.FC = () => {
  return (
    <div className="h-screen w-full bg-black from-black to-gray-900 flex flex-col items-center justify-center text-white px-8">
      <h1 className="text-5xl font-bold text-yellow-400 italic mb-12 text-center">
        Choose Your Plan
      </h1>
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sports Collectifs */}
        <div className="bg-white text-black rounded-2xl shadow-xl p-8 w-80 hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold italic text-center mb-4">Team Sports</h2>
          <p className="text-4xl font-bold text-center text-[#68071A]">2000 DA</p>
          <p className="text-center text-lg mt-2">/ month (8 sessions)</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>✅ Access to all team sports</li>
            <li>✅ 2 sessions per week</li>
            <li>✅ Personalized follow-up</li>
          </ul>
        </div>

        {/* Gym Plan */}
        <div className="bg-white text-black rounded-2xl shadow-xl p-8 w-80 hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold italic text-center mb-4">Gym Access</h2>
          <p className="text-4xl font-bold text-center text-yellow-500">from 1550 DA</p>
          <p className="text-center text-lg mt-2">/ month (4 sessions)</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>✅ Access to the weightlifting room</li>
            <li>✅ Personalized sessions</li>
            <li>✅ Flexible based on your goals</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PricingSection;
