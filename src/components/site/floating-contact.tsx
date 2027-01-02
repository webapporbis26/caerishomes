import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";
import { CONTACT } from "@/lib/site-data";

export function FloatingContact() {
  return (
    <div className="fixed bottom-0 inset-x-0 md:left-auto md:bottom-6 md:right-6 z-50 grid grid-cols-3 md:flex bg-[#292E35] text-white font-medium shadow-[0_-1px_0_#ffffff40] md:shadow-none md:bg-transparent pb-[env(safe-area-inset-bottom)]">
      {/* WhatsApp — small round button */}
      <Button asChild variant="plain" size="auto">
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[52px] items-center justify-center gap-1 bg-[#166345] hover:bg-[#105238] sm:gap-2 md:size-12 md:rounded-full md:shadow-lg md:transition-transform md:hover:scale-110 md:active:scale-95"
          aria-label="WhatsApp Us"
        >
          <FaWhatsapp size={21} />
          <span className="text-xs min-[375px]:text-sm md:hidden">WhatsApp</span>
        </a>
      </Button>

      <Button asChild variant="plain" size="auto">
        <a
          href={CONTACT.phoneHref}
          className="flex h-[52px] items-center justify-center gap-2 border-x border-white/25 bg-[#363D47] text-sm hover:bg-[#252B33] md:hidden"
        >
          <Phone size={16} />
          Call
        </a>
      </Button>
      <Button asChild variant="plain" size="auto">
        <a
          href="/contact"
          className="flex h-[52px] items-center justify-center bg-[#e7cd99] text-sm text-black hover:bg-[#dbbc80] md:hidden"
        >
          Enquire ↗
        </a>
      </Button>
    </div>
  );
}
