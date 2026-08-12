import { useEffect, useRef } from 'react'

const skills = [
  { name: 'React.js',     level: 95 },
  { name: 'Node.js',      level: 88 },
  { name: 'TypeScript',   level: 85 },
  { name: 'Tailwind CSS', level: 92 },
  { name: 'MongoDB',      level: 80 },
  { name: 'PostgreSQL',   level: 78 },
  { name: 'GraphQL',      level: 72 },
  { name: 'Docker',       level: 68 },
]

export default function Skills() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll<HTMLElement>('.reveal, .reveal-right')
    const bars    = el.querySelectorAll<HTMLElement>('.skill-bar-fill')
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

    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const b = entry.target as HTMLElement
          setTimeout(() => { b.style.width = b.dataset.level + '%' }, parseInt(b.dataset.delay || '0'))
          barObserver.unobserve(b)
        }
      })
    }, { threshold: 0.1 })
    bars.forEach((b) => barObserver.observe(b))

    return () => { observer.disconnect(); barObserver.disconnect() }
  }, [])

  return (
    <section id="skills" ref={ref} className="bg-white py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <div>
            <p className="reveal font-mono text-xs text-[#FF2A2A] tracking-[0.25em] uppercase mb-4" data-delay="0">Tech Stack</p>
            <h2 className="reveal font-display font-black text-black leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }} data-delay="100">
              Skills &amp;<br />Expertise
            </h2>
            <p className="reveal font-body text-black/60 leading-relaxed max-w-sm" data-delay="200">
              Years of hands-on experience translating complex problems into elegant, scalable solutions across the full web stack.
            </p>
          </div>

          <div className="space-y-6">
            {skills.map((skill, i) => (
              <div key={skill.name} className="reveal-right" data-delay={String(i * 60)}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-display font-bold text-sm text-black tracking-tight">{skill.name}</span>
                  <span className="font-mono text-xs text-black/40">{skill.level}%</span>
                </div>
                <div className="h-0.5 bg-black/10 rounded-full overflow-hidden">
                  <div
                    className="skill-bar-fill h-full bg-[#FF2A2A] rounded-full"
                    data-level={skill.level}
                    data-delay={String(i * 60 + 200)}
                    style={{ width: 0, transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
