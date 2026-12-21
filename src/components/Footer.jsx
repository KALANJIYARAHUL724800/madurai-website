import { ArrowUp, Flame } from 'lucide-react'
import { NAV_LINKS, SCULPTURES } from '../data/siteData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const scrollTo = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="pc-footer">
      <div className="container">
        <div className="row g-4 pb-5">
          {/* Brand Column */}
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="pc-brand__emblem" aria-hidden="true">
                <Flame size={18} strokeWidth={1.6} />
              </span>
              <div>
                <div className="pc-brand__name">PANCHOLOHA CRAFT</div>
                <div className="pc-brand__sub">Aimpon Silai · Traditional Temple Bronzes</div>
              </div>
            </div>
            <p className="text-cream-muted small mb-0" style={{ maxWidth: 380, lineHeight: 1.8 }}>
              Preserving the sacred South Indian art of five-metal lost-wax sculpture casting—
              handcrafted with devotion, Agamic precision, and timeless Chola grace.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4
              className="font-display text-gold-bright text-uppercase mb-3"
              style={{ fontSize: '0.72rem', letterSpacing: '0.2em' }}
            >
              Explore
            </h4>
            <ul className="list-unstyled mb-0">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="pc-footer-link"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(link.id)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections Column */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4
              className="font-display text-gold-bright text-uppercase mb-3"
              style={{ fontSize: '0.72rem', letterSpacing: '0.2em' }}
            >
              Collections
            </h4>
            <ul className="list-unstyled mb-0">
              {SCULPTURES.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href="#sculptures"
                    className="pc-footer-link"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('sculptures')
                    }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="col-md-4 col-lg-1 d-flex align-items-start justify-content-lg-end">
            <button
              type="button"
              className="pc-hud-btn"
              onClick={() => scrollTo('home')}
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div
          className="pt-4 border-top d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 text-cream-subtle small"
          style={{ borderColor: 'rgba(201, 154, 69, 0.18)' }}
        >
          <span>© {CURRENT_YEAR} Pancholoha Craft. All rights reserved.</span>
          <span className="font-serif fst-italic text-gold-bright" style={{ fontSize: '0.96rem' }}>
            Handcrafted with Devotion · Aimpon Heritage of Tamil Nadu
          </span>
        </div>
      </div>
    </footer>
  )
}
