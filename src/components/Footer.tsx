const services = ['Cinematic Production', 'Motion Graphics', 'Web Development', 'UI/UX Design']
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white px-6 md:px-12 pt-20 pb-10">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-3 gap-12 pb-16" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s} className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>{s}</li>
            ))}
          </ul>

          <div className="flex flex-col items-start md:items-center">
            <p className="font-display font-black text-2xl text-white mb-2">5+ Years</p>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>of Experience</p>
            <a href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="font-body text-sm underline underline-offset-4 hover:text-white transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}>
              View Work
            </a>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="font-display font-black text-xl text-white mb-1">Available Worldwide</p>
            <p className="font-mono text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>© {year}</p>
          </div>
        </div>

        <div className="py-6">
          <p className="font-display font-black leading-none select-none"
            style={{ fontSize: 'clamp(3rem, 14vw, 11rem)', color: 'rgba(255,255,255,0.06)', letterSpacing: '-0.04em' }}>
            mugilarasu
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="font-mono text-[10px] tracking-wider" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Built with React · {year}
          </p>
          <div className="flex justify-start md:justify-center">
            <a href="mailto:mugilarasu041@gmail.com"
              className="font-body text-sm underline underline-offset-4 hover:text-white transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}>
              mugilarasu041@gmail.com
            </a>
          </div>
          <div className="flex justify-start md:justify-end">
            <a href="#" className="font-mono text-[10px] hover:text-white transition-colors tracking-wider"
              style={{ color: 'rgba(255,255,255,0.3)' }}>
              Privacy Policy
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
