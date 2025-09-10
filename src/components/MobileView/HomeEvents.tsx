import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export type Event = {
  id: string;
  image: string;
  title: string;
  date: string;
};

export const events: Event[] = [
  {
    id: "1",
    image: "/assets/1.jpg",
    title: "حفل موسيقي",
    date: "2025-09-10",
  },
  {
    id: "2",
    image: "/assets/2.png",
    title: "معرض فنون",
    date: "2025-09-15",
  },
  {
    id: "3",
    image: "/assets/3.png",
    title: "مباراة كرة",
    date: "2025-09-20",
  },
];

export default function HomeEvents() {
  return (
    <div className="px-4 bg-gray-100 mb-10">
      <div className="flex items-center justify-between mb-4">
        <span className="text-lg font-bold text-black">
          Events of the Month
        </span>
        <Link to="/events" className="text-sm text-blue-500">
          Explore More
        </Link>
      </div>
      <div className="overflow-x-auto scrollbar-hide flex gap-4">
        {events.map((event) => (
          <Link
            to={`/eventDetails/${event.id}`}
            key={event.id}
            className="min-w-[230px] max-w-[230px] flex-shrink-0"
          >
            <div className="relative">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-50 object-cover rounded-2xl"
              />
              {/* القلب */}
              <button className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white">
                <Heart className="w-5 h-5 text-red-500" />
              </button>
              {/* النص أسفل الصورة */}
              <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-2 rounded-b-2xl">
                <div className="flex justify-between text-xs">
                  <span className="font-bold">{event.title}</span>
                  <span>{event.date}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
