import React from "react";

const Explore: React.FC = () => {
  return (
    <div className="w-full">
      {/* صورة الخلفية + الديكور */}
      <div className="relative">
        <img
          src="/assets/1.jpg"
          alt="Kuwait Towers"
          className="w-full h-64 object-cover"
        />

        {/* النجمة */}
        <div className="absolute top-6 left-20 text-white text-2xl">✦</div>

        {/* المثلثات تحت */}
        <div className="absolute bottom-6 right-10 flex flex-col space-y-1 text-pink-400">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-pink-400"></div>
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-pink-400"></div>
        </div>
      </div>

      {/* النصوص تحت الصورة */}
      <div className="p-4 bg-gray-50">
        <p className="text-gray-700 text-sm leading-relaxed">
          Explore Kuwait like never before! Enjoy exclusive deals on cultural
          tours, dining experiences, and city attractions. From the iconic
          Kuwait Towers to the lively{" "}
          <a href="#" className="text-blue-600 underline">
            Souq Al-Mubarakiya
          </a>
          , experience the best of the city at unbeatable prices.
        </p>
        <div className="flex items-center justify-between bg-white rounded-xl shadow p-4 mt-2.5 mb-2.5">
          www.test.com
        </div>

        <div className="flex items-center justify-between bg-white rounded-xl shadow p-4">
          www.test.com
        </div>
        <button className="bg-blue-700 w-full mt-8 text-white py-4 rounded-md font-bold flex items-center justify-center">
          Explore
        </button>
      </div>
    </div>
  );
};

export default Explore;
