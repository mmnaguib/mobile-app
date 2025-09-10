import { Clock, Heart, LocationEdit } from "lucide-react";
import { useParams } from "react-router-dom";
import ContactCards from "../../../components/MobileView/ContactCards";
import { Offers } from "../../../components/MobileView/HomeOffers";

export default function OfferDetaials() {
  const { id } = useParams();
  const Offer = Offers.find((f) => f.id === id);

  if (!Offer) return <div>لا يوجد حدث بهذا الـ ID</div>;

  return (
    <>
      <div key={Offer.id} className="min-w-full max-w-full flex-shrink-0 mb-4">
        <div className="relative">
          <img
            src={Offer.image}
            alt={Offer.title}
            className="w-full h-100 object-cover rounded-2xl"
          />
          <button className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white">
            <Heart className="w-5 h-5 text-red-500" />
          </button>
          <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-2 rounded-b-2xl">
            <div className="flex justify-between text-xs">
              <span className="font-bold">{Offer.title}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        <span className="bg-green-400 rounded-full px-2 py-2 flex gap-2">
          <Clock />
          {Offer.tag2}
        </span>
        <span className="bg-red-400 rounded-full px-2 py-2">{Offer.tag1}</span>
      </div>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <span className="bg-blue-400 font-bold text-center flex justify-center items-center h-[50px] w-[50px] rounded-md text-blue-700">
          <LocationEdit />
        </span>
        <span className="flex gap-2">Calutre Center</span>
      </div>

      <ContactCards />
    </>
  );
}
