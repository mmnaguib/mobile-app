import React, { useState, useMemo } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const locations = [
  { id: 1, name: "مطعم A", type: "restaurant", lat: 29.0661, lng: 31.0994 },
  { id: 2, name: "فندق B", type: "hotel", lat: 29.07, lng: 31.095 },
  { id: 3, name: "متحف C", type: "museum", lat: 29.065, lng: 31.105 },
];

const Discover: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const matchesType = filter === "all" || loc.type === filter;
      const matchesSearch = loc.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [filter, search]);

  return (
    <LoadScript googleMapsApiKey="AIzaSyABx99GfBMWN7JmZ0oc2-XzojPwGoI8O0w">
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-99 w-80 bg-white rounded-full shadow p-2 flex">
        <input
          type="text"
          placeholder="ابحث..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 text-sm outline-none"
        />
        <button className="px-3 text-blue-600">🔍</button>
      </div>

      {/* أزرار الفلتر */}
      <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2 bg-white rounded-full shadow p-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded-full ${
            filter === "all" ? "bg-blue-500 text-white" : "bg-gray-100"
          }`}
        >
          الكل
        </button>
        <button
          onClick={() => setFilter("restaurant")}
          className={`px-3 py-1 rounded-full ${
            filter === "restaurant" ? "bg-blue-500 text-white" : "bg-gray-100"
          }`}
        >
          مطاعم
        </button>
        <button
          onClick={() => setFilter("hotel")}
          className={`px-3 py-1 rounded-full ${
            filter === "hotel" ? "bg-blue-500 text-white" : "bg-gray-100"
          }`}
        >
          فنادق
        </button>
      </div>

      {/* الخريطة */}
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100vh" }}
        center={{ lat: 29.0661, lng: 31.0994 }}
        zoom={13}
      >
        {filteredLocations.map((loc) => (
          <Marker
            key={loc.id}
            position={{ lat: loc.lat, lng: loc.lng }}
            label={loc.name[0]} // الحرف الأول كـ label
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default Discover;
