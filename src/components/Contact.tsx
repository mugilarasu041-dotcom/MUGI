import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [sent, setSent] = useState(false)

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

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true) }

  return (
    <section id="contact" ref={ref} className="bg-white py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-start">
        <div>
          <p className="reveal font-mono text-xs text-[#FF2A2A] tracking-[0.25em] uppercase mb-4" data-delay="0">Get in Touch</p>
          <h2 className="reveal font-display font-black text-black leading-none mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }} data-delay="100">
            Let's build<br />something<br />
            <span style={{ WebkitTextStroke: '2px #111', color: 'transparent' }}>great.</span>
          </h2>
          <div className="reveal space-y-4" data-delay="200">
            {[
              { label: 'Email',    href: 'mailto:mugilarasu041@gmail.com', text: 'mugilarasu041@gmail.com' },
              { label: 'GitHub',   href: 'https://github.com/mugilarasu041-dotcom', text: 'github.com/mugilarasu041-dotcom' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mugil-arasu-', text: 'linkedin.com/in/mugil-arasu-' },
            ].map(({ label, href, text }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                <span className="font-mono text-xs text-black/40 tracking-widest uppercase w-20">{label}</span>
                <span className="font-body text-black group-hover:text-[#FF2A2A] transition-colors underline underline-offset-4 decoration-black/20">{text}</span>
              </a>
            ))}
          </div>
        </div>

        <form className="reveal-right space-y-5" data-delay="150" onSubmit={handleSubmit}>
          {sent ? (
            <div className="py-16 text-center">
              <p className="font-display font-black text-3xl text-black mb-2">Message sent!</p>
              <p className="font-body text-black/50">I'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <>
              {[
                { id: 'name',  label: 'Name',  type: 'text',  placeholder: 'Your name' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
              ].map((f) => (
                <div key={f.id}>
                  <label className="font-mono text-[10px] text-black/40 tracking-widest uppercase block mb-2">{f.label}</label>
                  <input type={f.type} required placeholder={f.placeholder}
                    className="w-full px-0 py-3 border-b border-black/15 bg-transparent font-body text-black placeholder:text-black/30 outline-none focus:border-[#FF2A2A] transition-colors" />
                </div>
              ))}
              <div>
                <label className="font-mono text-[10px] text-black/40 tracking-widest uppercase block mb-2">Message</label>
                <textarea required rows={4} placeholder="Tell me about your project..."
                  className="w-full px-0 py-3 border-b border-black/15 bg-transparent font-body text-black placeholder:text-black/30 outline-none focus:border-[#FF2A2A] transition-colors resize-none" />
              </div>
              <button type="submit"
                className="w-full py-4 rounded-full bg-[#FF2A2A] text-white font-display font-bold text-sm tracking-widest uppercase hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(255,42,42,0.4)] transition-all duration-300">
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
