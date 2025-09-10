import { useState } from "react";

export default function FindFights() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  return (
    <div className="max-w-xl mx-auto mt-6 p-4 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold mb-4">تفاصيل الرحلة</h2>

      <div className="grid grid-cols-1 gap-2">
        <div>
          <label className="block text-sm">من مدينة</label>
          <input
            type="text"
            className="w-full border rounded-xl p-2"
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm">إلى مدينة</label>
          <input
            type="text"
            className="w-full border rounded-xl p-2"
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <div>
          <label className="block text-sm">تاريخ المغادرة</label>
          <input
            type="date"
            className="w-full border rounded-xl p-2"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm">تاريخ العودة</label>
          <input
            type="date"
            className="w-full border rounded-xl p-2"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
      </div>

      {[
        { label: "البالغين", value: adults, setValue: setAdults },
        { label: "الأطفال", value: children, setValue: setChildren },
        { label: "الرضع", value: infants, setValue: setInfants },
      ].map(({ label, value, setValue }) => (
        <div
          key={label}
          className="flex justify-between items-center border p-2 rounded-xl"
        >
          <span>{label}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setValue(Math.max(0, value - 1))}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
            >
              -
            </button>
            <span>{value}</span>
            <button
              onClick={() => setValue(value + 1)}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={() =>
          alert(
            `بحث عن رحلات من ${fromCity} إلى ${toCity} في ${dateFrom} إلى ${dateTo} (${adults} بالغين، ${children} أطفال، ${infants} رضع)`
          )
        }
        className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600"
      >
        بحث عن رحلات
      </button>
    </div>
  );
}
