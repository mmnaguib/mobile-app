import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export type Offer = {
  id: string;
  image: string;
  title: string;
  description: string;
  tag1: string;
  tag2: string;
};

export const Offers: Offer[] = [
  {
    id: "1",
    image: "/assets/1.jpg",
    title: "🎉 Special Weekend Pass",
    description:
      "Enjoy more for less with our weekend pass—bring a friend and celebrate together!",
    tag1: "TOP PICKS",
    tag2: "ONGOING THIS MONTH",
  },
  {
    id: "2",
    image: "/assets/2.png",
    title: "🍴 Dine & Discover",
    description:
      "Taste the flavors of our exclusive dining offers and enjoy family nights out.",
    tag1: "FAMILY OFFER",
    tag2: "ONGOING THIS MONTH",
  },
  {
    id: "3",
    image: "/assets/3.png",
    title: "🍴 Dine & Discover",
    description:
      "Taste the flavors of our exclusive dining offers and enjoy family nights out.",
    tag1: "FAMILY OFFER",
    tag2: "ONGOING THIS MONTH",
  },
];

export default function HomeOffers() {
  return (
    <>
      <div className="bg-blue-700 px-4 pt-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-lg font-bold text-white">
            Offers of the Month
          </span>
          <Link to="/offers" className="text-sm text-white">
            Explore More
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-hide ">
        <div className="flex gap-4 bg-blue-700 px-4">
          {Offers.map((offer) => (
            <Link
              to={`/offerDetails/${offer.id}`}
              key={offer.id}
              className="min-w-[250px] max-w-[250px] flex-shrink-0 rounded-t-2xl overflow-hidden"
            >
              <div className="relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-60 object-cover rounded-t-xl"
                />
                <button className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white">
                  <Heart className="w-5 h-5 text-red-500" />
                </button>
                <div className="absolute bottom-2 left-2 flex gap-2 flex-wrap">
                  <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {offer.tag1}
                  </span>
                  <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {offer.tag2}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="pb-5 bg-gray-100 px-4">
          <div className="flex gap-4">
            {Offers.map((offer) => (
              <div
                key={offer.id}
                className="min-w-[250px] max-w-[250px] flex-shrink-0 bg-white rounded-b-2xl shadow p-3"
              >
                <h3 className="text-base font-bold text-gray-800 mb-1">
                  {offer.title}
                </h3>
                <p className="text-sm text-gray-500 leading-snug">
                  {offer.description}
                </p>
                <div className="flex justify-end mt-2">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
