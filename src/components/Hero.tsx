import { useRef, useState } from 'react'

interface HeroProps {
  onViewResume: () => void
}

export default function Hero({ onViewResume }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (playing) { v.pause(); v.muted = true; setPlaying(false) }
    else { v.muted = false; v.play(); setPlaying(true) }
  }

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        src="/src/imports/WhatsApp_Video_2026-08-10_at_11.36.34_AM-5.mp4"
        loop muted playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-28 pb-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <p className="font-mono text-xs text-[#FF2A2A] tracking-[0.25em] uppercase mb-4">Portfolio 2026</p>
            <h1 className="font-display font-black text-white leading-[1.0] mb-2"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
              Hi, I'm a
            </h1>
            <h1 className="font-display font-black leading-[1.0] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>
              Full Stack Developer
            </h1>
            <p className="font-body text-white/70 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              Crafting performant web applications with React.js, Node.js &amp; Tailwind CSS.
              Focused on scalability, clean architecture, and pixel-perfect interfaces.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={onViewResume}
                className="px-7 py-3.5 rounded-full bg-white text-black font-display font-bold text-sm tracking-wide hover:scale-105 transition-transform duration-200"
              >
                View Resume
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 rounded-full font-display font-bold text-sm tracking-wide text-white hover:scale-105 transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(12px)' }}
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 shrink-0">
            <button
              onClick={togglePlay}
              className="w-28 h-28 md:w-36 md:h-36 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1.5px solid rgba(255,255,255,0.25)',
                backdropFilter: 'blur(16px)',
                boxShadow: playing ? '0 0 40px rgba(255,42,42,0.5)' : 'none',
              }}
              aria-label={playing ? 'Pause reel' : 'Play reel'}
            >
              {playing ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <span className="font-mono text-[10px] text-white/50 tracking-[0.3em] uppercase">
              {playing ? 'Pause' : 'Play Reel'}
            </span>
          </div>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[10px] text-white/40 tracking-[0.2em] uppercase">Scroll</span>
        <div className="bounce text-white/40">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
