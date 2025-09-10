import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MobileLayout from "./components/MobileView/MobileLayout";
import HomePage from "./pages/MobileView/HomePage";
import EventsPage from "./pages/MobileView/Events/EventsPage";
import SportsPage from "./pages/MobileView/SportsPage";
import DiscoverPage from "./pages/MobileView/DiscoverPage";
import About from "./pages/MobileView/About";
import Explore from "./pages/MobileView/Explore";
import GetVisa from "./pages/MobileView/Visa/Index";
import VisaRequirements from "./pages/MobileView/Visa/VisaRequirements";
import VisaApply from "./pages/MobileView/Visa/VisaApply";
import VisaDetails from "./pages/MobileView/Visa/VisaDetails";
import ViewVisa from "./pages/MobileView/Visa/ViewVisa";
import PlanTrip from "./pages/MobileView/PlanTrip";
import FindFights from "./pages/MobileView/PlanTrip/FindFights";
import FindHotels from "./pages/MobileView/PlanTrip/FindHotels";
import EventDetails from "./pages/MobileView/Events/EventDetails";
import OfferDetails from "./pages/MobileView/Offers/OfferDetails";
import OffersPage from "./pages/MobileView/Offers/OffersPage";

const App: React.FC = () => {
  return (
    <Router>
      {/* موبايل فقط */}
      <div className="block md:hidden">
        <Routes>
          <Route element={<MobileLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/eventDetails/:id" element={<EventDetails />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/offerDetails/:id" element={<OfferDetails />} />
            <Route path="/sports" element={<SportsPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/getVisa" element={<GetVisa />} />
            <Route path="/visaRequirements" element={<VisaRequirements />} />
            <Route path="/visaApply" element={<VisaApply />} />
            <Route path="/visaDetails" element={<VisaDetails />} />
            <Route path="/visaView" element={<ViewVisa />} />
            <Route path="/planTrip" element={<PlanTrip />} />
            <Route path="/findFights" element={<FindFights />} />
            <Route path="/findHotels" element={<FindHotels />} />
          </Route>
        </Routes>
      </div>

      <div className="hidden md:flex items-center justify-center h-screen">
        <h1 className="text-3xl font-bold text-blue-600">
          Desktop version coming soon 🌍
        </h1>
      </div>
    </Router>
  );
};

export default App;
