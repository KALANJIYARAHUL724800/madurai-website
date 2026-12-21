import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import OrnamentDivider from './OrnamentDivider'

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [headerRef, headerVisible] = useScrollReveal()

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  const closeLightbox = useCallback(() => setLightboxIdx(null), [])

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    )
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    )
  }, [filteredItems.length])

  // Keyboard navigation + body scroll lock for Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIdx, closeLightbox, showPrev, showNext])

  const activeItem = lightboxIdx !== null ? filteredItems[lightboxIdx] : null

  return (
    <section id="gallery" className="pc-section pc-section--sanctum">
      <div className="container">
        <div
          ref={headerRef}
          className={`text-center mb-5 pc-reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="pc-eyebrow">Gallery</span>
          <h2 className="pc-section-title">
            Frames of <span className="text-gradient-gold">Devotion &amp; Light</span>
          </h2>
          <p className="pc-section-subtitle">
            Curated stills from our 50-frame cinematic journey through Arunachaleswarar Temple.
          </p>
          <OrnamentDivider />
          <p className="pc-section-lead">
            Select any frame to step closer inside the sanctum through our full-resolution gallery
            lightbox.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="pc-filter-bar mb-5" role="tablist" aria-label="Filter gallery images">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`pc-filter-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(category)
                setLightboxIdx(null)
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Bootstrap 5 Gallery Grid */}
        <div className="row g-3 g-md-4">
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4">
              <button
                type="button"
                className="pc-gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open ${item.title} in lightbox`}
              >
                <img
                  src={item.frame}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height="720"
                />
                <div className="pc-gallery-tile__overlay">
                  <span className="pc-gallery-tile__cat">{item.category}</span>
                  <span className="pc-gallery-tile__title">{item.title}</span>
                </div>
                <span className="pc-gallery-tile__expand" aria-hidden="true">
                  <Maximize2 size={15} />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Image Lightbox */}
      {activeItem && (
        <div
          className="pc-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeLightbox}
        >
          <div className="pc-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pc-modal-close"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
            >
              <X size={18} />
            </button>

            <div className="pc-lightbox__media">
              <img src={activeItem.frame} alt={activeItem.caption} />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="pc-lightbox__nav pc-lightbox__nav--prev"
                    onClick={showPrev}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="pc-lightbox__nav pc-lightbox__nav--next"
                    onClick={showNext}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="p-3 p-md-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
              <div>
                <div
                  className="font-display text-gold-bright text-uppercase"
                  style={{ fontSize: '0.68rem', letterSpacing: '0.18em' }}
                >
                  {activeItem.category}
                </div>
                <h3
                  id="lightbox-title"
                  className="font-serif text-cream mb-1"
                  style={{ fontSize: '1.35rem' }}
                >
                  {activeItem.title}
                </h3>
                <p className="text-cream-muted small mb-0">{activeItem.caption}</p>
              </div>
              <div
                className="font-display text-gold-bright flex-shrink-0"
                style={{ fontSize: '0.82rem', letterSpacing: '0.16em' }}
              >
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
