import { SACRED_METALS } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import OrnamentDivider from "./OrnamentDivider";

export default function AboutSection() {
  const [mediaRef, mediaVisible] = useScrollReveal();
  const [copyRef, copyVisible] = useScrollReveal();

  return (
    <section id="about" className="pc-section pc-section--alt">
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Layered Architectural Temple Photography */}
          <div className="col-lg-6">
            <div
              ref={mediaRef}
              className={`pc-about-visual pc-reveal pc-reveal--left ${
                mediaVisible ? "is-visible" : ""
              }`}
            >
              <div className="pc-heritage-badge">
                <div className="pc-heritage-badge__num">1000+</div>
                <div className="pc-heritage-badge__label">Years of Lineage</div>
              </div>

              <div className="pc-temple-frame pc-corner-frame">
                <div className="pc-temple-frame__media">
                  <img
                    src={`${import.meta.env.BASE_URL}frames/ezgif-frame-048.jpg`}
                    alt="Luminous Panchaloha Nataraja sculpture bathed in golden temple light"
                    loading="lazy"
                    decoding="async"
                    width="1280"
                    height="720"
                  />
                </div>
              </div>

              {/* <div className="pc-about-inset">
                <img
                  src="/frames/ezgif-frame-004.jpg"
                  alt="Towering golden gopuram of Arunachaleswarar Temple at night"
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height="720"
                />
              </div> */}
            </div>
          </div>

          {/* Heritage Narrative */}
          <div className="col-lg-6">
            <div
              ref={copyRef}
              className={`pc-reveal pc-reveal--right ${copyVisible ? "is-visible" : ""}`}
              style={{ "--reveal-delay": "120ms" }}
            >
              <span className="pc-eyebrow">About Us</span>
              <h2 className="pc-section-title">
                Living Heritage of{" "}
                <span className="text-gradient-gold">Aimpon Silai</span>
              </h2>
              <p className="pc-section-subtitle">
                Born in the Chola temples of Tamil Nadu, consecrated for
                generations to come.
              </p>
              <OrnamentDivider align="start" />

              <p className="text-cream-muted mb-3">
                Panchaloha—known across Tamil Nadu as{" "}
                <em className="text-cream">Aimpon</em>—is a sacred five-metal
                alloy revered since the golden age of Chola bronze casting.
                Guided by the ancient scriptures of{" "}
                <em className="text-cream">Shilpa Shastra</em>, every sculpture
                is shaped not as a commodity, but as a living vessel of devotion
                and cosmic harmony.
              </p>
              <p className="text-cream-muted mb-4">
                Working alongside hereditary sthapatis, our atelier honours the
                single-pour lost-wax tradition (
                <em className="text-cream">Madhuchista Vidhana</em>). Because
                each earthen mould is broken open once the molten metal cools,
                no two sculptures will ever be identical—carrying the
                unmistakable warmth of human prayer and fire-forged permanence.
              </p>
              <p>
                மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ் நிறுவனத்தில், பாரம்பரியமும்
                பக்தியும் இணைந்த ஐம்பொன் சிலைகள் மற்றும் வெள்ளிப் பொருட்களைத்
                தரமான முறையில் தயாரித்து வழங்குகிறோம். விநாயகர், முருகர், அம்மன்
                உள்ளிட்ட பல்வேறு தெய்வங்களின் திருவுருவங்கள், மோதிரங்கள்,
                காப்புகள் மற்றும் பாரம்பரிய கைவினைப் பொருட்களை நுணுக்கமான
                வேலைப்பாடுகளுடன் உருவாக்குகிறோம். எங்கள் நோக்கம்: தரம்,
                நம்பிக்கை, பாரம்பரியம் ஆகியவற்றை ஒவ்வொரு படைப்பிலும்
                நிலைநிறுத்துவது.
              </p>

              {/* Key Heritage Stats */}
              <div className="row g-3 mb-4">
                <div className="col-6 col-sm-4">
                  <div className="pc-stat-card">
                    <div className="pc-stat-card__value">5</div>
                    <div className="pc-stat-card__label">Sacred Metals</div>
                  </div>
                </div>
                <div className="col-6 col-sm-4">
                  <div className="pc-stat-card">
                    <div className="pc-stat-card__value">100%</div>
                    <div className="pc-stat-card__label">Handcrafted</div>
                  </div>
                </div>
                <div className="col-12 col-sm-4">
                  <div className="pc-stat-card">
                    <div className="pc-stat-card__value">1-of-1</div>
                    <div className="pc-stat-card__label">Unique Mould</div>
                  </div>
                </div>
              </div>

              {/* The Five Sacred Metals */}
              <div className="pt-2">
                <div
                  className="font-display text-uppercase text-gold-bright mb-3"
                  style={{ fontSize: "0.7rem", letterSpacing: "0.2em" }}
                >
                  The Five Sacred Elements of Panchaloha
                </div>
                <div className="pc-metals-grid">
                  {SACRED_METALS.map((metal) => (
                    <div
                      key={metal.name}
                      className="pc-metal-chip"
                      title={metal.meaning}
                    >
                      <div
                        className="pc-metal-chip__swatch"
                        style={{ background: metal.gradient }}
                        aria-hidden="true"
                      />
                      <div className="pc-metal-chip__name">{metal.name}</div>
                      <div className="pc-metal-chip__tamil">{metal.tamil}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
