import { Sparkles } from 'lucide-react'
import { CRAFT_STAGES } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import OrnamentDivider from './OrnamentDivider'

function TimelineStage({ stage, index }) {
  const isReversed = index % 2 === 1
  const [ref, visible] = useScrollReveal({ threshold: 0.14 })

  return (
    <div
      ref={ref}
      className={`pc-timeline-item pc-reveal ${visible ? 'is-visible' : ''}`}
      style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}
    >
      <div className="pc-timeline-node" aria-hidden="true">
        {stage.step}
      </div>

      <div
        className={`row g-4 align-items-center pc-timeline-row ${
          isReversed ? 'flex-lg-row-reverse' : ''
        }`}
      >
        <div className={`col-lg-6 ${isReversed ? 'ps-lg-5' : 'pe-lg-5'}`}>
          <div className="pc-timeline-card pc-corner-frame">
            <span
              className="font-display text-uppercase text-gold-bright d-block mb-1"
              style={{ fontSize: '0.68rem', letterSpacing: '0.2em' }}
            >
              Stage {stage.step} · {stage.sanskrit}
            </span>
            <h3
              className="font-display text-cream mb-3"
              style={{ fontSize: '1.42rem', letterSpacing: '0.05em' }}
            >
              {stage.title}
            </h3>
            <p className="text-cream-muted mb-3" style={{ fontSize: '0.94rem', lineHeight: 1.78 }}>
              {stage.description}
            </p>
            <div
              className="d-inline-flex align-items-center gap-2 text-gold-bright"
              style={{ fontSize: '0.8rem' }}
            >
              <Sparkles size={13} />
              <span className="font-serif fst-italic fs-6">{stage.highlight}</span>
            </div>
          </div>
        </div>

        <div className={`col-lg-6 ${isReversed ? 'pe-lg-5' : 'ps-lg-5'}`}>
          <div className="pc-timeline-media">
            <div className="pc-timeline-media__inner">
              <img
                src={stage.image}
                alt={stage.alt}
                loading="lazy"
                decoding="async"
                width="1280"
                height="720"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CraftsmanshipSection() {
  const [headerRef, headerVisible] = useScrollReveal()

  return (
    <section id="craftsmanship" className="pc-section pc-section--alt">
      <div className="container">
        <div
          ref={headerRef}
          className={`text-center mb-5 pc-reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="pc-eyebrow">Craftsmanship</span>
          <h2 className="pc-section-title">
            The Sacred <span className="text-gradient-gold">Lost-Wax Ritual</span>
          </h2>
          <p className="pc-section-subtitle">
            Five timeless stages transforming beeswax, earth, and five sacred metals into eternity.
          </p>
          <OrnamentDivider />
          <p className="pc-section-lead">
            Every Panchaloha icon passes through the hands of hereditary master sthapatis over
            months of patient devotion, honouring the unbroken Chola tradition of single-pour
            solid casting.
          </p>
        </div>

        <div className="pc-timeline mt-5">
          {CRAFT_STAGES.map((stage, idx) => (
            <TimelineStage key={stage.step} stage={stage} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
