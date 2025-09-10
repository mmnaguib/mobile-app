import React, { useState } from "react";
import { Link } from "react-router-dom";

type Trip = {
  id: string;
  name: string;
  price: string;
};

const trips: Trip[] = [
  { id: "1", name: "رحلة القاهرة - دبي", price: "5000ج" },
  { id: "2", name: "رحلة القاهرة - إسطنبول", price: "4500ج" },
  { id: "3", name: "رحلة القاهرة - باريس", price: "7000ج" },
];

export default function PlanTrip() {
  const [activeTab, setActiveTab] = useState<"tickets" | "hotels">("tickets");

  const [selectedTrip, setSelectedTrip] = useState<string>("");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  return (
    <div className="max-w-xl mx-auto mt-6 p-4 rounded-2xl shadow">
      <div className="flex mb-4 p-2 bg-white border-2 border-gray-300">
        <button
          onClick={() => setActiveTab("tickets")}
          className={`flex-1 py-2 rounded-md ${
            activeTab === "tickets"
              ? "bg-red-500 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          التذاكر
        </button>
        <button
          onClick={() => setActiveTab("hotels")}
          className={`flex-1 py-2 rounded-md ${
            activeTab === "hotels"
              ? "bg-red-500 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          الفنادق
        </button>
      </div>

      {activeTab === "tickets" && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold">اختر رحلتك</h3>
          <div className="space-y-2">
            {trips.map((trip) => (
              <label
                key={trip.id}
                className="flex items-center gap-2 p-4 border-gray-300 border-2 rounded-xl cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="radio"
                  name="trip"
                  value={trip.id}
                  checked={selectedTrip === trip.id}
                  onChange={(e) => setSelectedTrip(e.target.value)}
                />
                <div className="flex justify-between w-full">
                  <span>{trip.name}</span>
                  {/* <span className="text-sm text-gray-600">{trip.price}</span> */}
                </div>
              </label>
            ))}
          </div>
          <Link
            to="/findFights"
            className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600"
          >
            تأكيد وحجز
          </Link>
        </div>
      )}

      {activeTab === "hotels" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-sm">من</label>
              <input
                type="date"
                className="w-full border rounded-xl p-2"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm">إلى</label>
              <input
                type="date"
                className="w-full border rounded-xl p-2"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          {/* Adults */}
          <div className="flex justify-between items-center border p-2 rounded-xl">
            <span>البالغين</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAdults(Math.max(0, adults - 1))}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
              >
                -
              </button>
              <span>{adults}</span>
              <button
                onClick={() => setAdults(adults + 1)}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="flex justify-between items-center border p-2 rounded-xl">
            <span>الأطفال</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChildren(Math.max(0, children - 1))}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
              >
                -
              </button>
              <span>{children}</span>
              <button
                onClick={() => setChildren(children + 1)}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          <Link
            to="/findHotels"
            className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600"
          >
            بحث عن فنادق
          </Link>
        </div>
      )}
    </div>
  );
}
