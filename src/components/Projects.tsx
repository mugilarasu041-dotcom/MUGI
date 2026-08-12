import { useEffect, useRef } from 'react'

const projects = [
  {
    title: 'FinTrack Dashboard',
    category: 'React · Node.js · MongoDB',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1720962158813-29b66b8e23e1?w=700&h=500&fit=crop&auto=format',
    desc: 'Real-time financial analytics dashboard with live charts, multi-user auth, and export to PDF.',
  },
  {
    title: 'CreatorHub Platform',
    category: 'Next.js · GraphQL · PostgreSQL',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1764162051503-9374a2c1e770?w=700&h=500&fit=crop&auto=format',
    desc: 'Full-stack creator economy platform — subscription management, video hosting, analytics.',
  },
  {
    title: 'ShopOS E-commerce',
    category: 'React · Stripe · Supabase',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?w=700&h=500&fit=crop&auto=format',
    desc: 'Headless e-commerce engine with storefront, inventory management, and real-time order tracking.',
  },
  {
    title: 'Pulse CMS',
    category: 'TypeScript · Express · Redis',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=700&h=500&fit=crop&auto=format',
    desc: 'Blazing-fast headless CMS with live preview, role-based permissions, and CDN integration.',
  },
]

export default function Projects() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll<HTMLElement>('.reveal, .reveal-right')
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
    <section id="projects" ref={ref} className="bg-[#111] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <p className="reveal font-mono text-xs text-[#FF2A2A] tracking-[0.25em] uppercase mb-3" data-delay="0">Selected Work</p>
            <h2 className="reveal font-display font-black text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }} data-delay="100">Projects</h2>
          </div>
          <a href="#contact"
            className="reveal font-mono text-xs text-white/40 hover:text-white transition-colors tracking-widest uppercase underline underline-offset-4"
            data-delay="200">
            View All →
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div key={p.title}
              className="reveal-right group relative rounded-2xl overflow-hidden bg-white/5 border border-white/6 cursor-pointer"
              data-delay={String(i * 80 + 150)}>
              <div className="relative h-52 overflow-hidden">
                <img src={p.img} alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <span className="absolute top-4 right-4 font-mono text-[10px] text-white/50 tracking-widest">{p.year}</span>
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] text-[#FF2A2A] tracking-widest uppercase mb-2">{p.category}</p>
                <h3 className="font-display font-black text-white text-xl mb-2 tracking-tight group-hover:text-[#FF2A2A] transition-colors duration-200">{p.title}</h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF2A2A" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
