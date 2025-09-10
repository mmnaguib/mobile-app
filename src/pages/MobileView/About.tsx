import React from "react";
import { Phone, Wallet } from "lucide-react"; // أيقونات جاهزة (تقدر تبدلها بـ SVGs)

const info = [
  {
    title: "Dialing Code",
    value: "+965",
    icon: <Phone className="w-6 h-6 text-pink-500" />,
    decoration: (
      <div className="relative w-12 h-12">
        <div className="absolute right-0 top-0 w-6 h-10 bg-pink-200 rounded-t-full"></div>
        <div className="absolute right-2 bottom-0 w-2 h-8 bg-yellow-400"></div>
        <div className="absolute right-4 bottom-0 w-2 h-6 bg-yellow-500"></div>
        <div className="absolute right-6 bottom-2 w-2 h-4 bg-yellow-300"></div>
        <div className="absolute top-1 right-1 w-3 h-3 rounded-full border-2 border-blue-500"></div>
      </div>
    ),
  },
  {
    title: "Currency",
    value: "Kuwaiti Dinar (KWD)",
    sub: "(USD 1 = 0.31 KWD)",
    icon: <Wallet className="w-6 h-6 text-yellow-500" />,
    decoration: (
      <div className="w-10 h-10 flex items-center justify-center text-yellow-500 text-4xl">
        &#x2297;
      </div>
    ),
  },
];

const About: React.FC = () => {
  return (
    <div className="p-4 space-y-4 bg-gray-100 min-h-screen">
      {info.map((item) => (
        <div
          key={item.title}
          className="flex items-center justify-between bg-white rounded-xl shadow p-4"
        >
          {/* أيقونة */}
          <div className="flex items-center justify-center w-10 h-10 bg-pink-50 rounded-lg">
            {item.icon}
          </div>

          {/* النصوص */}
          <div className="flex-1 ml-4">
            <p className="text-xs text-gray-500">{item.title}</p>
            <p className="text-sm font-semibold text-blue-700">{item.value}</p>
            {item.sub && (
              <p className="text-xs text-gray-600 mt-1">{item.sub}</p>
            )}
          </div>

          {/* الزخرفة */}
          {item.decoration}
        </div>
      ))}
    </div>
  );
};

export default About;
