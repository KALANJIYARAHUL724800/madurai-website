
import { useEffect, useState } from "react";
import { Flame, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/siteData";

const WHATSAPP_NUMBER = "919942278911";

const WHATSAPP_MESSAGE =
  "Hello, I am interested in your Aimpon Sculptures. I would like to know more about your collections and pricing.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="25" height="25" fill="currentColor">
      <path d="M16 2.5A13.5 13.5 0 0 0 4.4 22.8L2.5 29.5l6.9-1.8A13.5 13.5 0 1 0 16 2.5Zm0 24.5a11 11 0 0 1-5.6-1.5l-.4-.2-4.1 1.1 1.1-4.1-.3-.4A11 11 0 1 1 16 27Zm6-8.2c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.7.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.7l.5-.5c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.8-1.8-1-2.4-.3-.7-.5-.6-.8-.6h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.2-1.1 2.8s1.2 3.2 1.4 3.4c.1.2 2.3 3.6 5.6 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4Z"/>
    </svg>
  );
}
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const scrollPos = window.scrollY + 140;
      let current = "home";

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <header
        className={`pc-navbar ${
          scrolled || menuOpen ? "pc-navbar--scrolled" : ""
        }`}
      >
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">

            {/* Brand */}
            <a
              href="#home"
              className="pc-brand"
              onClick={(e) => handleLinkClick(e, "home")}
              aria-label="மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ் Home"
            >
              <span className="pc-brand__emblem" aria-hidden="true">
                <Flame size={18} strokeWidth={1.6} />
              </span>

              <span className="pc-brand__text">
                <span className="pc-brand__name">
                  மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ்
                </span>
                <span className="pc-brand__sub">
                  Aimpon Silai · Tamil Heritage
                </span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav
              className="d-none d-lg-flex align-items-center"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`pc-nav-link ${
                    activeId === link.id
                      ? "pc-nav-link--active"
                      : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}

              {/* Desktop WhatsApp Enquiry */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pc-whatsapp-enquiry"
                aria-label="Enquire on WhatsApp"
              >
                <WhatsAppIcon />
                <span>Enquire</span>
              </a>
            </nav>

            {/* Mobile Toggler */}
            <button
              type="button"
              className="pc-nav-toggler d-lg-none"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="pc-mobile-menu d-lg-none"
          aria-label="Mobile navigation"
        >
          <ul className="list-unstyled mb-0 text-center d-flex flex-column align-items-center gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`pc-nav-link d-inline-block ${
                    activeId === link.id
                      ? "pc-nav-link--active"
                      : ""
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pc-whatsapp-enquiry"
              >
                <WhatsAppIcon />
                <span>Enquire Now</span>
              </a>
            </li>
          </ul>
        </nav>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="pc-whatsapp-float"
        aria-label="Chat with us on WhatsApp"
        title="Enquire on WhatsApp"
      >
        <WhatsAppIcon />
        <span className="pc-whatsapp-tooltip">Enquire Now</span>
      </a>
    </>
  );
}
