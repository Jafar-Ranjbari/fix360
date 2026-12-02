import { FaPhoneAlt } from "react-icons/fa";
import { SITE } from "../lib/site";

export default function FloatingCallButton() {
  return (
    <a
      href={`tel:${SITE.phone}`}
      className="
        fixed bottom-6 right-6 z-50
        w-16 h-16 sm:w-18 sm:h-18
        bg-green-500 hover:bg-green-600
        rounded-full
        flex items-center justify-center
        text-white
        shadow-2xl
        transition-all duration-300
        active:scale-90
        animate-bounce
      "
      aria-label="Soita Wrench24"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
      <FaPhoneAlt className="relative text-2xl sm:text-3xl" />
    </a>
  );
}
