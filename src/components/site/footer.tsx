import { Button } from "@/components/ui/button";
import { CONTACT, SOCIAL } from "@/lib/site-data";
import logoImg from "@/assets/logo-caeris.webp";
import { Phone, Mail, ArrowUp } from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Only render social icons that have real URLs
  const socialLinks = [
    { href: SOCIAL?.instagram, icon: FaInstagram, label: "Instagram" },
    { href: SOCIAL?.facebook, icon: FaFacebookF, label: "Facebook" },
    { href: SOCIAL?.youtube, icon: FaYoutube, label: "YouTube" },
    { href: CONTACT?.whatsappHref, icon: FaWhatsapp, label: "WhatsApp" },
  ].filter((s) => s.href);

  return (
    <footer className="bg-background text-foreground relative pt-6 md:pt-12 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-8 px-4 sm:px-8 md:px-12">
      <div className="max-w-[90rem] mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:grid-cols-3 gap-x-3 gap-y-5 sm:gap-4 md:gap-8 mb-6 md:mb-8">
          <div className="flex min-w-0 flex-col text-left [overflow-wrap:anywhere]">
            <h3 className="text-xs md:text-sm font-bold tracking-widest uppercase mb-2 md:mb-4 text-foreground/90">
              Address
            </h3>
            <p className="text-xs min-[375px]:text-[13px] md:text-sm leading-relaxed md:leading-loose text-foreground/70 font-medium whitespace-pre-line max-w-[200px]">
              {CONTACT?.address?.split(", ").join("\n")}
            </p>
          </div>

          {/* Center: Logo & Tagline + Social */}
          <div className="col-span-2 md:col-span-1 flex items-center justify-between sm:flex-col md:justify-start text-center order-first md:order-none max-md:border-b max-md:border-foreground/15 max-md:pb-4">
            <img
              src={logoImg}
              alt="Caeris Homes Logo"
              className="h-16 sm:h-16 md:h-20 w-auto object-contain sm:mb-2 md:mb-4 filter dark:invert"
            />
            <div className="text-xs min-[375px]:text-[13px] md:text-sm text-foreground/80 font-medium mb-2 md:mb-4 max-w-sm hidden sm:block">
              <span className="block font-bold text-[#C8A45D] mb-1">Care in Every Detail</span>
              Quality construction is our principle, our promise, and our priority.
            </div>

            {/* Social Icons */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-2 sm:gap-3 sm:mt-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <Button key={s.label} asChild variant="plain" size="auto">
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-foreground/15 flex items-center justify-center text-foreground/60 hover:text-[#C8A45D] hover:border-[#C8A45D] transition-colors"
                        aria-label={s.label}
                      >
                        <Icon size={14} />
                      </a>
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Contact */}
          <div className="flex min-w-0 flex-col items-end text-right">
            <h3 className="text-xs md:text-sm font-bold tracking-widest uppercase mb-2 md:mb-4 text-foreground/90">
              Contact
            </h3>
            <div className="space-y-2 md:space-y-3 flex max-w-full flex-col items-end [overflow-wrap:anywhere]">
              <a
                href={CONTACT?.phoneHref}
                className="flex items-center gap-1 md:gap-3 text-xs min-[375px]:text-[13px] md:text-sm text-foreground/70 hover:text-[#C8A45D] transition-colors font-medium"
              >
                <Phone className="w-3 h-3 md:w-4 md:h-4 hidden sm:block" />
                <span>{CONTACT?.phone}</span>
              </a>
              <a
                href={`tel:${CONTACT?.phone2?.replace(/\D/g, "")}`}
                className="flex items-center gap-1 md:gap-3 text-xs min-[375px]:text-[13px] md:text-sm text-foreground/70 hover:text-[#C8A45D] transition-colors font-medium"
              >
                <Phone className="w-3 h-3 md:w-4 md:h-4 hidden sm:block" />
                <span>{CONTACT?.phone2}</span>
              </a>
              <a
                href={`mailto:${CONTACT?.email}`}
                className="flex items-center gap-1 md:gap-3 text-xs min-[375px]:text-[13px] md:text-sm text-foreground/70 hover:text-[#C8A45D] transition-colors font-medium mt-1 md:mt-2"
              >
                <Mail className="w-3 h-3 md:w-4 md:h-4 hidden sm:block" />
                <span className="min-w-0">{CONTACT?.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#C8A45D]/30 pt-3 md:pt-6 grid grid-cols-[1fr_auto] items-center gap-x-2 md:flex md:justify-between md:gap-6">
          <p className="text-sm text-foreground/60 font-medium">© Caeris Homes 2026</p>

          <Button
            variant="plain"
            size="auto"
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-foreground/5 transition-colors text-foreground/80 hover:text-[#C8A45D]"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>

          <p className="col-span-2 text-xs md:text-sm text-foreground/60 font-medium">
            Designed and Developed by{" "}
            <a
              href="https://webapporbis.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A45D] underline-offset-4 hover:underline focus-visible:underline"
            >
              Webapp Orbis
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
