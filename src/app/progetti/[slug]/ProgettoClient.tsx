'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Maximize2, DoorOpen, Building, Calendar, Check, Download, Box, ExternalLink, ChevronLeft, ChevronRight, Euro } from 'lucide-react'
import { Project } from '@/data/projects'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import AnimatedSection from '@/components/AnimatedSection'

// ── Gallery con frecce e miniature ────────────────────────────────────────
function Gallery({ renders, titolo }: { renders: string[]; titolo: string }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent(i => (i - 1 + renders.length) % renders.length)
  const next = () => setCurrent(i => (i + 1) % renders.length)

  return (
    <div className="min-w-0">
      <div className="relative aspect-[3/2] bg-brand-beige overflow-hidden">
        <img src={renders[current]} alt={`${titolo} — ${current + 1}`} className="w-full h-full object-cover" />
        {renders.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-brand-blu flex items-center justify-center transition-colors" aria-label="Precedente">
              <ChevronLeft size={18} className="text-white" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-brand-blu flex items-center justify-center transition-colors" aria-label="Successivo">
              <ChevronRight size={18} className="text-white" />
            </button>
            <span className="absolute bottom-3 right-3 bg-black/50 text-white text-xs font-sans px-2 py-0.5">
              {current + 1} / {renders.length}
            </span>
          </>
        )}
      </div>
      {renders.length > 1 && (
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
          {renders.map((src, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`shrink-0 w-16 aspect-[3/2] overflow-hidden border-2 transition-all ${i === current ? 'border-brand-oro' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <p className="font-sans text-xs text-brand-blu/40 mt-2">Immagini indicative: arredi e finiture possono variare.</p>
    </div>
  )
}

// ── Modulo prenota visita ─────────────────────────────────────────────────
function ModuloVisita({ progetto, appartamento }: { progetto: string; appartamento: string }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    nome: '', cognome: '', email: '', telefono: '',
    messaggio: `Vorrei visitare ${progetto} – ${appartamento}.`,
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'done' : 'error')
    } catch { setStatus('error') }
  }

  return (
    <div>
      <button onClick={() => setOpen(o => !o)} className="btn-primary w-full justify-center">Prenota una visita</button>
      {open && (
        <div className="mt-4 bg-white border border-brand-beige-dark p-5">
          {status === 'done' ? (
            <p className="font-sans text-sm text-green-700 font-medium">Grazie, ti ricontattiamo a breve.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Nome" value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} className="border border-brand-beige-dark px-3 py-2 text-sm font-sans w-full focus:outline-none focus:border-brand-blu" />
                <input required placeholder="Cognome" value={form.cognome} onChange={e => setForm(f => ({ ...f, cognome: e.target.value }))} className="border border-brand-beige-dark px-3 py-2 text-sm font-sans w-full focus:outline-none focus:border-brand-blu" />
              </div>
              <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="border border-brand-beige-dark px-3 py-2 text-sm font-sans w-full focus:outline-none focus:border-brand-blu" />
              <input placeholder="Telefono" value={form.telefono} onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))} className="border border-brand-beige-dark px-3 py-2 text-sm font-sans w-full focus:outline-none focus:border-brand-blu" />
              <textarea rows={3} value={form.messaggio} onChange={e => setForm(f => ({ ...f, messaggio: e.target.value }))} className="border border-brand-beige-dark px-3 py-2 text-sm font-sans w-full focus:outline-none focus:border-brand-blu resize-none" />
              {status === 'error' && <p className="font-sans text-xs text-red-600">Errore. Riprova o scrivici su WhatsApp.</p>}
              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center disabled:opacity-50">
                {status === 'loading' ? 'Invio…' : 'Invia richiesta'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

// ── Tour 3D ───────────────────────────────────────────────────────────────
// Desktop (≥1024): iframe inline, caricato via IntersectionObserver
// Mobile (<1024): pulsante → modal fixed a schermo intero, history API per tasto indietro
function Tour3D({ src, titolo }: { src: string; titolo: string }) {
  const [desktopLoaded, setDesktopLoaded] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const scrollYRef = useRef(0)

  // Desktop: IntersectionObserver
  useEffect(() => {
    setDesktopLoaded(false)
    if (window.innerWidth < 1024) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setDesktopLoaded(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [src])

  // Gestione history API + scroll lock su mobile
  const openModal = () => {
    scrollYRef.current = window.scrollY
    history.pushState({ tour3d: true }, '')
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    setMobileOpen(true)
    // requestFullscreen su Android/Chrome
    if (modalRef.current && modalRef.current.requestFullscreen) {
      modalRef.current.requestFullscreen().catch(() => {/* iPhone: ignorato */})
    }
  }

  const closeModal = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    setMobileOpen(false)
    window.scrollTo(0, scrollYRef.current)
  }

  useEffect(() => {
    if (!mobileOpen) return
    const onPop = () => closeModal()
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [mobileOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Pulizia se il componente smonta mentre la modal è aperta
  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div ref={containerRef} className="bg-brand-beige p-5">
      <h4 className="font-serif text-lg font-semibold mb-3 flex items-center gap-2">
        <Box size={18} className="text-brand-oro" /> Esplora in 3D
      </h4>

      {/* Mobile: pulsante che apre la modal */}
      <div className="lg:hidden">
        <div className="relative aspect-[4/3] flex flex-col items-center justify-center gap-4 bg-brand-beige-dark/30">
          <button onClick={openModal} className="btn-primary">Apri il tour 3D</button>
        </div>
      </div>

      {/* Desktop: iframe inline */}
      <div className="hidden lg:block">
        {!desktopLoaded ? (
          <div className="relative aspect-[4/3] flex items-center justify-center bg-brand-beige-dark/30">
            <span className="font-sans text-sm text-brand-blu/40">Caricamento…</span>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-1">
              <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-sans text-xs text-brand-blu/50 hover:text-brand-oro transition-colors">
                Schermo intero <ExternalLink size={12} />
              </a>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <iframe src={src} title={`Tour 3D — ${titolo}`} className="absolute inset-0 w-full h-full border-0" allow="fullscreen; xr-spatial-tracking" />
            </div>
          </>
        )}
      </div>

      {/* Modal fullscreen mobile */}
      {mobileOpen && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[200] bg-black"
          style={{ touchAction: 'none', height: '100dvh' }}
        >
          {/* Barra superiore */}
          <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-4 pt-safe"
            style={{ paddingTop: 'env(safe-area-inset-top, 12px)', height: '52px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)' }}>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-white/80 truncate max-w-[70%]">{titolo}</span>
            <button
              onClick={() => { history.back() }}
              className="flex items-center justify-center min-w-[44px] min-h-[44px] bg-white/20 backdrop-blur-sm text-white font-sans text-sm font-semibold rounded-sm px-3"
              aria-label="Chiudi tour 3D"
            >
              ✕ Chiudi
            </button>
          </div>
          {/* iframe a tutta pagina */}
          <iframe
            src={src}
            title={`Tour 3D — ${titolo}`}
            className="w-full border-0"
            style={{ height: '100dvh', touchAction: 'auto' }}
            allow="fullscreen; xr-spatial-tracking"
          />
        </div>
      )}
    </div>
  )
}

// ── Nav appartamenti: impilata su mobile, sticky su md+ ──────────────────
function AppartamentiNav({ appartamenti, blockIds }: {
  appartamenti: { titolo: string; mq?: number; venduto?: boolean }[]
  blockIds: string[]
}) {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    blockIds.forEach((id, i) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveIdx(i) },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [blockIds])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const label = (a: { titolo: string; mq?: number; venduto?: boolean }) =>
    `${a.titolo}${a.mq ? ` · ${a.mq} mq` : ''}${a.venduto ? ' · Venduto' : ''}`

  return (
    <>
      {/* Mobile: bottoni impilati, niente sticky */}
      <div id="nav-appartamenti" className="md:hidden section-padding py-6 bg-white border-b border-brand-beige-dark">
        <p className="font-sans text-xs text-brand-blu/40 uppercase tracking-wider mb-3">
          {appartamenti.length} appartamenti in questo progetto
        </p>
        <div className="flex flex-col gap-2">
          {appartamenti.map((a, i) => (
            <button
              key={i}
              onClick={() => scrollTo(blockIds[i])}
              className={`w-full text-left px-4 py-3 text-sm font-sans font-semibold uppercase tracking-wider transition-colors leading-snug ${
                i === 0
                  ? 'bg-brand-blu text-white'
                  : 'bg-brand-beige text-brand-blu/70 hover:bg-brand-beige-dark'
              }`}
            >
              {label(a)}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop/tablet: barra sticky con IntersectionObserver */}
      <div className="hidden md:block sticky top-16 z-20 bg-white border-b border-brand-beige-dark shadow-sm">
        <div className="max-w-7xl mx-auto section-padding py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <span className="font-sans text-xs text-brand-blu/40 uppercase tracking-wider shrink-0 mr-2">
              {appartamenti.length} appartamenti
            </span>
            {appartamenti.map((a, i) => (
              <button
                key={i}
                onClick={() => scrollTo(blockIds[i])}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-sans font-semibold uppercase tracking-wider transition-colors ${
                  activeIdx === i
                    ? 'bg-brand-blu text-white'
                    : 'bg-brand-beige text-brand-blu/60 hover:bg-brand-beige-dark'
                }`}
              >
                {label(a)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ── Main component ────────────────────────────────────────────────────────
const statusColors: Record<string, string> = {
  completato: 'bg-white/10 text-white border border-white/20',
  'in-corso': 'bg-brand-oro text-white',
}

export default function ProgettoClient({ project }: { project: Project | null }) {
  if (!project) {
    return (
      <main>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center section-padding pt-32">
          <div className="text-center">
            <h1 className="heading-section mb-6">Progetto non trovato</h1>
            <Link href="/#progetti" className="btn-primary">Torna ai Progetti</Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const hasAppartamenti = project.appartamenti && project.appartamenti.length > 0
  const blockIds = project.appartamenti?.map((_, i) => `appartamento-${i + 1}`) ?? []

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {hasAppartamenti ? (
        <>
          {/* WhatsApp fisso con messaggio specifico del progetto */}
          <WhatsAppButton message={`Buongiorno, vorrei informazioni sul progetto ${project.title}.`} />

          {/* Hero con immagine */}
          <section className="relative overflow-hidden" style={{ minHeight: '420px', maxHeight: '620px', height: '60vh' }}>
            {project.hero && (
              <img src={project.hero} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />
            <div className="relative z-10 h-full flex flex-col justify-end pt-20 md:pt-0 section-padding pb-10 max-w-7xl mx-auto w-full">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <Link href="/#progetti" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-sans mb-6 transition-colors">
                  <ArrowLeft size={16} /> Tutti i progetti
                </Link>
                {(project.personalizzabile || project.zona) && (
                  <p className="font-sans text-xs uppercase tracking-widest text-brand-oro mb-3">
                    {project.zona}{project.personalizzabile ? ' · Personalizzabile' : ''}
                  </p>
                )}
                <h1 className="font-serif text-4xl md:text-6xl font-semibold text-white leading-tight mb-3">
                  {project.title}
                </h1>
                <p className="font-sans text-sm text-white/70 max-w-xl">{project.shortDescription}</p>
              </motion.div>
            </div>
          </section>

          {/* Fascia dati */}
          <div className="bg-brand-blu text-white section-padding py-5">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-6 md:gap-10">
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-widest text-white/40 mb-0.5">Superficie</span>
                <span className="font-sans text-sm font-medium">{project.mq} mq</span>
              </div>
              <div>
                <span className="block text-[10px] font-sans uppercase tracking-widest text-white/40 mb-0.5">Tipologia</span>
                <span className="font-sans text-sm font-medium">{project.locali}</span>
              </div>
              {project.piano && (
                <div>
                  <span className="block text-[10px] font-sans uppercase tracking-widest text-white/40 mb-0.5">Piano</span>
                  <span className="font-sans text-sm font-medium">{project.piano}</span>
                </div>
              )}
              {project.consegna && (
                <div>
                  <span className="block text-[10px] font-sans uppercase tracking-widest text-white/40 mb-0.5">Consegna</span>
                  <span className="font-sans text-sm font-medium">{project.consegna}</span>
                </div>
              )}
              <a
                href={`https://wa.me/393454636063?text=${encodeURIComponent(`Buongiorno, vorrei informazioni sul progetto ${project.title}.`)}`}
                target="_blank" rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-2 border border-white/30 text-white hover:border-[#25D366] hover:text-[#25D366] px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider transition-all duration-300"
              >
                Scrivi su WhatsApp
              </a>
            </div>
          </div>

          {/* Nav appartamenti */}
          <AppartamentiNav appartamenti={project.appartamenti!} blockIds={blockIds} />

          {/* Appartamenti in pagina unica */}
          <section className="section-padding py-14 md:py-20">
            <div className="max-w-7xl mx-auto space-y-20">
              {project.appartamenti!.map((a, i) => (
                <div key={i}>
                  {/* Separatore (non sul primo) */}
                  {i > 0 && <div className="border-t border-brand-beige-dark mb-20" />}

                  <div id={blockIds[i]} className="scroll-mt-28">
                    {/* Link "↑ Tutti gli appartamenti" solo su mobile */}
                    <div className="md:hidden mb-5">
                      <a href="#nav-appartamenti" onClick={e => { e.preventDefault(); document.getElementById('nav-appartamenti')?.scrollIntoView({ behavior: 'smooth' }) }}
                        className="inline-flex items-center gap-1.5 font-sans text-xs text-brand-blu/50 hover:text-brand-oro transition-colors">
                        ↑ Tutti gli appartamenti
                      </a>
                    </div>
                    {a.venduto && (
                      <p className="font-sans text-sm text-brand-blu/50 italic mb-6">
                        Appartamento già venduto, non più disponibile. Render e modello 3D restano come riferimento del progetto.
                      </p>
                    )}
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                      {/* Colonna sinistra ~60% */}
                      <div className="lg:col-span-3 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h2 className="font-serif text-2xl font-semibold">{a.titolo}</h2>
                          {a.venduto
                            ? <span className="px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-blu text-white">Venduto</span>
                            : <span className="px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-oro text-white">Disponibile</span>
                          }
                        </div>
                        {a.descrizione && (
                          <p className="font-sans text-sm text-brand-blu/60 mb-6 leading-relaxed">{a.descrizione}</p>
                        )}
                        {a.renders.length > 0 && <Gallery renders={a.renders} titolo={a.titolo} />}
                        {a.modello3d && (
                          <div className="mt-8">
                            <Tour3D src={a.modello3d} titolo={`${project.title} — ${a.titolo}`} />
                          </div>
                        )}
                      </div>

                      {/* Colonna destra — Scheda */}
                      <div className="lg:col-span-2 min-w-0">
                        <div className="bg-brand-beige p-6 lg:sticky lg:top-28">
                          <div className="mb-5">
                            {a.venduto ? (
                              <span className="inline-block px-3 py-1.5 text-xs font-sans font-semibold uppercase tracking-wider bg-brand-blu/10 text-brand-blu/60 border border-brand-blu/20">Venduto</span>
                            ) : (
                              <span className="inline-block px-3 py-1.5 text-xs font-sans font-semibold uppercase tracking-wider bg-green-50 text-green-700 border border-green-200">Disponibile</span>
                            )}
                          </div>
                          <div className="space-y-4 mb-6">
                            {a.mq && (
                              <div className="flex items-center gap-3">
                                <Maximize2 size={16} className="text-brand-oro shrink-0" />
                                <div>
                                  <span className="block text-[10px] font-sans text-brand-blu/50 uppercase tracking-wider">Superficie</span>
                                  <span className="text-sm font-sans font-medium">{a.mq} mq</span>
                                </div>
                              </div>
                            )}
                            {project.piano && (
                              <div className="flex items-center gap-3">
                                <Building size={16} className="text-brand-oro shrink-0" />
                                <div>
                                  <span className="block text-[10px] font-sans text-brand-blu/50 uppercase tracking-wider">Piano</span>
                                  <span className="text-sm font-sans font-medium">{project.piano}</span>
                                </div>
                              </div>
                            )}
                            <div className="flex items-center gap-3">
                              <DoorOpen size={16} className="text-brand-oro shrink-0" />
                              <div>
                                <span className="block text-[10px] font-sans text-brand-blu/50 uppercase tracking-wider">Locali</span>
                                <span className="text-sm font-sans font-medium">
                                  {a.titolo.toLowerCase().includes('trilocale') ? '3'
                                    : a.titolo.toLowerCase().includes('bilocale') ? '2'
                                    : project.locali.split('+')[0].trim()}
                                </span>
                              </div>
                            </div>
                            {project.consegna && (
                              <div className="flex items-center gap-3">
                                <Calendar size={16} className="text-brand-oro shrink-0" />
                                <div>
                                  <span className="block text-[10px] font-sans text-brand-blu/50 uppercase tracking-wider">Consegna</span>
                                  <span className="text-sm font-sans font-medium">{project.consegna}</span>
                                </div>
                              </div>
                            )}
                            <div className="flex items-center gap-3">
                              <Euro size={16} className="text-brand-oro shrink-0" />
                              <div>
                                <span className="block text-[10px] font-sans text-brand-blu/50 uppercase tracking-wider">Prezzo</span>
                                <span className="text-sm font-sans font-medium">Su richiesta</span>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            {!a.venduto && (
                              <>
                                <ModuloVisita progetto={project.title} appartamento={a.titolo} />
                                <a
                                  href={`https://wa.me/393454636063?text=${encodeURIComponent(`Buongiorno, vorrei informazioni su ${project.title} – ${a.titolo} e fissare una visita.`)}`}
                                  target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center justify-center gap-2 w-full border border-brand-blu text-brand-blu px-6 py-3 text-sm font-sans font-medium uppercase tracking-wider hover:bg-brand-blu hover:text-white transition-all duration-300"
                                >
                                  Scrivi su WhatsApp
                                </a>
                              </>
                            )}
                            {project.planimetria && (
                              <a href={project.planimetria} download
                                className="inline-flex items-center justify-center gap-2 w-full border border-brand-blu text-brand-blu px-6 py-3 text-sm font-sans font-medium uppercase tracking-wider hover:bg-brand-blu hover:text-white transition-all duration-300">
                                <Download size={15} />
                                Scarica planimetria (PDF)
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Finiture */}
              <AnimatedSection delay={0.1}>
                <div className="border-t border-brand-beige-dark pt-16">
                  <h3 className="font-serif text-2xl font-semibold mb-8">Finiture e Materiali</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.finiture.map(f => (
                      <div key={f} className="flex items-center gap-3 p-4 bg-brand-beige">
                        <Check size={16} className="text-brand-oro shrink-0" />
                        <span className="text-sm font-sans text-brand-blu">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </section>
        </>
      ) : (
        // ── LAYOUT ORIGINALE (senza appartamenti) ──────────────────────
        <>
          <section className="relative bg-brand-blu flex items-end overflow-hidden min-h-[50vh]">
            <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none">
              <img src="/logo-icon.png" alt="" className="w-48 md:w-64 lg:w-80 opacity-[0.06]" />
            </div>
            <div className="relative z-10 section-padding py-20 md:py-28 w-full max-w-7xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <Link href="/#progetti" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-sans mb-10 transition-colors">
                  <ArrowLeft size={16} /> Tutti i progetti
                </Link>
                <div className="flex items-center gap-3 mb-6">
                  <span className={`px-3 py-1.5 text-xs font-sans font-medium uppercase tracking-wider ${statusColors[project.status]}`}>{project.statusLabel}</span>
                  {project.personalizzabile && (
                    <span className="px-3 py-1.5 text-xs font-sans font-medium uppercase tracking-wider bg-brand-oro text-white">Personalizzabile</span>
                  )}
                </div>
                <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-4 leading-tight">{project.title}</h1>
                <div className="flex items-center gap-2 text-white/40">
                  <MapPin size={14} />
                  <span className="font-sans text-sm">{project.indirizzo}</span>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="section-padding py-16 md:py-24">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2 order-2 lg:order-1">
                  <AnimatedSection>
                    <h2 className="heading-section mb-6">Il Progetto</h2>
                    <p className="body-text mb-12">{project.description}</p>
                  </AnimatedSection>

                  {project.modelli3d && project.modelli3d.length > 0 && (
                    <AnimatedSection delay={0.1}>
                      <h3 className="font-serif text-2xl font-semibold mb-3 flex items-center gap-3">
                        <Box size={22} className="text-brand-oro" /> Esplora in 3D
                      </h3>
                      <p className="font-sans text-sm text-brand-blu/60 mb-8">Ruota il modello o entra nelle stanze con &ldquo;Passeggia&rdquo;.</p>
                      <div className="space-y-10 mb-12">
                        {project.modelli3d.map(m => (
                          <div key={m.src}>
                            <div className="hidden md:block relative w-full aspect-[16/10] bg-brand-beige overflow-hidden">
                              <iframe src={m.src} title={`Modello 3D — ${project.title}, ${m.titolo}`} className="absolute inset-0 w-full h-full border-0" allow="fullscreen; xr-spatial-tracking" loading="lazy" />
                            </div>
                            <a href={m.src} target="_blank" rel="noopener noreferrer" className="md:hidden flex items-center justify-center gap-3 w-full py-8 bg-brand-beige hover:bg-brand-beige/80 transition-colors">
                              <Box size={24} className="text-brand-oro" />
                              <span className="font-sans text-sm font-semibold uppercase tracking-wider text-brand-blu">Esplora in 3D</span>
                              <ExternalLink size={16} className="text-brand-oro" />
                            </a>
                          </div>
                        ))}
                      </div>
                    </AnimatedSection>
                  )}

                  {project.renders && project.renders.length > 0 && (
                    <AnimatedSection delay={0.15}>
                      <h3 className="font-serif text-2xl font-semibold mb-8">Render del progetto</h3>
                      <div className="grid grid-cols-2 gap-3 mb-12">
                        {project.renders.map((src, j) => (
                          <div key={j} className="overflow-hidden aspect-[4/3] bg-brand-beige">
                            <img src={src} alt={`Render ${j + 1} — ${project.title}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                          </div>
                        ))}
                      </div>
                    </AnimatedSection>
                  )}

                  <AnimatedSection delay={0.2}>
                    <h3 className="font-serif text-2xl font-semibold mb-8">Finiture e Materiali</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.finiture.map(f => (
                        <div key={f} className="flex items-center gap-3 p-4 bg-brand-beige">
                          <Check size={16} className="text-brand-oro shrink-0" />
                          <span className="text-sm font-sans text-brand-blu">{f}</span>
                        </div>
                      ))}
                    </div>
                  </AnimatedSection>
                </div>

                <div className="order-1 lg:order-2">
                  <AnimatedSection delay={0.15}>
                    <div className="bg-brand-beige p-8 sticky top-28">
                      {project.personalizzabile && (
                        <div className="flex items-start gap-3 bg-brand-oro/10 border border-brand-oro/30 p-4 mb-6">
                          <span className="text-brand-oro mt-0.5">✦</span>
                          <div>
                            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-oro mb-1">Personalizzabile</p>
                            <p className="font-sans text-xs text-brand-blu/60 leading-relaxed">Acquistando su carta puoi scegliere disposizione degli ambienti, finiture e materiali.</p>
                          </div>
                        </div>
                      )}
                      <h3 className="font-serif text-lg font-bold mb-6">Dettagli</h3>
                      <div className="space-y-5">
                        <div className="flex items-center gap-4">
                          <Maximize2 size={18} className="text-brand-oro" />
                          <div>
                            <span className="block text-xs font-sans text-brand-blu/50 uppercase tracking-wider">Superficie</span>
                            <span className="text-sm font-sans font-medium">{project.mq} mq</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <DoorOpen size={18} className="text-brand-oro" />
                          <div>
                            <span className="block text-xs font-sans text-brand-blu/50 uppercase tracking-wider">Tipologia</span>
                            <span className="text-sm font-sans font-medium">{project.locali}</span>
                          </div>
                        </div>
                        {project.piano && (
                          <div className="flex items-center gap-4">
                            <Building size={18} className="text-brand-oro" />
                            <div>
                              <span className="block text-xs font-sans text-brand-blu/50 uppercase tracking-wider">Piano</span>
                              <span className="text-sm font-sans font-medium">{project.piano}</span>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-4">
                          <Calendar size={18} className="text-brand-oro" />
                          <div>
                            <span className="block text-xs font-sans text-brand-blu/50 uppercase tracking-wider">{project.consegna ? 'Consegna prevista' : 'Anno'}</span>
                            <span className="text-sm font-sans font-medium">{project.consegna ?? project.anno}</span>
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-brand-beige-dark mt-8 pt-8">
                        <p className="text-xs font-sans text-brand-blu/50 mb-1 uppercase tracking-wider">Unità abitative</p>
                        <p className="font-serif text-3xl font-bold text-brand-oro">{project.unita}</p>
                      </div>
                      <div className="mt-8 space-y-3">
                        <Link href="/#contatti" className="btn-primary w-full justify-center">Richiedi Informazioni</Link>
                        <a href={`https://wa.me/393454636063?text=Buongiorno%2C%20vorrei%20informazioni%20sul%20progetto%20${encodeURIComponent(project.title)}`} target="_blank" rel="noopener noreferrer" className="btn-outline w-full justify-center">
                          Scrivi su WhatsApp
                        </a>
                        {project.planimetria && (
                          <a href={project.planimetria} download className="inline-flex items-center justify-center gap-2 w-full border border-brand-oro text-brand-oro px-8 py-4 text-sm font-sans font-medium uppercase tracking-wider hover:bg-brand-oro hover:text-white transition-all duration-300">
                            <Download size={16} />
                            Scarica Planimetria
                          </a>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
      {!hasAppartamenti && <WhatsAppButton />}
    </main>
  )
}
