import React from "react";
import { Link } from "react-router-dom";
import { Visas } from "./Visas";

const VisaTypes = () => {
  return (
    <>
      <div className="bg-blue-600 text-white rounded-md p-4">
        <h4>Tourist Visa</h4>
        <p>Perfict for leisure travel,Perfict for leisure travel,</p>
        <ul className="list-disc px-8">
          <li>valid for 90 days</li>
          <li>Single or Multiple Entry</li>
          <li>Processing: 3-5 working day</li>
        </ul>
        <div className="flex justify-center items-center gap-2 mt-4">
          <Link
            className="bg-transparent border-2 h-10 w-[150px]  flex items-center justify-center border-white rounded-md"
            to="/visaRequirements"
          >
            Requirements
          </Link>
          <Link
            className="bg-white text-blue-700 w-[150px] border-2 h-10 flex items-center justify-center border-white rounded-md"
            to="/visaApply"
          >
            Applay
          </Link>
        </div>
      </div>
    </>
  );
};

export default VisaTypes;
