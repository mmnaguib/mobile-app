import React from "react";
import { Link } from "react-router-dom";

const features = [
  { title: "About Kuwait", icon: "⭕", link: "/about" },
  { title: "Get Visa", icon: "📘", link: "/getVisa" },
  { title: "Plan your trip", icon: "📍", link: "planTrip" },
  { title: "More", icon: "⋯" },
];

const FeaturesGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-4 gap-6 bg-gray-100 p-6">
      {features.map((f) => (
        <div key={f.title} className="flex flex-col items-center text-center">
          <Link
            to={f.link!}
            className="flex items-center justify-center w-20 h-20 bg-white rounded-xl shadow"
          >
            <span className="text-3xl text-blue-600">{f.icon}</span>
          </Link>

          <p className="text-[0.6rem] font-semibold mt-2">{f.title}</p>
        </div>
      ))}
    </div>
  );
};

export default FeaturesGrid;
