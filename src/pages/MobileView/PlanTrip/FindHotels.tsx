import { useState } from "react";

export default function FindHotels() {
  const [city, setCity] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [visitor, setVisitor] = useState(1);

  return (
    <div className="max-w-xl mx-auto mt-6 p-4 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold mb-4">تفاصيل </h2>

      <div className="grid grid-cols-1 gap-2">
        <div>
          <label className="block text-sm"> مدينة</label>
          <input
            type="text"
            className="w-full border rounded-xl p-2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <div>
          <label className="block text-sm">تسجيل الدخول</label>
          <input
            type="date"
            className="w-full border rounded-xl p-2"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm">تسجيل الخروج</label>
          <input
            type="date"
            className="w-full border rounded-xl p-2"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-between items-center border p-2 rounded-xl">
        <span>الضيوف</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVisitor(Math.max(0, visitor - 1))}
            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
          >
            -
          </button>
          <span>{visitor}</span>
          <button
            onClick={() => setVisitor(visitor + 1)}
            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

      <button className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600">
        بحث عن فنادق
      </button>
    </div>
  );
}
