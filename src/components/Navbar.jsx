import { useEffect, useState } from 'react'
import { Flame, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/siteData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48)

      // Determine active section smoothly based on scroll position
      const scrollPos = window.scrollY + 140
      let current = 'home'
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= scrollPos) {
          current = link.id
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header className={`pc-navbar ${scrolled || menuOpen ? 'pc-navbar--scrolled' : ''}`}>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            {/* Brand Wordmark */}
            <a
              href="#home"
              className="pc-brand"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label="மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ் Home"
            >
              <span className="pc-brand__emblem" aria-hidden="true">
                <Flame size={18} strokeWidth={1.6} />
              </span>
              <span className="pc-brand__text">
                <span className="pc-brand__name">மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ்</span>
                <span className="pc-brand__sub">Aimpon Silai · Tamil Heritage</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="d-none d-lg-flex align-items-center" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`pc-nav-link ${activeId === link.id ? 'pc-nav-link--active' : ''}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Mobile Toggler */}
            <button
              type="button"
              className="pc-nav-toggler d-lg-none"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer (rendered outside <header> so backdrop-filter never traps position: fixed) */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          className="pc-mobile-menu d-lg-none"
          aria-label="Mobile navigation"
        >
          <ul className="list-unstyled mb-0 text-center d-flex flex-column gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`pc-nav-link d-inline-block ${
                    activeId === link.id ? 'pc-nav-link--active' : ''
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
