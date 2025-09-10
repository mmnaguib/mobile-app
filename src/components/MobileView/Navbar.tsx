import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  // عناوين الصفحات
  const pageTitles: Record<string, string> = {
    "/": "",
    "/offers": "العروض",
    "/about": "عن الموقع",
    "/contact": "اتصل بنا",
    "/events": "الفاعليات",
  };

  const pageTitle = pageTitles[location.pathname] || "الصفحة";

  return (
    <div
      className={`fixed top-0 left-0 w-full flex justify-between items-center p-4 ${
        isHome ? "bg-transparent" : "bg-white"
      } z-50`}
    >
      <div className="flex items-center gap-3">
        {!isHome && (
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 rounded-full p-2"
          >
            ⬅️
          </button>
        )}
        <h1 className="text-lg font-bold">{!isHome && pageTitle}</h1>
      </div>

      <div className="flex gap-3">
        <Link to="/" className="bg-gray-200 rounded-full p-2">
          🔍
        </Link>
        <Link to="/" className="bg-gray-200 rounded-full p-2">
          ⭐
        </Link>
        <Link to="/" className="bg-gray-200 rounded-full p-2">
          👤
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
