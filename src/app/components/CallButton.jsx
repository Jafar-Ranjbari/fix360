import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { SITE } from "../lib/site";

const CallButton = ({ phone = SITE.phone, label = "Soita" }) => {
  return (
    <a
      href={`tel:${phone}`}
      dir="ltr"
      className="inline-flex flex-row items-center justify-center gap-3
      bg-red-600 hover:bg-red-700 text-white rounded-xl
      px-8 py-4 text-lg sm:text-xl font-bold
      shadow-lg transition duration-300
      focus:ring-2 focus:ring-red-400 active:scale-95
      animate-callShake"
    >
      <span className="relative flex items-center justify-center">
        <span className="animate-ping absolute h-6 w-6 rounded-full bg-white opacity-70"></span>
        <FaPhoneAlt className="relative text-2xl sm:text-3xl" />
      </span>

      <span className="whitespace-nowrap">{phone}</span>
      <span className="sm:inline">{label}</span>
    </a>
  );
};

export default CallButton;
