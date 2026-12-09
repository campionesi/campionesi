'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Maximize2, DoorOpen, Building, Calendar, Check, Download, Box, ExternalLink } from 'lucide-react'
import { Project } from '@/data/projects'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import AnimatedSection from '@/components/AnimatedSection'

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

  return (
    <main>
      <Navbar />

      {/* Hero — tipografico, niente foto */}
      <section className="relative bg-brand-blu flex items-end overflow-hidden min-h-[50vh]">
        {/* Decorative logo */}
        <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <img
            src="/logo-icon.png"
            alt=""
            className="w-48 md:w-64 lg:w-80 opacity-[0.06]"
          />
        </div>

        <div className="relative z-10 section-padding py-20 md:py-28 w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/#progetti"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-sans mb-10 transition-colors"
            >
              <ArrowLeft size={16} /> Tutti i progetti
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <span className={`px-3 py-1.5 text-xs font-sans font-medium uppercase tracking-wider ${statusColors[project.status]}`}>
                {project.statusLabel}
              </span>
              {project.personalizzabile && (
                <span className="px-3 py-1.5 text-xs font-sans font-medium uppercase tracking-wider bg-brand-oro text-white">
                  Personalizzabile
                </span>
              )}
            </div>

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-4 leading-tight">
              {project.title}
            </h1>

            <div className="flex items-center gap-2 text-white/40">
              <MapPin size={14} />
              <span className="font-sans text-sm">{project.indirizzo}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16">

            {/* Main content */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <AnimatedSection>
                <h2 className="heading-section mb-6">Il Progetto</h2>
                <p className="body-text mb-12">{project.description}</p>
              </AnimatedSection>

              {project.appartamenti && project.appartamenti.length > 0 ? (
                <AnimatedSection delay={0.1}>
                  {/* Nav appartamenti */}
                  <div className="flex gap-3 mb-10 border-b border-brand-beige-dark pb-4">
                    {project.appartamenti.map((a, i) => (
                      <a
                        key={i}
                        href={`#appartamento-${i + 1}`}
                        className="inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-brand-blu/50 hover:text-brand-oro transition-colors"
                      >
                        {a.titolo}
                        {a.venduto && (
                          <span className="px-2 py-0.5 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-blu text-white">Venduto</span>
                        )}
                        {!a.venduto && (
                          <span className="px-2 py-0.5 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-oro text-white">Disponibile</span>
                        )}
                      </a>
                    ))}
                  </div>

                  <div className="space-y-20 mb-12">
                    {project.appartamenti.map((a, i) => (
                      <div key={i} id={`appartamento-${i + 1}`}>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-serif text-2xl font-semibold">{a.titolo}</h3>
                          {a.venduto && (
                            <span className="px-3 py-1 text-xs font-sans font-semibold uppercase tracking-wider bg-brand-blu text-white">Venduto</span>
                          )}
                          {!a.venduto && (
                            <span className="px-3 py-1 text-xs font-sans font-semibold uppercase tracking-wider bg-brand-oro text-white">Disponibile</span>
                          )}
                        </div>
                        {a.venduto && (
                          <p className="font-sans text-sm text-brand-blu/50 mb-4 italic">Appartamento già venduto, non più disponibile. Render e modello 3D restano come riferimento del progetto.</p>
                        )}
                        {a.descrizione && (
                          <p className="font-sans text-sm text-brand-blu/60 mb-8">{a.descrizione}</p>
                        )}

                        {/* Render */}
                        {a.renders.length > 0 && (
                          <div className="mb-10">
                            <div className="grid grid-cols-2 gap-3">
                              {a.renders.map((src, j) => (
                                <a
                                  key={j}
                                  href={src}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="overflow-hidden aspect-[4/3] bg-brand-beige block"
                                >
                                  <img
                                    src={src}
                                    alt={`${a.titolo} — render ${j + 1}`}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                  />
                                </a>
                              ))}
                            </div>
                            <p className="font-sans text-xs text-brand-blu/40 mt-3">Immagini indicative: arredi e finiture possono variare.</p>
                          </div>
                        )}

                        {/* Modello 3D */}
                        {a.modello3d && (
                          <div>
                            <h4 className="font-serif text-lg font-semibold mb-3 flex items-center gap-2">
                              <Box size={18} className="text-brand-oro" /> Esplora in 3D
                            </h4>
                            <p className="font-sans text-sm text-brand-blu/60 mb-4">
                              Ruota il modello o entra nelle stanze con &ldquo;Passeggia&rdquo;.
                            </p>
                            <div className="flex items-center justify-end mb-2">
                              <a
                                href={a.modello3d}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden md:inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-wider text-brand-oro hover:text-brand-blu transition-colors"
                              >
                                Schermo intero <ExternalLink size={13} />
                              </a>
                            </div>
                            <div className="hidden md:block relative w-full aspect-[16/10] bg-brand-beige overflow-hidden">
                              <iframe
                                src={a.modello3d}
                                title={`Modello 3D — ${project.title}, ${a.titolo}`}
                                className="absolute inset-0 w-full h-full border-0"
                                allow="fullscreen; xr-spatial-tracking"
                                loading="lazy"
                              />
                            </div>
                            <a
                              href={a.modello3d}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="md:hidden flex items-center justify-center gap-3 w-full py-8 bg-brand-beige hover:bg-brand-beige/80 transition-colors"
                            >
                              <Box size={24} className="text-brand-oro" />
                              <span className="font-sans text-sm font-semibold uppercase tracking-wider text-brand-blu">Esplora in 3D</span>
                              <ExternalLink size={16} className="text-brand-oro" />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </AnimatedSection>
              ) : (
                <>
                  {project.modelli3d && project.modelli3d.length > 0 && (
                    <AnimatedSection delay={0.1}>
                      <h3 className="font-serif text-2xl font-semibold mb-3 flex items-center gap-3">
                        <Box size={22} className="text-brand-oro" /> Esplora in 3D
                      </h3>
                      <p className="font-sans text-sm text-brand-blu/60 mb-8">
                        Ruota il modello o entra nelle stanze con &ldquo;Passeggia&rdquo;. Arredi e finiture sono quelli che usiamo nei nostri appartamenti.
                      </p>
                      <div className="space-y-10 mb-12">
                        {project.modelli3d.map(m => (
                          <div key={m.src}>
                            <div className="flex items-center justify-end mb-3">
                              <a
                                href={m.src}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden md:inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-wider text-brand-oro hover:text-brand-blu transition-colors"
                              >
                                Schermo intero <ExternalLink size={13} />
                              </a>
                            </div>
                            <div className="hidden md:block relative w-full aspect-[16/10] bg-brand-beige overflow-hidden">
                              <iframe
                                src={m.src}
                                title={`Modello 3D — ${project.title}, ${m.titolo}`}
                                className="absolute inset-0 w-full h-full border-0"
                                allow="fullscreen; xr-spatial-tracking"
                                loading="lazy"
                              />
                            </div>
                            <a
                              href={m.src}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="md:hidden flex items-center justify-center gap-3 w-full py-8 bg-brand-beige hover:bg-brand-beige/80 transition-colors"
                            >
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
                            <img
                              src={src}
                              alt={`Render ${j + 1} — ${project.title}`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                        ))}
                      </div>
                    </AnimatedSection>
                  )}
                </>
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

            {/* Sidebar */}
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
                        <span className="block text-xs font-sans text-brand-blu/50 uppercase tracking-wider">
                          {project.consegna ? 'Consegna prevista' : 'Anno'}
                        </span>
                        <span className="text-sm font-sans font-medium">
                          {project.consegna ?? project.anno}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-brand-beige-dark mt-8 pt-8">
                    <p className="text-xs font-sans text-brand-blu/50 mb-1 uppercase tracking-wider">Unità abitative</p>
                    <p className="font-serif text-3xl font-bold text-brand-oro">{project.unita}</p>
                  </div>

                  <div className="mt-8 space-y-3">
                    <Link href="/#contatti" className="btn-primary w-full justify-center">
                      Richiedi Informazioni
                    </Link>
                    <a
                      href={`https://wa.me/393454636063?text=Buongiorno%2C%20vorrei%20informazioni%20sul%20progetto%20${encodeURIComponent(project.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full justify-center"
                    >
                      Scrivi su WhatsApp
                    </a>
                    {project.planimetria && (
                      <a
                        href={project.planimetria}
                        download
                        className="inline-flex items-center justify-center gap-2 w-full border border-brand-oro text-brand-oro px-8 py-4 text-sm font-sans font-medium uppercase tracking-wider hover:bg-brand-oro hover:text-white transition-all duration-300"
                      >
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

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
