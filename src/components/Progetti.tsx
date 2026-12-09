'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import SectionLabel from './SectionLabel'
import { projects } from '@/data/projects'

// ── Card IN CORSO — con render/copertina ──────────────────────────────────
function InCorsoCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const hasAppartamenti = project.appartamenti && project.appartamenti.length > 0
  const hasTour3D = hasAppartamenti && project.appartamenti!.some(a => a.modello3d)

  let disponibilitaLabel = ''
  let disponibilitaBg = 'bg-white text-brand-blu'
  if (hasAppartamenti) {
    const totale = project.appartamenti!.length
    const venduti = project.appartamenti!.filter(a => a.venduto).length
    const disponibili = totale - venduti
    if (disponibili === 0) {
      disponibilitaLabel = 'Venduto'
      disponibilitaBg = 'bg-white/80 text-brand-blu/60'
    } else {
      disponibilitaLabel = disponibili === totale ? `${disponibili} disponibili` : `${disponibili} disponibile`
    }
  }

  let mqLabel = `${project.mq} mq`
  if (hasAppartamenti) {
    const mqVals = project.appartamenti!.map(a => a.mq).filter((v): v is number => v !== undefined)
    if (mqVals.length > 1) {
      const min = Math.min(...mqVals)
      const max = Math.max(...mqVals)
      mqLabel = min === max ? `${min} mq` : `${min}–${max} mq`
    } else if (mqVals.length === 1) {
      mqLabel = `${mqVals[0]} mq`
    }
  }

  return (
    <AnimatedSection delay={index * 0.08}>
      <Link href={`/progetti/${project.slug}`} className="group block h-full">
        <div className="relative h-full flex flex-col bg-brand-beige transition-all duration-500">
          {project.hero && (
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={project.hero} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              {hasAppartamenti && (
                <div className="absolute inset-x-0 top-0 p-3 flex items-start justify-between">
                  {hasTour3D && (
                    <span className="px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-blu text-white">Tour 3D</span>
                  )}
                  <span className={`ml-auto px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider ${disponibilitaBg}`}>
                    {disponibilitaLabel}
                  </span>
                </div>
              )}
            </div>
          )}
          <div className={`flex flex-col flex-1 p-6 ${!project.hero ? 'min-h-[260px] p-8' : ''}`}>
            {!project.hero && (
              <div className="flex items-start justify-between mb-auto">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-brand-blu/50">{project.zona}</span>
                  {project.personalizzabile && (
                    <span className="inline-block px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-brand-oro/20 text-brand-oro border border-brand-oro/30">Personalizzabile</span>
                  )}
                </div>
                <span className="font-serif text-6xl font-light leading-none select-none text-brand-blu/10 group-hover:text-brand-blu/20 transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            )}
            {project.hero && (
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-brand-blu/50">{project.zona}</span>
                {project.personalizzabile && (
                  <span className="ml-auto px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-brand-oro/20 text-brand-oro border border-brand-oro/30">Personalizzabile</span>
                )}
              </div>
            )}
            <h3 className="font-serif text-xl font-semibold mb-2 text-brand-blu group-hover:text-brand-oro transition-colors duration-300">{project.title}</h3>
            <p className="font-sans text-sm leading-relaxed line-clamp-2 mb-6 text-brand-blu/50">{project.shortDescription}</p>
            <div className="mt-auto pt-4 border-t border-brand-blu/10 flex items-end justify-between">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-sans text-xs text-brand-blu/40">{mqLabel}</span>
                <span className="font-sans text-xs text-brand-blu/20">·</span>
                <span className="font-sans text-xs text-brand-blu/40">{project.locali}</span>
                <span className="font-sans text-xs text-brand-blu/20">·</span>
                <span className="font-sans text-xs text-brand-blu/40">{project.consegna ?? project.anno}</span>
              </div>
              <div className="w-8 h-8 flex items-center justify-center border border-brand-blu/20 text-brand-blu/40 group-hover:border-brand-oro group-hover:text-brand-oro transition-all duration-300 shrink-0 ml-2">
                <ArrowUpRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </AnimatedSection>
  )
}

// ── Card COMPLETATI — stile originale senza immagine ──────────────────────
function CompletatiCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <AnimatedSection delay={index * 0.08}>
      <Link href={`/progetti/${project.slug}`} className="group block h-full">
        <div className="relative h-full min-h-[260px] p-8 flex flex-col justify-between bg-brand-blu hover:bg-brand-blu-light transition-colors duration-500">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-brand-oro">{project.zona}</span>
              <span className="inline-block px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-white/10 text-white/60 border border-white/20">Venduto</span>
            </div>
            <span className="font-serif text-6xl font-light leading-none select-none text-white/10 group-hover:text-white/20 transition-colors duration-500">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="mt-6">
            <h3 className="font-serif text-2xl font-semibold mb-3 text-white group-hover:text-brand-oro transition-colors duration-300">{project.title}</h3>
            <p className="font-sans text-sm leading-relaxed line-clamp-2 text-white/50">{project.shortDescription}</p>
          </div>
          <div className="mt-8 pt-5 border-t border-white/10 flex items-end justify-between">
            <div className="flex items-center gap-4">
              <span className="font-sans text-xs text-white/40">{project.mq} mq</span>
              <span className="font-sans text-xs text-white/20">·</span>
              <span className="font-sans text-xs text-white/40">{project.locali}</span>
              <span className="font-sans text-xs text-white/20">·</span>
              <span className="font-sans text-xs text-white/40">{project.consegna ?? project.anno}</span>
            </div>
            <div className="w-8 h-8 flex items-center justify-center border border-white/20 text-white/40 group-hover:border-brand-oro group-hover:text-brand-oro transition-all duration-300">
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </AnimatedSection>
  )
}

