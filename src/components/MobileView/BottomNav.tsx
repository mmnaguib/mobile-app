import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { title: "Home", icon: "🏠", path: "/" },
  { title: "Event", icon: "📅", path: "/events" },
  { title: "Sports", icon: "🏟️", path: "/sports" },
  { title: "Discover", icon: "🧭", path: "/discover" },
  { title: "Services", icon: "📦", path: "/services" },
];

const BottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 h-[80px] w-full bg-white shadow-inner flex justify-around p-2 z-50 items-center">
      {navItems.map((item) => (
        <NavLink
          key={item.title}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center text-sm ${
              isActive ? "text-red-500 font-bold" : "text-gray-600"
            }`
          }
        >
          <div className="text-xl">{item.icon}</div>
          <span>{item.title}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;
