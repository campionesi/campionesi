'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import SectionLabel from './SectionLabel'
import { projects } from '@/data/projects'

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const isCompletato = project.status === 'completato'
  const hasAppartamenti = project.appartamenti && project.appartamenti.length > 0
  const hasTour3D = hasAppartamenti && project.appartamenti!.some(a => a.modello3d)

  // Disponibilità calcolata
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

  // Range mq appartamenti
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
        <div className={`relative h-full flex flex-col transition-all duration-500 ${
          isCompletato ? 'bg-brand-blu' : 'bg-brand-beige'
        }`}>

          {/* Copertina 4:3 */}
          {project.hero && (
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={project.hero}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {/* Overlay badge */}
              {hasAppartamenti && (
                <div className="absolute inset-x-0 top-0 p-3 flex items-start justify-between">
                  {hasTour3D && (
                    <span className="px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider bg-brand-blu text-white">
                      Tour 3D
                    </span>
                  )}
                  <span className={`ml-auto px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider ${disponibilitaBg}`}>
                    {disponibilitaLabel}
                  </span>
                </div>
              )}
              {isCompletato && (
                <div className="absolute inset-0 bg-brand-blu/40" />
              )}
            </div>
          )}

          {/* Content */}
          <div className={`flex flex-col flex-1 p-6 ${!project.hero ? 'min-h-[260px] p-8' : ''}`}>
            {/* Top row (no-image fallback) */}
            {!project.hero && (
              <div className="flex items-start justify-between mb-auto">
                <div className="flex flex-col gap-2">
                  <span className={`text-xs font-sans font-medium uppercase tracking-[0.2em] ${
                    isCompletato ? 'text-brand-oro' : 'text-brand-blu/50'
                  }`}>
                    {project.zona}
                  </span>
                  {project.personalizzabile && (
                    <span className="inline-block px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-brand-oro/20 text-brand-oro border border-brand-oro/30">
                      Personalizzabile
                    </span>
                  )}
                  {isCompletato && (
                    <span className="inline-block px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-white/10 text-white/60 border border-white/20">
                      Venduto
                    </span>
                  )}
                </div>
                <span className={`font-serif text-6xl font-light leading-none select-none transition-colors duration-500 ${
                  isCompletato ? 'text-white/10 group-hover:text-white/20' : 'text-brand-blu/10 group-hover:text-brand-blu/20'
                }`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            )}

            {/* Zona (con immagine) */}
            {project.hero && (
              <span className={`text-xs font-sans font-medium uppercase tracking-[0.2em] mb-2 ${
                isCompletato ? 'text-brand-oro' : 'text-brand-blu/50'
              }`}>
                {project.zona}
              </span>
            )}

            <h3 className={`font-serif text-xl font-semibold mb-2 transition-colors duration-300 ${
              isCompletato ? 'text-white group-hover:text-brand-oro' : 'text-brand-blu group-hover:text-brand-oro'
            }`}>
              {project.title}
            </h3>
            <p className={`font-sans text-sm leading-relaxed line-clamp-2 mb-6 ${
              isCompletato ? 'text-white/50' : 'text-brand-blu/50'
            }`}>
              {project.shortDescription}
            </p>

            {/* Bottom row */}
            <div className={`mt-auto pt-4 border-t flex items-end justify-between ${
              isCompletato ? 'border-white/10' : 'border-brand-blu/10'
            }`}>
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`font-sans text-xs ${isCompletato ? 'text-white/40' : 'text-brand-blu/40'}`}>
                  {mqLabel}
                </span>
                <span className={`font-sans text-xs ${isCompletato ? 'text-white/20' : 'text-brand-blu/20'}`}>·</span>
                <span className={`font-sans text-xs ${isCompletato ? 'text-white/40' : 'text-brand-blu/40'}`}>
                  {project.locali}
                </span>
                <span className={`font-sans text-xs ${isCompletato ? 'text-white/20' : 'text-brand-blu/20'}`}>·</span>
                <span className={`font-sans text-xs ${isCompletato ? 'text-white/40' : 'text-brand-blu/40'}`}>
                  {project.consegna ?? project.anno}
                </span>
              </div>
              <div className={`w-8 h-8 flex items-center justify-center border transition-all duration-300 shrink-0 ml-2 ${
                isCompletato
                  ? 'border-white/20 text-white/40 group-hover:border-brand-oro group-hover:text-brand-oro'
                  : 'border-brand-blu/20 text-brand-blu/40 group-hover:border-brand-oro group-hover:text-brand-oro'
              }`}>
                <ArrowUpRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </AnimatedSection>
  )
}

const IN_CORSO_ORDER = ['via-maj', 'via-piranesi', 'via-bergamo', 'via-botta']

export default function Progetti() {
  const completati = projects.filter(p => p.status === 'completato')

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
          <p className="body-text max-w-2xl mb-20">
            Dai progetti in corso a quelli completati.
            Ogni intervento racconta il nostro modo di lavorare.
          </p>
        </AnimatedSection>

        {/* In Corso */}
        <AnimatedSection>
          <div className="flex items-center gap-5 mb-8">
            <span className="font-serif text-2xl md:text-3xl font-semibold text-brand-oro">In Corso</span>
            <div className="flex-1 h-px bg-brand-oro/20" />
            <span className="font-serif text-xl text-brand-oro/40">{inCorso.length}</span>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {inCorso.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* Completati */}
        <AnimatedSection>
          <div className="flex items-center gap-5 mb-8">
            <span className="font-serif text-2xl md:text-3xl font-semibold text-brand-blu">Completati</span>
            <div className="flex-1 h-px bg-brand-beige-dark" />
            <span className="font-serif text-xl text-brand-blu/30">{completati.length}</span>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {completati.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