// ── Ordine in corso ───────────────────────────────────────────────────────
const IN_CORSO_ORDER = ['via-maj', 'via-piranesi', 'via-bergamo', 'via-botta']

// ── Sezione In Corso (esportata come default per la home) ─────────────────
export default function ProgettiInCorso() {
  const inCorsoRaw = projects.filter(p => p.status === 'in-corso')
  const inCorso = [
    ...IN_CORSO_ORDER.map(slug => inCorsoRaw.find(p => p.slug === slug)).filter(Boolean),
    ...inCorsoRaw.filter(p => !IN_CORSO_ORDER.includes(p.slug)),
  ] as typeof inCorsoRaw

  return (
    <section id="progetti" className="section-padding pt-12 md:pt-16 pb-20 md:pb-28 lg:pb-36 bg-white">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <SectionLabel>I Nostri Progetti</SectionLabel>
          <h2 className="heading-section mt-4 mb-6">
            Ogni immobile,<br />
            <span className="text-brand-oro">una trasformazione.</span>
          </h2>
          <p className="body-text max-w-2xl mb-16">
            Appartamenti pensati per chi cerca qualità, design e posizioni centrali a Milano.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="flex items-center gap-5 mb-8">
            <span className="font-serif text-2xl md:text-3xl font-semibold text-brand-oro">In Corso</span>
            <div className="flex-1 h-px bg-brand-oro/20" />
            <span className="font-serif text-xl text-brand-oro/40">{inCorso.length}</span>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {inCorso.map((project, i) => (
            <InCorsoCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Sezione Completati (esportata separatamente, va in fondo alla home) ───
export function ProgettiCompletati() {
  const completati = projects.filter(p => p.status === 'completato')
  if (completati.length === 0) return null

  return (
    <section id="completati" className="section-padding pt-16 pb-20 md:pb-28 bg-brand-beige">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-5 mb-12">
            <span className="font-serif text-2xl md:text-3xl font-semibold text-brand-blu/50">Progetti completati</span>
            <div className="flex-1 h-px bg-brand-blu/10" />
            <span className="font-serif text-xl text-brand-blu/20">{completati.length}</span>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {completati.map((project, i) => (
            <CompletatiCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
