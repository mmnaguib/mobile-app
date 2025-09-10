import {
  Calendar,
  Clock,
  Heart,
  LocationEdit,
  ShoppingBasket,
} from "lucide-react";
import { events } from "../../../components/MobileView/HomeEvents";
import { useParams } from "react-router-dom";
import ReadMoreText from "../../../util";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactCards from "../../../components/MobileView/ContactCards";

export default function Events() {
  const [showPopup, setShowPopup] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [name, setName] = useState("");

  const totalPrice = adults * 100 + children * 50;
  const { id } = useParams();
  const event = events.find((f) => f.id === id);

  if (!event) return <div>لا يوجد حدث بهذا الـ ID</div>;

  return (
    <>
      <div key={event.id} className="min-w-full max-w-full flex-shrink-0">
        <div className="relative">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-100 object-cover rounded-2xl"
          />
          <button className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white">
            <Heart className="w-5 h-5 text-red-500" />
          </button>
          <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-2 rounded-b-2xl">
            <div className="flex justify-between text-xs">
              <span className="font-bold">{event.title}</span>
              <span>{event.date}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <span className="bg-blue-400 font-bold text-center h-[50px] w-[50px] rounded-md text-blue-700">
          14 <br /> May
        </span>
        <span className="flex gap-2">
          <Clock className="text-black" /> 09:00Am - 05:00Pm
        </span>
      </div>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <span className="bg-blue-400 font-bold text-center flex justify-center items-center h-[50px] w-[50px] rounded-md text-blue-700">
          <LocationEdit />
        </span>
        <span className="flex gap-2">Calutre Center</span>
      </div>
      <div className="flex justify-center items-center gap-2 mt-4">
        <button className="bg-white border-2 h-10 w-[150px]  flex items-center justify-center border-white rounded-md">
          <Calendar /> Add To Calender
        </button>
        <button
          onClick={() => setShowPopup(true)}
          className="bg-blue-700 text-white w-[150px] border-2 h-10 flex items-center justify-center border-white rounded-md"
        >
          <ShoppingBasket /> Book Now
        </button>
        <AnimatePresence>
          {showPopup && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={() => setShowPopup(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* المودال */}
              <motion.div
                className="
    fixed top-1/2 left-1/2
    -translate-x-1/2 -translate-y-1/2
    w-[90%] max-w-md bg-white rounded-2xl shadow-lg p-5 z-50
  "
                initial={{ y: 100, opacity: 0 }} // يبدأ من تحت
                animate={{ y: 0, opacity: 1 }} // يطلع للنص
                exit={{ y: 100, opacity: 0 }} // ينزل لتحت عند الغلق
                transition={{ duration: 0.5, type: "spring" }}
              >
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-lg font-bold">احجز الآن</h2>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="text-gray-500"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      عدد البالغين
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={adults}
                      onChange={(e) => setAdults(+e.target.value)}
                      className="w-full border rounded-md p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      اسم أحد البالغين
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border rounded-md p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      عدد الأطفال
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={children}
                      onChange={(e) => setChildren(+e.target.value)}
                      className="w-full border rounded-md p-2"
                    />
                  </div>

                  <div className="text-center font-bold mt-2">
                    الإجمالي: {totalPrice} جنيه
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => alert("تم الحجز ✅")}
                      className="flex-1 bg-blue-700 text-white py-2 rounded-md"
                    >
                      احجز الآن
                    </button>
                    <button
                      onClick={() => setShowPopup(false)}
                      className="flex-1 bg-gray-200 py-2 rounded-md"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <button className="mx-auto mt-4 bg-transparent w-[150px] border-1 text-blue-700 border-blue-700 h-10 flex items-center justify-center rounded-md">
        <Heart /> Add To wishlise
      </button>
      <h4>Event Details</h4>
      <ReadMoreText text="dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddcdc dlvlvknkv fk" />
      <ContactCards />
    </>
  );
}
