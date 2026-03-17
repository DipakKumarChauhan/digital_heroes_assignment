import React from 'react';
import { Leaf, FlaskConical, Globe, ShieldCheck } from 'lucide-react';

const TrustSignals = () => {
  const signals = [
    { icon: <Leaf className="w-5 h-5" />, label: "Botanical Base" },
    { icon: <FlaskConical className="w-5 h-5" />, label: "Dermatology Tested" },
    { icon: <Globe className="w-5 h-5" />, label: "Carbon Neutral" },
    { icon: <ShieldCheck className="w-5 h-5" />, label: "Cruelty Free" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-gray-100 mt-12">
      {signals.map((signal, idx) => (
        <div key={idx} className="flex flex-col items-center text-center space-y-2">
          <div className="text-[#C5A059]">{signal.icon}</div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-[#1B3022]">{signal.label}</span>
        </div>
      ))}
    </div>
  );
};

export default TrustSignals;
