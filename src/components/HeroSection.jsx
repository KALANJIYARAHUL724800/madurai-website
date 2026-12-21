import { useCallback, useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import {
  FRAME_URLS,
  MOBILE_FRAME_URLS,
  TOTAL_FRAMES,
  getHeroChapter,
} from '../data/siteData'

const CHAPTER_MARKERS = [
  { label: 'Gopuram', progress: 0, frame: '01' },
  { label: 'Devotion', progress: 0.36, frame: '19' },
  { label: 'Mandapam', progress: 0.62, frame: '31' },
  { label: 'Nataraja', progress: 0.96, frame: '48' },
]

// Prioritized preload order: frame 001 first, then evenly spaced keyframes for
// instant crisp scrubbing anywhere in the sequence, then fill remaining frames.
function buildLoadOrder(total) {
  const order = []
  const added = new Set()
  const add = (idx) => {
    if (idx >= 0 && idx < total && !added.has(idx)) {
      added.add(idx)
      order.push(idx)
    }
  }

  add(0)
  add(total - 1)
  ;[24, 12, 36, 6, 18, 30, 42, 3, 9, 15, 21, 27, 33, 39, 45].forEach(add)
  for (let i = 0; i < total; i += 1) {
    add(i)
  }
  return order
}

const LOAD_ORDER = buildLoadOrder(TOTAL_FRAMES)

// Select Ultra-HD 1280x720 (q94) for desktop/laptop/tablet/high-DPR displays,
// and crisp 960x540 (q92) only for compact low-DPR or Save-Data mobile clients.
function pickFrameSources() {
  if (typeof window === 'undefined') {
    return { urls: FRAME_URLS, concurrency: 6 }
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  const saveData = Boolean(conn?.saveData)
  const w = window.innerWidth
  const dpr = window.devicePixelRatio || 1
  const useMobileSet = saveData || (w < 640 && dpr <= 1.5)
  return {
    urls: useMobileSet ? MOBILE_FRAME_URLS : FRAME_URLS,
    concurrency: useMobileSet ? 4 : 6,
  }
}

/**
 * Applies smooth scroll-linked opacity & vertical transform directly to a DOM ref.
 * Zero React re-renders per scroll frame, zero timers, zero autoplay.
 */
function applyBandStyle(node, progress, fadeInStart, fullStart, fullEnd, fadeOutEnd, yShift = 24) {
  if (!node) return
  let opacity = 0
  let translateY = yShift

  if (progress <= fadeInStart || progress >= fadeOutEnd) {
    opacity = 0
    translateY = progress <= fadeInStart ? yShift : -yShift
  } else if (progress < fullStart) {
    const t = (progress - fadeInStart) / Math.max(0.0001, fullStart - fadeInStart)
    const e = t * t * (3 - 2 * t)
    opacity = e
    translateY = (1 - e) * yShift
  } else if (progress <= fullEnd) {
    opacity = 1
    translateY = 0
  } else {
    const t = (progress - fullEnd) / Math.max(0.0001, fadeOutEnd - fullEnd)
    const e = t * t * (3 - 2 * t)
    opacity = 1 - e
    translateY = -e * yShift
  }

  node.style.opacity = opacity.toFixed(3)
  node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`
  node.style.pointerEvents = opacity > 0.35 ? 'auto' : 'none'
  node.style.visibility = opacity > 0.01 ? 'visible' : 'hidden'
}

function getSourceDims(source) {
  if (!source) return { width: 0, height: 0 }
  if (typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap) {
    return { width: source.width, height: source.height }
  }
  return { width: source.naturalWidth || 0, height: source.naturalHeight || 0 }
}

export default function HeroSection() {
  const trackRef = useRef(null)
  const canvasRef = useRef(null)
  const posterRef = useRef(null)

  // Direct DOM refs so scrolling NEVER triggers React re-renders
  const overlayRef = useRef(null)
  const auraRef = useRef(null)
  const layerIntroRef = useRef(null)
  const layerDevotionRef = useRef(null)
  const layerMandapamRef = useRef(null)
  const layerFinaleRef = useRef(null)
  const chapterLabelRef = useRef(null)
  const counterRef = useRef(null)
  const progressBarRef = useRef(null)
  const progressFillRef = useRef(null)
  const preloadPillRef = useRef(null)
  const cueLabelRef = useRef(null)
  const dotRefs = useRef([])

  // Decoded GPU ImageBitmap / Image cache + deduplication set
  const cacheRef = useRef(new Array(TOTAL_FRAMES).fill(null))
  const inFlightRef = useRef(new Set())

  // Scroll physics refs
  const targetProgressRef = useRef(0)
  const currentProgressRef = useRef(0)
  const lastRenderedProgressRef = useRef(-1)
  const lastReportedFrameRef = useRef(-1)
  const lastActiveDotRef = useRef(-1)
  const lastCueStateRef = useRef(null)
  const rafIdRef = useRef(null)
  const isAnimatingRef = useRef(false)
  const canvasSizeRef = useRef({ w: 0, h: 0 })

  // Draw source onto canvas with high-quality smoothing & exact 16:9 cover framing
  const drawCover = useCallback((ctx, source, alpha, canvasW, canvasH) => {
    const { width: srcW, height: srcH } = getSourceDims(source)
    if (srcW === 0 || srcH === 0) return

    const imgRatio = srcW / srcH // exact 16:9
    const canvasRatio = canvasW / canvasH

    let drawW
    let drawH
    let offsetX
    let offsetY

    if (canvasRatio > imgRatio) {
      drawW = canvasW
      drawH = canvasW / imgRatio
      offsetX = 0
      offsetY = (canvasH - drawH) * 0.5
    } else {
      drawH = canvasH
      drawW = canvasH * imgRatio
      offsetX = (canvasW - drawW) * 0.5
      offsetY = 0
    }

    ctx.globalAlpha = alpha
    ctx.drawImage(source, offsetX, offsetY, drawW, drawH)
  }, [])

  // Guaranteed non-black fallback when scrolling rapidly before full preload finishes
  const findNearestCached = useCallback((preferredIdx) => {
    const cache = cacheRef.current
    if (cache[preferredIdx]) return preferredIdx
    for (let dist = 1; dist < TOTAL_FRAMES; dist += 1) {
      const back = preferredIdx - dist
      if (back >= 0 && cache[back]) return back
      const fwd = preferredIdx + dist
      if (fwd < TOTAL_FRAMES && cache[fwd]) return fwd
    }
    return -1
  }, [])

  // Render exact Ultra-HD frame (single sharp frame when resting, smooth blend mid-transition)
  const renderCanvasAtProgress = useCallback(
    (progress) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d', { alpha: false })
      if (!ctx) return

      const w = canvas.width
      const h = canvas.height
      if (w === 0 || h === 0) return

      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

      const clamped = Math.min(1, Math.max(0, progress))
      const floatFrame = clamped * (TOTAL_FRAMES - 1)
      const baseIdx = Math.floor(floatFrame)
      const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1)
      const frac = floatFrame - baseIdx

      const resolvedBase = findNearestCached(baseIdx)
      if (resolvedBase === -1) return

      const cache = cacheRef.current

      // Hide poster smoothly once canvas draws its first verified frame
      if (posterRef.current && posterRef.current.style.opacity !== '0') {
        posterRef.current.style.opacity = '0'
      }

      ctx.globalAlpha = 1
      ctx.fillStyle = '#090806'
      ctx.fillRect(0, 0, w, h)

      // Snap cleanly to single razor-sharp frame near exact stops (zero double-exposure blur)
      if (frac < 0.035) {
        drawCover(ctx, cache[resolvedBase], 1, w, h)
      } else if (frac > 0.965 && cache[nextIdx]) {
        drawCover(ctx, cache[nextIdx], 1, w, h)
      } else {
        drawCover(ctx, cache[resolvedBase], 1, w, h)
        if (nextIdx !== resolvedBase && cache[nextIdx]) {
          drawCover(ctx, cache[nextIdx], frac, w, h)
        }
      }

      ctx.globalAlpha = 1
    },
    [drawCover, findNearestCached]
  )

  // Synchronize ALL DOM overlays, telemetry & canvas directly via refs (0 React re-renders!)
  const updateVisualsAtProgress = useCallback(
    (progress) => {
      const clamped = Math.min(1, Math.max(0, progress))
      renderCanvasAtProgress(clamped)

      // Atmospheric overlay veil stays clearer so golden bronze details shine brilliantly
      if (overlayRef.current) {
        overlayRef.current.style.opacity = (0.76 + (1 - Math.abs(clamped - 0.5) * 0.35) * 0.14).toFixed(3)
      }
      if (auraRef.current) {
        auraRef.current.style.opacity = (0.28 + clamped * 0.62).toFixed(3)
      }

      // 4 Scroll-synchronized storytelling overlays
      applyBandStyle(layerIntroRef.current, clamped, -0.2, 0.0, 0.16, 0.28, 22)
      applyBandStyle(layerDevotionRef.current, clamped, 0.26, 0.34, 0.45, 0.54, 24)
      applyBandStyle(layerMandapamRef.current, clamped, 0.52, 0.6, 0.7, 0.78, 24)
      applyBandStyle(layerFinaleRef.current, clamped, 0.76, 0.85, 1.05, 1.2, 24)

      // Progress bar width (GPU-friendly scaleX)
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`
      }
      if (progressBarRef.current) {
        progressBarRef.current.setAttribute('aria-valuenow', String(Math.round(clamped * 100)))
      }

      // Update frame text readout only when integer frame changes
      const nearestIdx = Math.round(clamped * (TOTAL_FRAMES - 1))
      if (nearestIdx !== lastReportedFrameRef.current) {
        lastReportedFrameRef.current = nearestIdx
        if (counterRef.current) {
          counterRef.current.textContent = `${String(nearestIdx + 1).padStart(2, '0')} / ${TOTAL_FRAMES}`
        }
        if (chapterLabelRef.current) {
          chapterLabelRef.current.textContent = getHeroChapter(nearestIdx)
        }
      }

      // Update active chapter rail dot only on threshold crossing
      let activeDot = 0
      for (let i = 0; i < CHAPTER_MARKERS.length; i += 1) {
        const nextProg = CHAPTER_MARKERS[i + 1]?.progress ?? 1.1
        if (clamped >= CHAPTER_MARKERS[i].progress - 0.08 && clamped < nextProg - 0.08) {
          activeDot = i
          break
        }
      }
      if (activeDot !== lastActiveDotRef.current) {
        lastActiveDotRef.current = activeDot
        dotRefs.current.forEach((btn, idx) => {
          if (btn) btn.classList.toggle('is-active', idx === activeDot)
        })
      }

      // Update cue label only when crossing finale threshold
      const atEnd = clamped >= 0.94
      if (atEnd !== lastCueStateRef.current) {
        lastCueStateRef.current = atEnd
        if (cueLabelRef.current) {
          cueLabelRef.current.textContent = atEnd ? 'Continue to Heritage' : 'Scroll to Reveal'
        }
      }
    },
    [renderCanvasAtProgress]
  )

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.parentElement) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.max(1, Math.floor(canvas.parentElement.clientWidth * dpr))
    const height = Math.max(1, Math.floor(canvas.parentElement.clientHeight * dpr))

    if (canvasSizeRef.current.w !== width || canvasSizeRef.current.h !== height) {
      canvasSizeRef.current = { w: width, h: height }
      canvas.width = width
      canvas.height = height
      renderCanvasAtProgress(currentProgressRef.current)
    }
  }, [renderCanvasAtProgress])

  const readScrollProgress = useCallback(() => {
    const track = trackRef.current
    if (!track) return 0
    const rect = track.getBoundingClientRect()
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    return Math.min(1, Math.max(0, -rect.top / scrollable))
  }, [])

  // On-demand rAF loop: runs ONLY during active scroll settling, then halts completely
  const scheduleRenderLoop = useCallback(() => {
    if (isAnimatingRef.current) return
    isAnimatingRef.current = true

    const step = () => {
      const target = targetProgressRef.current
      const current = currentProgressRef.current
      const diff = target - current

      // Snappy yet silky inertia; snaps cleanly to exact target frame when stopped
      const next = Math.abs(diff) < 0.0005 ? target : current + diff * 0.24
      currentProgressRef.current = next

      if (Math.abs(next - lastRenderedProgressRef.current) > 0.0001) {
        lastRenderedProgressRef.current = next
        updateVisualsAtProgress(next)
      }

      if (Math.abs(target - next) >= 0.0005) {
        rafIdRef.current = window.requestAnimationFrame(step)
      } else {
        // Exact frame freeze — zero background loop or timers
        isAnimatingRef.current = false
        rafIdRef.current = null
      }
    }

    rafIdRef.current = window.requestAnimationFrame(step)
  }, [updateVisualsAtProgress])

  // Intelligent prioritized preloader with off-main-thread ImageBitmap decoding & cache cleanup
  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    const cache = cacheRef.current
    const inFlight = inFlightRef.current
    const { urls, concurrency } = pickFrameSources()
    const supportsBitmap = typeof window.createImageBitmap === 'function'
    let loadedTotal = 0
    let cursor = 0

    // Match instant poster source to chosen responsive tier
    if (posterRef.current) {
      posterRef.current.src = urls[0]
    }

    const updatePreloadBadge = () => {
      const pill = preloadPillRef.current
      if (!pill) return
      if (loadedTotal >= TOTAL_FRAMES) {
        pill.style.display = 'none'
      } else {
        pill.style.display = 'inline-block'
        pill.textContent = `Loading HD ${Math.round((loadedTotal / TOTAL_FRAMES) * 100)}%`
      }
    }

    const decodeWithImageFallback = (idx, url) =>
      new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        if (idx === 0) img.fetchPriority = 'high'
        img.src = url

        const done = () => resolve(img)
        if (typeof img.decode === 'function') {
          img.decode().then(done).catch(done)
        } else {
          img.onload = done
          img.onerror = done
        }
      })

    const loadSingleFrame = async (idx) => {
      if (cancelled || cacheRef.current[idx] || inFlightRef.current.has(idx)) return
      inFlightRef.current.add(idx)

      const url = urls[idx]
      let decoded = null

      try {
        if (supportsBitmap) {
          const res = await fetch(url, {
            signal: controller.signal,
            priority: idx === 0 ? 'high' : 'auto',
          })
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const blob = await res.blob()
          decoded = await window.createImageBitmap(blob)
        } else {
          decoded = await decodeWithImageFallback(idx, url)
        }
      } catch (err) {
        if (err?.name === 'AbortError' || cancelled) {
          inFlightRef.current.delete(idx)
          return
        }
        decoded = await decodeWithImageFallback(idx, url)
      }

      if (cancelled) {
        if (decoded && typeof ImageBitmap !== 'undefined' && decoded instanceof ImageBitmap) {
          decoded.close()
        }
        return
      }

      inFlightRef.current.delete(idx)
      cacheRef.current[idx] = decoded
      loadedTotal += 1
      updatePreloadBadge()

      // Refresh immediately when frame 001 or the currently viewed frame becomes ready
      const currentNearest = Math.round(currentProgressRef.current * (TOTAL_FRAMES - 1))
      if (idx === 0 || Math.abs(idx - currentNearest) <= 1) {
        resizeCanvas()
        renderCanvasAtProgress(currentProgressRef.current)
      }
    }

    // Worker pool with polite concurrency limit so main thread & GPU stay smooth
    const runWorker = async () => {
      while (!cancelled && cursor < LOAD_ORDER.length) {
        const nextIdx = LOAD_ORDER[cursor]
        cursor += 1
        await loadSingleFrame(nextIdx)
      }
    }

    // Prioritize frame 001 immediately, then launch concurrent pool for remaining 49
    const bootstrap = async () => {
      await loadSingleFrame(0)
      if (cancelled) return
      const workers = Array.from({ length: concurrency }, () => runWorker())
      await Promise.all(workers)
    }

    bootstrap()

    return () => {
      cancelled = true
      controller.abort()
      // Free decoded GPU ImageBitmaps cleanly on unmount (protects mobile memory)
      cache.forEach((entry, idx) => {
        if (entry && typeof ImageBitmap !== 'undefined' && entry instanceof ImageBitmap) {
          entry.close()
        }
        cache[idx] = null
      })
      inFlight.clear()
    }
  }, [renderCanvasAtProgress, resizeCanvas])

  // Bind passive scroll & resize listeners once
  useEffect(() => {
    const syncInitial = () => {
      const initial = readScrollProgress()
      targetProgressRef.current = initial
      currentProgressRef.current = initial
      lastRenderedProgressRef.current = initial
      resizeCanvas()
      updateVisualsAtProgress(initial)
    }

    const handleScroll = () => {
      targetProgressRef.current = readScrollProgress()
      scheduleRenderLoop()
    }

    const handleResize = () => {
      resizeCanvas()
      targetProgressRef.current = readScrollProgress()
      scheduleRenderLoop()
    }

    syncInitial()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      isAnimatingRef.current = false
    }
  }, [readScrollProgress, resizeCanvas, scheduleRenderLoop, updateVisualsAtProgress])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const jumpToProgress = (progress) => {
    const track = trackRef.current
    if (!track) return
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight)
    window.scrollTo({
      top: trackTop + scrollable * progress,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="home"
      ref={trackRef}
      className="pc-hero-track"
      aria-label="Scroll-driven cinematic Pancholoha journey through Arunachaleswarar Temple"
    >
      {/* Sticky Full-Screen Ultra-HD Canvas Stage */}
      <div className="pc-hero-sticky">
        <div className="pc-hero__stage" aria-hidden="true">
          <img
            ref={posterRef}
            src={FRAME_URLS[0]}
            alt=""
            className="pc-hero__poster"
            width="1280"
            height="720"
            fetchPriority="high"
            decoding="sync"
          />
          <canvas ref={canvasRef} className="pc-hero__canvas" />
        </div>

        {/* Crisp Vignette Overlay tuned to preserve golden sculpture sharpness */}
        <div ref={overlayRef} className="pc-hero__overlay" aria-hidden="true" />
        <div ref={auraRef} className="pc-hero__aura" aria-hidden="true" />

        {/* Chapter I: Opening Gopuram (Frames 001–014) */}
        <div ref={layerIntroRef} className="pc-hero-layer">
          <div className="container">
            <div className="pc-hero__content mx-auto">
              <div>
                <span className="pc-hero__kicker">
                  <Sparkles size={13} className="flex-shrink-0" />
                  <span>Sacred South Indian Aimpon Heritage</span>
                </span>
              </div>

              <h1 className="pc-hero__title text-gradient-gold">
                மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ்
              </h1>

              <p className="pc-hero__subheading">
                பாரம்பரியக் கலையும் தெய்வீகக் கைவண்ணமும் சங்கமிக்கும் இடம்
              </p>

              <p className="pc-hero__desc">
                பக்தியுடனும் நுணுக்கமான கைவினைத் திறனுடனும் தலைமுறை தலைமுறையாகப் பாதுகாக்கப்பட்ட பாரம்பரிய முறையில் உருவாக்கப்படும் ஐம்பொன் திருமேனிகளின் தெய்வீக அழகை அனுபவியுங்கள். ஒவ்வொரு சிலையும் நம் பண்டைய கலாச்சாரத்தின் பெருமையையும், கைவினைக் கலையின் சிறப்பையும் பறைசாற்றும் தனித்துவமான படைப்பாகும்.
              </p>

              <div className="pc-hero__actions">
                <button
                  type="button"
                  className="pc-btn-gold"
                  onClick={() => scrollToSection('sculptures')}
                >
                  Explore Our Collection
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="pc-btn-outline"
                  onClick={() => scrollToSection('craftsmanship')}
                >
                  Discover Our Craft
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter II: Devotees in Prayer (Frames 015–026) */}
        <div ref={layerDevotionRef} className="pc-hero-layer" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="container">
            <div className="pc-story-card mx-auto">
              <span className="pc-eyebrow mb-2">Chapter II · Sacred Devotion</span>
              <h2 className="pc-story-card__title text-gradient-gold">
                பக்தியின் வடிவம், பாரம்பரியத்தின் பெருமை
              </h2>
              <p className="pc-story-card__text">
                தெய்வீக அழகுடன் வடிவமைக்கப்பட்ட ஐம்பொன் சிலைகள், நுணுக்கமான கைவினைத் திறனுடனும் பாரம்பரிய முறையுடனும் உருவாக்கப்படுகின்றன. விநாயகர், முருகர், அம்மன், சிவபெருமான் உள்ளிட்ட பல்வேறு தெய்வங்களின் திருவுருவங்கள் முதல் கோவில் வழிபாட்டிற்கான விக்ரகங்கள் வரை, ஒவ்வொரு படைப்பிலும் பக்தியும் கலையும் சங்கமிக்கின்றன. தலைமுறைகள் கடந்தும் போற்றப்படும் தெய்வீகப் படைப்புகள்!
              </p>
            </div>
          </div>
        </div>

        {/* Chapter III: Entering the Mandapam (Frames 027–038) */}
        <div ref={layerMandapamRef} className="pc-hero-layer" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="container">
            <div className="pc-story-card mx-auto">
              <span className="pc-eyebrow mb-2">Chapter III · The Inner Threshold</span>
              <h2 className="pc-story-card__title text-gradient-gold">
                ஐந்து புனித உலோகங்கள். ஓர் அழியாத தெய்வீக வடிவம்.
              </h2>
              <p className="pc-story-card__text">
                தங்கம், வெள்ளி, செம்பு, பித்தளை, ஈயம் ஆகிய ஐந்து உலோகங்களின் சங்கமத்தில், பாரம்பரிய மெழுகு அச்சு முறையில் உருவாகும் காலத்தால் அழியாத ஐம்பொன் திருமேனிகள்.
              </p>
            </div>
          </div>
        </div>

        {/* Chapter IV: Divine Nataraja Climax (Frames 039–050) */}
        <div
          ref={layerFinaleRef}
          className="pc-hero-layer pc-hero-layer--bottom"
          style={{ opacity: 0, visibility: 'hidden' }}
        >
          <div className="container">
            <div className="pc-story-card pc-story-card--finale mx-auto">
              <span className="pc-eyebrow mb-2">Chapter IV · Ananda Tandava</span>
              <h2 className="pc-story-card__title text-gradient-gold">
                மதுரை மீனாட்சி மெட்டல் ஒர்க்ஸ்
              </h2>
              <p className="pc-story-card__text mb-4">
               எங்களிடம் ராசிக்கல், நவரத்தினங்கள் பதித்த ... ஐம்பொன் மற்றும் வெள்ளி மோதிரங்கள், மெட்டி, காப்பு, வளையல், சாமி டாலர்கள், கட்சி தலைவர்கள் மோதிரங்கள், சாமி சிலைகள், ருத்திராட்சம், ஸ்படிகம், துளசி மாலைகள், மற்றும் அனைத்து ஐம்பொன் மற்றும் வெள்ளி வேலைகளும் எங்களது சொந்த தயாரிப்பில் குறைந்த விலையில் செய்து தரப்படும்.
              </p>
              <div className="pc-hero__actions">
                <button
                  type="button"
                  className="pc-btn-gold"
                  onClick={() => scrollToSection('sculptures')}
                >
                  Explore Our Collection
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="pc-btn-outline"
                  onClick={() => scrollToSection('about')}
                >
                  Enter Heritage Story
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right-Side Chapter Rail */}
        <nav className="pc-chapter-rail d-none d-md-flex" aria-label="Story chapters">
          {CHAPTER_MARKERS.map((marker, idx) => (
            <button
              key={marker.label}
              ref={(el) => {
                dotRefs.current[idx] = el
              }}
              type="button"
              className={`pc-chapter-dot ${idx === 0 ? 'is-active' : ''}`}
              onClick={() => jumpToProgress(marker.progress)}
              aria-label={`Scroll to ${marker.label} (frame ${marker.frame})`}
              title={`${marker.label} · Frame ${marker.frame}`}
            >
              <span className="pc-chapter-dot__label">{marker.label}</span>
              <span className="pc-chapter-dot__pip" />
            </button>
          ))}
        </nav>

        {/* Bottom Scroll Telemetry Bar (Zero React Re-renders) */}
        <div className="pc-hero-hud">
          <div className="container">
            <div className="pc-hud-inner">
              <div className="pc-hud-meta" style={{ maxWidth: 520 }}>
                <div className="pc-hud-labels">
                  <span ref={chapterLabelRef} className="pc-hud-chapter">
                    {getHeroChapter(0)}
                  </span>
                  <span ref={counterRef} className="pc-hud-counter">
                    01 / {TOTAL_FRAMES}
                  </span>
                </div>
                <div
                  ref={progressBarRef}
                  className="pc-scroll-bar"
                  role="progressbar"
                  aria-valuenow={0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Scroll animation progress"
                >
                  <div ref={progressFillRef} className="pc-scroll-bar__fill" />
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span
                  ref={preloadPillRef}
                  className="pc-preload-pill"
                  aria-live="polite"
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  className="pc-scroll-cue btn p-0 border-0 bg-transparent"
                  onClick={() =>
                    currentProgressRef.current < 0.94
                      ? jumpToProgress(Math.min(1, currentProgressRef.current + 0.34))
                      : scrollToSection('about')
                  }
                >
                  <span ref={cueLabelRef}>Scroll to Reveal</span>
                  <ArrowDown size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
