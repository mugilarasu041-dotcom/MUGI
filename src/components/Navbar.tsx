const links = ['Home', 'About', 'Skills', 'Process', 'Projects', 'Contact']

const scrollTo = (id: string) => {
  const checkbox = document.getElementById('menu-toggle') as HTMLInputElement | null
  if (checkbox) checkbox.checked = false
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  return (
    <>
      <style>{`
        #menu-toggle { display: none; }
        #menu-toggle:checked ~ .mobile-menu { transform: translateY(0); pointer-events: all; }
        #menu-toggle:checked ~ nav .ham-line-1 { transform: rotate(45deg) translateY(8px); }
        #menu-toggle:checked ~ nav .ham-line-2 { opacity: 0; }
        #menu-toggle:checked ~ nav .ham-line-3 { transform: rotate(-45deg) translateY(-8px); }
      `}</style>

      <input type="checkbox" id="menu-toggle" />

      {/* Mobile menu */}
      <div className="mobile-menu fixed inset-0 z-40 bg-[#FF2A2A] flex flex-col items-center justify-center gap-8 md:hidden transition-transform duration-500"
        style={{ transform: 'translateY(-100%)', pointerEvents: 'none' }}>
        {links.map((link) => (
          <button key={link} onClick={() => scrollTo(link)}
            className="font-display text-4xl font-black text-white tracking-tight hover:text-black transition-colors duration-200">
            {link}
          </button>
        ))}
        <button onClick={() => scrollTo('contact')}
          className="mt-4 px-8 py-3 rounded-full bg-black text-white font-display font-bold text-lg tracking-wide">
          Hire Me
        </button>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4"
        style={{ backgroundColor: 'rgba(10,10,10,0.75)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => scrollTo('home')} className="font-display text-xl font-black text-white tracking-tight">
            Mugilarasu<span className="text-[#FF2A2A]">.</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <button key={link} onClick={() => scrollTo(link)}
                className="nav-link font-body text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 tracking-wide">
                {link}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button onClick={() => scrollTo('contact')}
              className="px-5 py-2 rounded-full text-sm font-medium text-white tracking-wide hover:shadow-[0_0_20px_rgba(255,42,42,0.4)] transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}>
              Hire Me
            </button>
          </div>

          {/* Hamburger label — toggles checkbox */}
          <label htmlFor="menu-toggle" className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer" aria-label="Toggle menu">
            <span className="ham-line-1 block w-6 h-0.5 bg-white origin-center transition-all duration-300" />
            <span className="ham-line-2 block w-6 h-0.5 bg-white transition-all duration-300" />
            <span className="ham-line-3 block w-6 h-0.5 bg-white origin-center transition-all duration-300" />
          </label>
        </div>
      </nav>
    </>
  )
}
