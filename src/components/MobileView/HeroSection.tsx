import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

const images = [
  {
    src: "/assets/1.jpg",
    title: "Discover the heart of Kuwait",
  },
  {
    src: "/assets/2.png",
    title: "Experience the culture of Kuwait",
  },
  {
    src: "/assets/3.png",
    title: "Plan your amazing trip",
  },
];
const HeroSection: React.FC = () => {
  return (
    <div className="relative w-full h-[550px]">
      <Swiper
        pagination={{ clickable: true }}
        autoplay={{ delay: 10000 }}
        loop
        modules={[Pagination, Autoplay]}
        className="h-full"
      >
        {images.map((item, i) => (
          <SwiperSlide key={i}>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${item.src})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6">
                <h2 className="text-white text-2xl font-bold mb-4">
                  {item.title}
                </h2>
                <Link
                  to="/explore"
                  className="bg-red-500 mb-5 w-[200px] text-white px-6 py-2 rounded-xl shadow-lg hover:bg-red-600"
                >
                  Explore
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSection;
