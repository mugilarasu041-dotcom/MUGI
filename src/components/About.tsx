import { useEffect, useRef } from 'react'

const stars = [
  { top: '8%',  left: '5%',  size: 28, delay: '0s' },
  { top: '20%', left: '92%', size: 22, delay: '0.5s' },
  { top: '75%', left: '8%',  size: 18, delay: '1s' },
  { top: '60%', left: '88%', size: 24, delay: '0.3s' },
  { top: '45%', left: '3%',  size: 16, delay: '0.8s' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-right, .reveal-zoom')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const t = entry.target as HTMLElement
          setTimeout(() => t.classList.add('in-view'), parseInt(t.dataset.delay || '0'))
          observer.unobserve(t)
        }
      })
    }, { threshold: 0.1 })
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="relative bg-[#FF2A2A] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {stars.map((s, i) => (
        <div key={i} className="star-pulse absolute pointer-events-none select-none text-black"
          style={{ top: s.top, left: s.left, fontSize: s.size, animationDelay: s.delay }}>
          ✦
        </div>
      ))}

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Badge */}
        <div className="reveal flex justify-center" data-delay="0">
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-16 bg-black/80" />
              <div className="w-8 h-5 rounded-sm border-2 border-black/60 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.15)' }}>
                <div className="w-2.5 h-2.5 rounded-full border-2 border-black/60" />
              </div>
            </div>
            <div className="relative w-56 md:w-64 rounded-2xl overflow-hidden shadow-2xl hover:scale-[1.03] transition-transform duration-300"
              style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', rotate: '-3deg', transformOrigin: 'top center' }}>
              <div className="bg-[#FF2A2A] px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono text-[9px] text-white/90 tracking-[0.3em] uppercase">Dev ID</span>
                <span className="font-mono text-[9px] text-white/70">#2026</span>
              </div>
              <div className="px-4 pt-4 pb-2">
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-700">
                  <img src="/src/imports/WhatsApp_Image_2026-08-10_at_8.53.15_PM.jpeg"
                    alt="Mugilarasu developer profile" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="px-4 pb-4 text-center">
                <p className="font-display font-black text-white text-lg tracking-tight">MUGILARASU</p>
                <p className="font-mono text-[10px] text-white/50 tracking-widest uppercase mt-0.5">Full Stack Developer</p>
                <div className="mt-3 flex justify-center gap-1">
                  {['React', 'Node', 'TS'].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full bg-[#FF2A2A]/20 text-[#FF2A2A] font-mono text-[9px]">{t}</span>
                  ))}
                </div>
                <div className="mt-3 opacity-30 flex gap-px justify-center">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="bg-white" style={{ width: 2, height: i % 3 === 0 ? 20 : 14 }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <h2 className="reveal font-display font-black text-black leading-none mb-6"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }} data-delay="100">
            Hello!
          </h2>
          <p className="reveal font-body text-white/90 text-lg leading-relaxed mb-4" data-delay="200">
            I'm <span className="font-black text-black uppercase tracking-wide">MUGILARASU</span> — a passionate Full Stack Developer building elegant, performant web experiences. From React frontends to Node.js backends, I care deeply about clean code and beautiful interfaces.
          </p>
          <p className="reveal font-body text-white/70 text-base leading-relaxed mb-10" data-delay="300">
            With 5+ years of experience, I've delivered scalable solutions for startups and enterprises alike — always with a focus on performance, accessibility, and delightful user experience.
          </p>
          <div className="reveal flex items-center gap-8" data-delay="400">
            {[
              { label: 'React',   svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
              { label: 'Node.js', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
              { label: 'MongoDB', svg: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
            ].map(({ label, svg }) => (
              <div key={label} className="float-logo flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>
                  <img src={svg} alt={label} className="w-8 h-8" />
                </div>
                <span className="font-mono text-[10px] text-black/60 tracking-widest uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Torn divider */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full block" style={{ height: 80 }}>
          <path d="M0,60 C80,20 160,70 240,45 C320,20 400,65 480,40 C560,15 640,60 720,35 C800,10 880,55 960,30 C1040,5 1120,50 1200,30 C1280,10 1360,50 1440,35 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
