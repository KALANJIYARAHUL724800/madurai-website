import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { SCULPTURE_CATEGORIES, SCULPTURES } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import OrnamentDivider from "./OrnamentDivider";

function SculptureCard({ sculpture, delay, onSelect }) {
  const [ref, visible] = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`col-12 col-md-6 col-lg-4 pc-reveal ${visible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      <article className="pc-sculpture-card h-100">
        <div className="pc-sculpture-card__media">
          <img
            src={sculpture.image}
            alt={sculpture.alt}
            loading="lazy"
            decoding="async"
            width="800"
            height="600"
          />
          <div className="pc-sculpture-card__scrim" aria-hidden="true" />
          <span className="pc-sculpture-card__tag">{sculpture.badge}</span>
        </div>

        <div className="pc-sculpture-card__body">
          <h3 className="pc-sculpture-card__title">{sculpture.name}</h3>
          <div className="pc-sculpture-card__epithet">{sculpture.epithet}</div>
          <p className="pc-sculpture-card__text">{sculpture.description}</p>

          <div className="pc-sculpture-card__footer">
            <span className="pc-sculpture-card__meta">
              Height: {sculpture.heightRange}
            </span>
            <button
              type="button"
              className="pc-link-gold"
              onClick={() => onSelect(sculpture)}
              aria-label={`View details for ${sculpture.name}`}
            >
              View Details
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function SculpturesSection({ onInquire }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [headerRef, headerVisible] = useScrollReveal();

  const filtered =
    activeCategory === "All"
      ? SCULPTURES
      : SCULPTURES.filter((item) => item.category === activeCategory);

  // Close modal cleanly with Escape key & lock background scroll
  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

 

const handleCommissionClick = () => {
  if (!selected) return;

  const baseUrl = "https://madurai-website.netlify.app";

  // Product image URL with proper encoding
  const imagePath = selected.image?.startsWith("/")
    ? selected.image
    : `/${selected.image}`;

  const imageUrl = `${baseUrl}${imagePath
    .split("/")
    .map((part, index) =>
      index === 0 ? part : encodeURIComponent(decodeURIComponent(part))
    )
    .join("/")}`;

  const message = `
Hello, I am interested in commissioning this sculpture.

Product: ${selected.name}
Category: ${selected.category}
Collection: ${selected.badge}
Description: ${selected.description}
Material: ${selected.specifications.alloy}
Technique: ${selected.specifications.technique}
Dimensions: ${selected.heightRange || selected.sizeRange || selected.lengthRange || "Custom"}
Finish: ${selected.finish}
Lead Time: ${selected.specifications.leadTime}

Please share the price and availability.

View Product Image:
${imageUrl}
`;

  const whatsappNumber = "919942278911";

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  setSelected(null);
};


  return (
    <section id="sculptures" className="pc-section pc-section--sanctum">
      <div className="container">
        {/* Section Heading */}
        <div
          ref={headerRef}
          className={`text-center mb-5 pc-reveal ${headerVisible ? "is-visible" : ""}`}
        >
          <span className="pc-eyebrow">Our Sculptures</span>
          <h2 className="pc-section-title">
            Sacred <span className="text-gradient-gold">Collections</span>
          </h2>
          <p className="pc-section-subtitle">
            Heirloom bronze &amp; antique gold icons sculpted in Agamic
            proportion.
          </p>
          <OrnamentDivider />
          <p className="pc-section-lead">
            From the cosmic rhythm of Nataraja to bespoke sanctum deities, each
            commission is cast individually in traditional five-metal Aimpon for
            temples, collectors, and private sanctums worldwide.
          </p>
          <span className="pc-eyebrow">எங்கள் சிற்பப் படைப்புகள்</span>
          <h2 className="pc-section-title">
            <span className="text-gradient-gold">
              தெய்வீகத் திருமேனிகளின் தொகுப்பு
            </span>
          </h2>
          <p className="pc-section-subtitle">
            பாரம்பரியக் கலைநயத்துடன் வடிவமைக்கப்பட்ட ஐம்பொன் திருவுருவங்கள்.
          </p>
          <OrnamentDivider />
          <p className="pc-section-lead">
            நடராஜர் முதல் விநாயகர், முருகர், அம்மன் மற்றும் பல்வேறு தெய்வத்
            திருமேனிகள் வரை, ஒவ்வொரு சிலையும் பாரம்பரிய ஐம்பொன் கைவினை முறையில்
            நுணுக்கமாக உருவாக்கப்படுகிறது. கோவில்கள், இல்லங்கள் மற்றும் ஆன்மீகப்
            பயன்பாட்டிற்காகத் தரமான சிலைகளை வழங்குகிறோம்.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="pc-filter-bar mb-5"
          role="tablist"
          aria-label="Filter sculptures"
        >
          {SCULPTURE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`pc-filter-btn ${activeCategory === category ? "is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Bootstrap 5 Grid */}
        <div className="row g-4 justify-content-center">
          {filtered.map((sculpture, index) => (
            <SculptureCard
              key={sculpture.id}
              sculpture={sculpture}
              delay={(index % 3) * 90}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Sculpture Detail Modal */}
      {selected && (
        <div
          className="pc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sculpture-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="pc-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pc-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close sculpture details"
            >
              <X size={18} />
            </button>

            <div className="row g-0 align-items-stretch">
              <div className="col-lg-6">
                <div
                  className="h-100"
                  style={{ minHeight: 260, background: "#090806" }}
                >
                  <img
                    src={selected.image}
                    alt={selected.alt}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", display: "block" }}
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="p-4 p-md-5 d-flex flex-column h-100 justify-content-between">
                  <div>
                    <span className="pc-eyebrow mb-2">
                      <Sparkles size={12} /> {selected.badge}
                    </span>
                    <h3
                      id="sculpture-modal-title"
                      className="font-display text-cream mb-1"
                      style={{ fontSize: "1.85rem", letterSpacing: "0.06em" }}
                    >
                      {selected.name}
                    </h3>
                    <p className="font-serif fst-italic text-gold-bright fs-5 mb-3">
                      {selected.epithet}
                    </p>
                    <p
                      className="text-cream-muted small mb-4"
                      style={{ lineHeight: 1.75 }}
                    >
                      {selected.description}
                    </p>

                    <div
                      className="border-top pt-3 mb-4"
                      style={{ borderColor: "rgba(201,154,69,0.22)" }}
                    >
                      <div className="row g-2 small">
                        <div
                          className="col-sm-4 text-gold-bright font-display"
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.12em",
                          }}
                        >
                          ALLOY
                        </div>
                        <div className="col-sm-8 text-cream-muted">
                          {selected.specifications.alloy}
                        </div>

                        <div
                          className="col-sm-4 text-gold-bright font-display"
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.12em",
                          }}
                        >
                          TECHNIQUE
                        </div>
                        <div className="col-sm-8 text-cream-muted">
                          {selected.specifications.technique}
                        </div>

                        <div
                          className="col-sm-4 text-gold-bright font-display"
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.12em",
                          }}
                        >
                          PROPORTIONS
                        </div>
                        <div className="col-sm-8 text-cream-muted">
                          {selected.specifications.proportions}
                        </div>

                        <div
                          className="col-sm-4 text-gold-bright font-display"
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.12em",
                          }}
                        >
                          DIMENSIONS
                        </div>
                        <div className="col-sm-8 text-cream-muted">
                          {selected.heightRange} · {selected.finish}
                        </div>

                        <div
                          className="col-sm-4 text-gold-bright font-display"
                          style={{
                            fontSize: "0.68rem",
                            letterSpacing: "0.12em",
                          }}
                        >
                          LEAD TIME
                        </div>
                        <div className="col-sm-8 text-cream-muted">
                          {selected.specifications.leadTime}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="pc-btn-gold"
                      onClick={handleCommissionClick}
                    >
                      Inquire for Commission
                      <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="pc-btn-outline"
                      onClick={() => setSelected(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
