import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";
import { CONTACT } from "@/lib/site-data";

export function FloatingContact() {
  return (
    <div className="fixed bottom-0 inset-x-0 md:left-auto md:bottom-6 md:right-6 z-50 flex justify-evenly items-center bg-foreground text-background md:bg-transparent pb-[env(safe-area-inset-bottom)]">
      {/* WhatsApp — small round button */}
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 md:flex-none gap-2 h-12 md:w-12 md:bg-[#166345] hover:bg-[#128C7E] text-background md:text-white md:rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95"
        aria-label="WhatsApp Us"
      >
        <FaWhatsapp size={21} />
        <span className="md:hidden text-sm">WhatsApp</span>
      </a>

      <a
        href={CONTACT.phoneHref}
        className="md:hidden flex-1 flex gap-2 justify-center items-center text-sm h-12"
      >
        <Phone size={16} />
        Call
      </a>
      <a
        href="/contact"
        className="md:hidden flex-1 text-center bg-[#e7cd99] text-black text-sm py-4"
      >
        Enquire ↗
      </a>
    </div>
  );
}
