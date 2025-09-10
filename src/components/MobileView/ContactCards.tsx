import { Mail, PhoneCall, WholeWord } from "lucide-react";
import React from "react";

const ContactCards = () => {
  return (
    <>
      <h4>Contacts</h4>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <PhoneCall /> +01258855555, 2555444
      </div>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <Mail /> ind@ddd.com
      </div>
      <div className="flex items-center bg-white gap-8 rounded-xl shadow p-4 my-2">
        <WholeWord /> www.dddd.com
      </div>
    </>
  );
};

export default ContactCards;
