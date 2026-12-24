
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import {
  SCULPTURE_CATEGORIES,
  SCULPTURES,
} from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import OrnamentDivider from "./OrnamentDivider";

// ==========================================
// SCULPTURE CARD
// ==========================================

function SculptureCard({ sculpture, delay, onSelect }) {
  const [ref, visible] = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`col-6 col-md-4 col-lg-2 pc-reveal ${
        visible ? "is-visible" : ""
      }`}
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

          <div
            className="pc-sculpture-card__scrim"
            aria-hidden="true"
          />

          <span className="pc-sculpture-card__tag">
            {sculpture.badge}
          </span>
        </div>

        <div className="pc-sculpture-card__body">
          <h3 className="pc-sculpture-card__title">
            {sculpture.name}
          </h3>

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

// ==========================================
// MAIN SCULPTURES SECTION
// ==========================================

export default function SculpturesSection({ onInquire }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [headerRef, headerVisible] = useScrollReveal();

  // ========================================
  // CATEGORY FILTER
  // ========================================

  const filtered =
    activeCategory === "All"
      ? SCULPTURES
      : SCULPTURES.filter(
          (item) => item.category === activeCategory
        );

  // ========================================
  // RESPONSIVE ITEMS PER PAGE
  // Mobile / Tablet = 12
  // Desktop = 8
  // ========================================

 const getItemsPerPage = () => 18;

  const [itemsPerPage, setItemsPerPage] = useState(
    getItemsPerPage
  );

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ========================================
  // PAGINATION CALCULATION
  // ========================================

  const totalPages = Math.ceil(
    filtered.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedSculptures = filtered.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Reset page if current page exceeds available pages
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  // ========================================
  // CATEGORY CHANGE
  // ========================================

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  // ========================================
  // PAGE CHANGE
  // ========================================

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("sculptures")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ========================================
  // MODAL ESCAPE + BODY SCROLL LOCK
  // ========================================

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  // ========================================
  // WHATSAPP COMMISSION ENQUIRY
  // ========================================

  const handleCommissionClick = () => {
    if (!selected) return;

    const baseUrl = "https://madurai-website.netlify.app";

    const imagePath = selected.image?.startsWith("/")
      ? selected.image
      : `/${selected.image}`;

    const imageUrl = `${baseUrl}${imagePath
      .split("/")
      .map((part, index) =>
        index === 0
          ? part
          : encodeURIComponent(decodeURIComponent(part))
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
Dimensions: ${
      selected.heightRange ||
      selected.sizeRange ||
      selected.lengthRange ||
      "Custom"
    }
Finish: ${selected.finish}
Lead Time: ${selected.specifications.leadTime}

Please share the price and availability.

View Product Image:
${imageUrl}
`;

    const whatsappNumber = "919942278911";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setSelected(null);
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <section
      id="sculptures"
      className="pc-section pc-section--sanctum"
    >
      <div className="container">

        {/* SECTION HEADING */}

        <div
          ref={headerRef}
          className={`text-center mb-5 pc-reveal ${
            headerVisible ? "is-visible" : ""
          }`}
        >
          <span className="pc-eyebrow">
            Our Sculptures
          </span>

          <h2 className="pc-section-title">
            Sacred{" "}
            <span className="text-gradient-gold">
              Collections
            </span>
          </h2>

          <p className="pc-section-subtitle">
            Heirloom bronze &amp; antique gold icons sculpted
            in Agamic proportion.
          </p>

          <OrnamentDivider />

          <p className="pc-section-lead">
            From the cosmic rhythm of Nataraja to bespoke
            sanctum deities, each commission is cast
            individually in traditional five-metal Aimpon
            for temples, collectors, and private sanctums
            worldwide.
          </p>

          <span className="pc-eyebrow">
            எங்கள் சிற்பப் படைப்புகள்
          </span>

          <h2 className="pc-section-title">
            <span className="text-gradient-gold">
              தெய்வீகத் திருமேனிகளின் தொகுப்பு
            </span>
          </h2>

          <p className="pc-section-subtitle">
            பாரம்பரியக் கலைநயத்துடன் வடிவமைக்கப்பட்ட
            ஐம்பொன் திருவுருவங்கள்.
          </p>

          <OrnamentDivider />

          <p className="pc-section-lead">
            நடராஜர் முதல் விநாயகர், முருகர், அம்மன் மற்றும்
            பல்வேறு தெய்வத் திருமேனிகள் வரை, ஒவ்வொரு சிலையும்
            பாரம்பரிய ஐம்பொன் கைவினை முறையில் நுணுக்கமாக
            உருவாக்கப்படுகிறது. கோவில்கள், இல்லங்கள் மற்றும்
            ஆன்மீகப் பயன்பாட்டிற்காகத் தரமான சிலைகளை
            வழங்குகிறோம்.
          </p>
        </div>

        {/* CATEGORY FILTER */}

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
              className={`pc-filter-btn ${
                activeCategory === category
                  ? "is-active"
                  : ""
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT COUNT */}

        <div className="pc-product-count mb-3">
          Showing{" "}
          {filtered.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(
            startIndex + itemsPerPage,
            filtered.length
          )}
          {" of "}
          {filtered.length} sculptures
        </div>

        {/* SCULPTURE GRID */}

        <div className="row g-4 justify-content-center">
          {paginatedSculptures.map((sculpture, index) => (
            <SculptureCard
              key={sculpture.id}
              sculpture={sculpture}
              delay={(index % 3) * 90}
              onSelect={setSelected}
            />
          ))}
        </div>

        {/* EMPTY STATE */}

        {filtered.length === 0 && (
          <div className="text-center py-5">
            <h3 className="text-cream">
              No sculptures found
            </h3>

            <p className="text-cream-muted">
              Please select another category.
            </p>
          </div>
        )}

        {/* PAGINATION */}

        {totalPages > 1 && (
          <nav
            className="pc-pagination"
            aria-label="Sculpture pages"
          >
            <button
              type="button"
              className="pc-page-btn pc-page-prev"
              disabled={currentPage === 1}
              onClick={() =>
                handlePageChange(currentPage - 1)
              }
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                className={`pc-page-btn ${
                  currentPage === page ? "active" : ""
                }`}
                aria-current={
                  currentPage === page ? "page" : undefined
                }
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              className="pc-page-btn pc-page-next"
              disabled={currentPage === totalPages}
              onClick={() =>
                handlePageChange(currentPage + 1)
              }
            >
              Next
            </button>
          </nav>
        )}

      </div>

      {/* =====================================
          SCULPTURE DETAIL MODAL
      ===================================== */}

      {selected && (
        <div
          className="pc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sculpture-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="pc-lightbox"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pc-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close sculpture details"
            >
              <X size={18} />
            </button>

            <div className="row g-0 align-items-stretch">

              {/* MODAL IMAGE */}

              <div className="col-lg-6">
                <div
                  className="h-100"
                  style={{
                    minHeight: 260,
                    background: "#090806",
                  }}
                >
                  <img
                    src={selected.image}
                    alt={selected.alt}
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>

              {/* MODAL DETAILS */}

              <div className="col-lg-6">
                <div className="p-4 p-md-5 d-flex flex-column h-100 justify-content-between">

                  <div>
                    <span className="pc-eyebrow mb-2">
                      <Sparkles size={12} />{" "}
                      {selected.badge}
                    </span>

                    <h3
                      id="sculpture-modal-title"
                      className="font-display text-cream mb-1"
                      style={{
                        fontSize: "1.85rem",
                        letterSpacing: "0.06em",
                      }}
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
                      style={{
                        borderColor: "rgba(201,154,69,0.22)",
                      }}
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
                          {selected.heightRange} ·{" "}
                          {selected.finish}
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

                  {/* MODAL ACTIONS */}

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
