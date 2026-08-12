interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

const skills = ['AI Essentials', 'Prompt engineering', 'Introduction to Software Engineering', 'Vibe coder', 'Website and app builder']
const interests = ['Book reading', 'Stamp collection', 'Volunteering at a Local Soup Kitchen']

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/resume.html'
    link.download = 'Mugilarasu-Resume.html'
    link.click()
  }

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-50 rounded-2xl shadow-2xl flex flex-col overflow-hidden">

        {/* Modal toolbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-zinc-200 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-star 2s ease-in-out infinite' }} />
            <span className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-wider">Interactive Digital Copy</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-display font-bold uppercase tracking-wider hover:bg-zinc-700 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-100 hover:bg-zinc-200 transition-colors text-zinc-500 hover:text-zinc-900"
              aria-label="Close"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable resume content */}
        <div className="overflow-y-auto flex-1 p-6 sm:p-8">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 sm:p-8 relative text-left select-text">

            {/* Digital edition badge */}
            <div className="absolute top-4 right-4 bg-zinc-50 border border-zinc-300 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-bold text-zinc-600">
              Digital Edition
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-zinc-200 mb-6">
              <img
                src="/src/imports/WhatsApp_Image_2026-08-10_at_8.53.15_PM.jpeg"
                alt="Mugilarasu"
                className="w-24 h-24 object-cover rounded-xl border-2 border-zinc-900 shadow-sm"
              />
              <div>
                <h2 className="font-display text-3xl font-black tracking-tight text-zinc-900 leading-none">MUGILARASU</h2>
                <p className="font-mono text-xs font-bold uppercase tracking-widest mt-2 text-zinc-700 flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="4 17 10 11 4 5" /><line x1="12" x2="20" y1="19" y2="19" />
                  </svg>
                  AI &amp; Software Developer
                </p>
              </div>
            </div>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Left — main content */}
              <div className="md:col-span-2 space-y-6">

                {/* Objective */}
                <Section title="Objective" icon="star">
                  <p className="text-zinc-700 text-xs leading-relaxed font-medium">
                    Aspiring Startup Founder | AI &amp; Software Developer — Building innovative technology that solves real-world problems and creates meaningful impact.
                  </p>
                </Section>

                {/* Education */}
                <Section title="Education" icon="education">
                  <div className="relative pl-4 border-l border-zinc-200">
                    <p className="font-bold text-zinc-900 text-xs">Periyar University</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 rounded bg-zinc-900/10 text-zinc-900 text-[10px] font-bold font-mono">2024 to 2026</span>
                      <span className="text-zinc-400 text-xs">•</span>
                      <span className="text-zinc-600 text-xs font-semibold">BSC Computer Science</span>
                    </div>
                  </div>
                </Section>

                {/* Projects */}
                <Section title="Projects" icon="bookmark">
                  <div className="space-y-4">
                    {[
                      { name: 'Virtual Style AI', desc: 'Developed an AI-powered virtual try-on application that enables users to preview clothing and accessories digitally. Focused on responsive UI/UX, AI integration, image processing, and an intuitive user experience.' },
                      { name: 'Interactive Hand Gesture Web Application', desc: 'Created a browser-based hand gesture recognition application using MediaPipe and JavaScript. Enabled real-time camera interaction to control animations and interactive visual effects through hand movements.' },
                      { name: 'Sangamam Multi-Vendor E-Commerce Platform', desc: 'Built a scalable multi-vendor e-commerce platform featuring product management, user authentication, shopping cart, secure payments, order tracking, and an admin dashboard with a modern responsive interface.' },
                    ].map((p) => (
                      <div key={p.name}>
                        <p className="font-bold text-zinc-900 text-xs flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0" />
                          {p.name}
                        </p>
                        <p className="text-zinc-700 text-[11px] leading-relaxed mt-1">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </Section>

                {/* Publications */}
                <Section title="Publications" icon="file">
                  <p className="font-bold text-zinc-900 text-xs">AI Startup Vision: Building Intelligent Solutions for Real-World Problems [2025]</p>
                  <p className="text-zinc-700 text-[11px] leading-relaxed mt-1">
                    A concept paper outlining my vision for developing AI-powered solutions to address real-world challenges. It explores product planning, technology selection, software architecture, scalability, and the practical application of Artificial Intelligence and Machine Learning.
                  </p>
                </Section>

                {/* Interests */}
                <Section title="Interests" icon="star">
                  <div className="flex flex-wrap gap-2">
                    {interests.map((i) => (
                      <span key={i} className="bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-lg text-zinc-700 text-[11px] font-bold">{i}</span>
                    ))}
                  </div>
                </Section>
              </div>

              {/* Right — sidebar */}
              <div className="space-y-5">
                <SideCard title="Contact" icon="mail">
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="text-zinc-500 font-semibold uppercase tracking-wider text-[9px]">Email</p>
                      <a href="mailto:mugilarasu041@gmail.com" className="text-zinc-900 font-bold hover:text-[#FF2A2A] transition-colors mt-0.5 block break-all">mugilarasu041@gmail.com</a>
                    </div>
                    <div>
                      <p className="text-zinc-500 font-semibold uppercase tracking-wider text-[9px]">Phone</p>
                      <a href="tel:+918270495250" className="text-zinc-900 font-bold hover:text-[#FF2A2A] transition-colors mt-0.5 block">8270495250</a>
                    </div>
                    <div>
                      <p className="text-zinc-500 font-semibold uppercase tracking-wider text-[9px]">Location</p>
                      <p className="text-zinc-700 text-[10px] font-semibold leading-relaxed mt-1">
                        1. MAIN ROAD,<br />KORATTAMPALAIYAM,<br />Veeranam, PO: Sathamir.<br />DIST: Tiruvannamalai,<br />Tamil Nadu-606706
                      </p>
                    </div>
                  </div>
                </SideCard>

                <SideCard title="Skills" icon="star">
                  <ul className="space-y-1.5 text-xs font-bold text-zinc-700">
                    {skills.map((s) => (
                      <li key={s} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </SideCard>

                <SideCard title="Languages" icon="chat">
                  <p className="text-zinc-700 text-xs font-bold">Tamil and English</p>
                </SideCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-3 flex items-center gap-2">
        <IconFor name={icon} />
        {title}
      </h3>
      {children}
    </div>
  )
}

function SideCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200">
      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-900 flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
        <IconFor name={icon} />
        {title}
      </h3>
      {children}
    </div>
  )
}

function IconFor({ name }: { name: string }) {
  const cls = "w-3.5 h-3.5 shrink-0"
  if (name === 'star') return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
  if (name === 'education') return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  )
  if (name === 'bookmark') return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  )
  if (name === 'file') return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  )
  if (name === 'mail') return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  )
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}
