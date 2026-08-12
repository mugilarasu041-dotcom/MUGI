import { useEffect, useRef } from 'react'

const steps = [
  { num: '01', title: 'Define', desc: 'We align on goals, audiences, and success metrics before a single line of code is written.', rotate: '3deg',   side: 'right' as const },
  { num: '02', title: 'Design', desc: 'Wireframes and high-fidelity mockups that balance aesthetics with functional clarity.',          rotate: '-2.5deg', side: 'left'  as const },
  { num: '03', title: 'Build',  desc: 'Clean, performant code with modern stacks — React, Node.js, TypeScript, and more.',             rotate: '2deg',    side: 'right' as const },
  { num: '04', title: 'Launch', desc: 'Rigorous QA, deployment pipelines, and post-launch monitoring to ensure a flawless go-live.',   rotate: '-3deg',   side: 'left'  as const },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const t = entry.target as HTMLElement
          setTimeout(() => t.classList.add('in-view'), parseInt(t.dataset.delay || '0'))
          observer.unobserve(t)
        }
      })
    }, { threshold: 0.15 })
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="process" ref={ref} className="relative bg-white py-24 md:py-40 px-6 md:px-12 overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/15 mb-6" data-delay="0">
            <span className="font-mono text-xs tracking-widest text-black/50 uppercase">How we work</span>
          </div>
          <h2 className="reveal font-display font-black text-black leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }} data-delay="100">
            Let us show you how we drive<br />your brand to new heights
          </h2>
          <p className="reveal font-body text-black/50 text-base max-w-md mx-auto" data-delay="200">
            A proven four-step workflow refined over five years of delivering world-class digital products.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-16 md:gap-24">
          {steps.map((step, i) => (
            <div key={step.num}
              className={`flex ${step.side === 'right' ? 'md:justify-end' : 'md:justify-start'} justify-center`}>
              <div
                className={`${step.side === 'left' ? 'reveal-left' : 'reveal-right'} relative w-64 md:w-72 rounded-3xl p-6 border border-black/10 hover:scale-[1.03] transition-all duration-300 cursor-default`}
                data-delay={String(i * 80)}
                style={{
                  rotate: step.rotate,
                  background: '#fff',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
                  transformOrigin: 'center',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.background = '#FF2A2A'
                  el.style.boxShadow = '0 20px 60px rgba(255,42,42,0.35)'
                  el.querySelectorAll<HTMLElement>('[data-text]').forEach(t => { t.style.color = t.dataset.activeColor || '' })
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.background = '#fff'
                  el.style.boxShadow = '0 8px 40px rgba(0,0,0,0.10)'
                  el.querySelectorAll<HTMLElement>('[data-text]').forEach(t => { t.style.color = t.dataset.defaultColor || '' })
                }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 border-[#ccc] bg-[#f0f0f0]" />
                <p className="font-display font-black text-5xl mb-2 leading-none italic"
                  data-text style={{ color: 'rgba(0,0,0,0.12)' }}
                  data-default-color="rgba(0,0,0,0.12)" data-active-color="rgba(255,255,255,0.22)">
                  {step.num}
                </p>
                <h3 className="font-display font-black text-2xl mb-3 tracking-tight"
                  data-text style={{ color: '#111' }}
                  data-default-color="#111" data-active-color="#fff">
                  {step.title}
                </h3>
                <p className="font-body text-sm leading-relaxed"
                  data-text style={{ color: 'rgba(0,0,0,0.55)' }}
                  data-default-color="rgba(0,0,0,0.55)" data-active-color="rgba(255,255,255,0.8)">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-24 text-center" data-delay="0">
          <span className="font-display text-2xl text-[#FF2A2A] italic font-black">Ready to be delivered!</span>
        </div>
      </div>
    </section>
  )
}
