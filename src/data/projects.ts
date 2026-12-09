export type ProjectStatus = 'completato' | 'in-corso'

export interface Project {
  slug: string
  title: string
  zona: string
  indirizzo: string
  status: ProjectStatus
  statusLabel: string
  description: string
  shortDescription: string
  mq: number
  locali: string
  piano?: string
  anno: string
  unita: number
  consegna?: string
  personalizzabile?: boolean
  planimetria?: string
  renders?: string[]
  modelli3d?: { src: string; titolo: string }[]
  appartamenti?: { titolo: string; descrizione?: string; modello3d?: string; renders: string[]; venduto?: boolean; mq?: number }[]
  finiture: string[]
  images: string[]
  hero: string
}

export const projects: Project[] = [
  // ── COMPLETATI ─────────────────────────────────────────────
  {
    slug: 'viale-regina-margherita',
    title: 'Viale Regina Margherita',
    zona: 'Porta Vittoria',
    indirizzo: 'Viale Regina Margherita, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Ristrutturazione integrale di un appartamento di 90 mq trasformato in un elegante trilocale. Intervento completo degli impianti, parquet in rovere naturale, cucina italiana su misura e bagno con sanitari sospesi di design. Consegnato chiavi in mano, arredato e pronto da vivere.',
    shortDescription: 'Trilocale di 90 mq completamente ristrutturato in Porta Vittoria.',
    mq: 90,
    locali: 'Trilocale',
    anno: '2024',
    unita: 1,
    finiture: ['Parquet in rovere naturale', 'Cucina italiana su misura', 'Sanitari sospesi di design', 'Infissi in legno con doppio vetro', 'Impianti completamente rifatti'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
  },
  {
    slug: 'via-maestri-campionesi',
    title: 'Via Maestri Campionesi',
    zona: 'Porta Romana',
    indirizzo: 'Via Maestri Campionesi, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Frazionamento di un appartamento di 130 mq in tre unità indipendenti: due bilocali e un monolocale. Ogni unità è stata ristrutturata con finiture di pregio e arredata con mobili italiani. Un intervento che coniuga ottimizzazione degli spazi e qualità costruttiva di alto livello.',
    shortDescription: 'Frazionamento in 3 unità (2 bilocali + monolocale) in Porta Romana.',
    mq: 130,
    locali: '2 Bilocali + Monolocale',
    anno: '2024',
    unita: 3,
    finiture: ['Parquet in rovere massello', 'Mobili italiani su misura', 'Sanitari sospesi italiani', 'Infissi in legno', 'Porte a filomuro laccate'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
  },
  {
    slug: 'via-morosini',
    title: 'Via Morosini',
    zona: 'Porta Romana',
    indirizzo: 'Via Morosini, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Frazionamento di 105 mq in due bilocali indipendenti, entrambi ristrutturati con finiture di pregio. Parquet in rovere a spina di pesce, cucine con isola e bagni con rivestimenti in gres effetto marmo. Appartamenti consegnati arredati e immediatamente abitabili.',
    shortDescription: '2 bilocali da 105 mq totali con finiture di pregio in Porta Romana.',
    mq: 105,
    locali: '2 Bilocali',
    anno: '2025',
    unita: 2,
    finiture: ['Parquet in rovere a spina di pesce', 'Cucina con isola', 'Gres effetto marmo', 'Sanitari sospesi Ideal Standard', 'Infissi in legno massello'],
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
  },
  {
    slug: 'piazzale-libia',
    title: 'Piazzale Libia',
    zona: 'Porta Romana',
    indirizzo: 'Piazzale Libia, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Frazionamento di un appartamento di 98 mq in due bilocali di alta qualità. Intervento completo con rifacimento degli impianti, parquet in rovere spazzolato e arredi italiani su misura. Posizione privilegiata in Piazzale Libia, nel cuore del quartiere Porta Romana.',
    shortDescription: '2 bilocali da 98 mq totali in posizione privilegiata in Piazzale Libia.',
    mq: 98,
    locali: '2 Bilocali',
    anno: '2025',
    unita: 2,
    finiture: ['Parquet in rovere spazzolato', 'Arredi italiani su misura', 'Sanitari sospesi Ceramica Flaminia', 'Infissi in legno con doppio vetro', 'Climatizzazione canalizzata'],
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80',
  },
  {
    slug: 'via-friuli',
    title: 'Via Friuli',
    zona: 'Porta Vittoria',
    indirizzo: 'Via Friuli 14, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Ristrutturazione completa di un bilocale di 55 mq. Nonostante la metratura contenuta, il progetto ha ottimizzato ogni centimetro: soluzioni su misura per cucina e bagno, parquet in rovere massello e infissi in legno per un risultato elegante e funzionale.',
    shortDescription: 'Bilocale di 55 mq completamente ristrutturato con soluzioni su misura.',
    mq: 55,
    locali: 'Bilocale',
    anno: '2025',
    unita: 1,
    finiture: ['Parquet in rovere massello', 'Cucina su misura', 'Sanitari sospesi di design', 'Infissi in legno', 'Arredi ottimizzati per gli spazi'],
    images: [
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1600&q=80',
  },
  {
    slug: 'via-stoppani',
    title: 'Via Stoppani',
    zona: 'Porta Venezia',
    indirizzo: 'Via Stoppani, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Frazionamento di 135 mq in due unità distinte: un bilocale e un trilocale. Entrambi ristrutturati con finiture premium nel vivace quartiere di Porta Venezia. Parquet in rovere naturale, cucine italiane complete e bagni con rivestimenti di pregio.',
    shortDescription: 'Bilocale e trilocale da 135 mq totali nel cuore di Porta Venezia.',
    mq: 135,
    locali: 'Bilocale + Trilocale',
    anno: '2026',
    unita: 2,
    finiture: ['Parquet in rovere naturale', 'Cucine italiane complete', 'Sanitari sospesi Duravit', 'Infissi in legno massello', 'Porte blindate classe 3'],
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600&q=80',
  },

  // ── IN CORSO ───────────────────────────────────────────────
  {
    slug: 'via-pinaroli',
    planimetria: '/planimetria-via-pinaroli.pdf',
    renders: ['/pinaroli-1.png', '/pinaroli-2.png', '/pinaroli-3.png', '/pinaroli-4.png'],
    title: 'Via Pinaroli',
    zona: 'Porta Romana',
    indirizzo: 'Via Pinaroli, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Ristrutturazione integrale di un bilocale di 75 mq al primo piano in Porta Romana. Intervento completato con finiture di alta qualità e arredi italiani su misura.',
    shortDescription: 'Bilocale di 75 mq al 1° piano in Porta Romana.',
    mq: 75,
    locali: 'Bilocale',
    piano: '1° piano',
    anno: '2026',
    consegna: 'Settembre 2026',
    unita: 1,
    finiture: ['Parquet in rovere naturale', 'Cucina italiana su misura', 'Sanitari sospesi di design', 'Infissi in legno con doppio vetro', 'Impianti completamente rifatti'],
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
  },
  {
    slug: 'via-botta',
    planimetria: '/planimetria-via-botta.pdf',
    title: 'Via Botta',
    zona: 'Porta Romana',
    indirizzo: 'Via Botta, Milano',
    status: 'in-corso',
    statusLabel: 'In Corso',
    description: 'Frazionamento di 110 mq in due bilocali indipendenti in Porta Romana. I lavori sono in corso: entrambe le unità saranno consegnate complete di arredi e finiture di pregio. Acquistando su carta è possibile personalizzare layout e materiali.',
    shortDescription: '2 bilocali da 110 mq totali in Porta Romana — pronto da abitare.',
    mq: 110,
    locali: '2 Bilocali',
    anno: '2026',
    consegna: 'Pronto da abitare',
    unita: 2,
    appartamenti: [
      {
        titolo: 'Appartamento 1',
        descrizione: 'Bilocale finito e arredato: zona giorno aperta con cucina lineare, tavolo da pranzo e angolo TV, camera matrimoniale con armadio a tutta parete e bagno con doccia a filo pavimento.',
        modello3d: '/3d/botta-app-1.html',
        mq: 40,
        renders: [
          '/render/botta/via-botta-app1-1-zona-giorno.jpg',
          '/render/botta/via-botta-app1-2-soggiorno.jpg',
          '/render/botta/via-botta-app1-3-camera.jpg',
          '/render/botta/via-botta-app1-4-bagno.jpg',
        ],
      },
      {
        titolo: 'Appartamento 2',
        descrizione: 'Bilocale con soggiorno con divano angolare e zona pranzo, cucina lineare, camera matrimoniale con armadio a tutta parete e bagno con doccia. Appartamento già venduto.',
        modello3d: '/3d/via-botta-app-2.html',
        mq: 50,
        renders: [
          '/render/botta/via-botta-app2-1-soggiorno.jpg',
          '/render/botta/via-botta-app2-2-cucina.jpg',
          '/render/botta/via-botta-app2-3-camera.jpg',
          '/render/botta/via-botta-app2-4-bagno.jpg',
        ],
        venduto: true,
      },
    ],
    finiture: ['Parquet in rovere massello', 'Mobili italiani su misura', 'Sanitari sospesi italiani', 'Infissi in legno', 'Climatizzazione canalizzata'],
    images: [
      '/render/botta/via-botta-app1-1-zona-giorno.jpg',
    ],
    hero: '/render/botta/via-botta-app1-1-zona-giorno.jpg',
  },
  {
    slug: 'via-bergamo',
    planimetria: '/planimetria-via-bergamo.pdf',
    personalizzabile: true,
    title: 'Via Bergamo',
    zona: 'Porta Romana',
    indirizzo: 'Via Bergamo, Milano',
    status: 'in-corso',
    statusLabel: 'In Corso',
    description: 'Frazionamento di 130 mq al piano rialzato in due unità: un trilocale e un bilocale. Progetto in fase di ristrutturazione con finiture di altissimo livello. Acquisto su carta disponibile con ampia possibilità di personalizzazione degli spazi.',
    shortDescription: 'Trilocale e bilocale da 130 mq al piano rialzato — consegna novembre 2026.',
    mq: 130,
    locali: 'Trilocale + Bilocale',
    piano: 'Piano rialzato',
    anno: '2026',
    consegna: 'Novembre 2026',
    unita: 2,
    appartamenti: [
      {
        titolo: 'Trilocale',
        descrizione: 'Trilocale con zona giorno aperta: cucina lineare, tavolo da pranzo, angolo TV con mobile sospeso e nicchia con piano scrivania e mensole; camera matrimoniale con bagno, seconda camera con cabina armadio a vista e bagno privato.',
        modello3d: '/3d/via-bergamo-trilocale.html',
        mq: 68,
        renders: [
          '/render/bergamo/via-bergamo-trilo-1-cucina-pranzo.jpg',
          '/render/bergamo/via-bergamo-trilo-2-soggiorno.jpg',
          '/render/bergamo/via-bergamo-trilo-3-camera-1.jpg',
          '/render/bergamo/via-bergamo-trilo-4-camera-2-cabina.jpg',
          '/render/bergamo/via-bergamo-trilo-5-bagno.jpg',
        ],
      },
      {
        titolo: 'Bilocale',
        descrizione: 'Bilocale con zona giorno aperta: cucina lineare a 5 moduli che prosegue nel mobile TV sospeso, tavolo rotondo accanto al divano, camera matrimoniale con armadio a tutta parete e bagno con doccia a filo pavimento.',
        modello3d: '/3d/via-bergamo-bilocale.html',
        mq: 48,
        renders: [
          '/render/bergamo/via-bergamo-bilo-1-zona-giorno.jpg',
          '/render/bergamo/via-bergamo-bilo-2-soggiorno.jpg',
          '/render/bergamo/via-bergamo-bilo-3-camera.jpg',
          '/render/bergamo/via-bergamo-bilo-4-bagno.jpg',
        ],
      },
    ],
    finiture: ['Parquet in rovere spazzolato', 'Cucine italiane su misura', 'Sanitari sospesi di design', 'Infissi in legno massello', 'Domotica base'],
    images: [
      '/render/bergamo/via-bergamo-trilo-1-cucina-pranzo.jpg',
    ],
    hero: '/render/bergamo/via-bergamo-trilo-1-cucina-pranzo.jpg',
  },
  {
    slug: 'via-maj',
    planimetria: '/planimetria-via-maj.pdf',
    appartamenti: [
      {
        titolo: 'Appartamento A',
        descrizione: 'Bilocale con soggiorno aperto sul corridoio, cucina lineare e zona pranzo, camera matrimoniale con armadio a tutta parete e bagno finestrato.',
        modello3d: '/3d/maj-app-A.html',
        mq: 55,
        renders: [
          '/render/maj/via-maj-A-1-zona-giorno.jpg',
          '/render/maj/via-maj-A-2-soggiorno.jpg',
          '/render/maj/via-maj-A-3-camera.jpg',
          '/render/maj/via-maj-A-4-bagno.jpg',
        ],
      },
      {
        titolo: 'Appartamento B',
        descrizione: 'Bilocale con soggiorno, cucina ad angolo, camera matrimoniale aperta su una cabina armadio e bagno.',
        modello3d: '/3d/maj-app-B.html',
        mq: 45,
        renders: [
          '/render/maj/via-maj-B-1-soggiorno.jpg',
          '/render/maj/via-maj-B-2-cucina.jpg',
          '/render/maj/via-maj-B-3-camera.jpg',
          '/render/maj/via-maj-B-4-cabina-armadio.jpg',
          '/render/maj/via-maj-B-5-bagno.jpg',
        ],
      },
    ],
    personalizzabile: true,
    title: 'Via Maj',
    zona: 'Porta Romana',
    indirizzo: 'Via Maj, Milano',
    status: 'in-corso',
    statusLabel: 'In Corso',
    description: 'Frazionamento di 105 mq al secondo piano in due bilocali. Intervento in corso con rifacimento completo degli impianti e finiture premium. La posizione centrale e il piano elevato garantiscono luminosità e tranquillità.',
    shortDescription: '2 bilocali da 105 mq al 2° piano in Porta Romana — consegna dicembre 2026.',
    mq: 105,
    locali: '2 Bilocali',
    piano: '2° piano',
    anno: '2026',
    consegna: 'Dicembre 2026',
    unita: 2,
    finiture: ['Parquet in rovere massello', 'Mobili italiani', 'Sanitari sospesi italiani', 'Infissi in legno con doppio vetro', 'Impianti completamente rifatti'],
    images: [
      '/render/maj/via-maj-A-1-zona-giorno.jpg',
    ],
    hero: '/render/maj/via-maj-A-1-zona-giorno.jpg',
  },
  {
    slug: 'via-piranesi',
    planimetria: '/planimetria via piranesi.pdf',
    appartamenti: [
      {
        titolo: 'Appartamento 1 — con terrazzo',
        descrizione: 'Bilocale con terrazzo privato di 20 mq. Soggiorno aperto sulla cucina, camera matrimoniale, bagno e accesso diretto al terrazzo.',
        modello3d: '/3d/piranesi-app-1.html',
        mq: 55,
        renders: [
          '/render/piranesi/piranesi-app1-1-zona-giorno.jpg',
          '/render/piranesi/piranesi-app1-2-cucina.jpg',
          '/render/piranesi/piranesi-app1-3-camera.jpg',
          '/render/piranesi/piranesi-app1-4-bagno.jpg',
          '/render/piranesi/piranesi-app1-5-terrazzo.jpg',
          '/render/piranesi/piranesi-app1-6-ingresso.jpg',
        ],
      },
      {
        titolo: 'Appartamento 2',
        descrizione: 'Bilocale luminoso con soggiorno, cucina a vista, camera matrimoniale e bagno.',
        modello3d: '/3d/piranesi-app-2.html',
        mq: 50,
        renders: [
          '/render/piranesi/piranesi-app2-1-soggiorno.jpg',
          '/render/piranesi/piranesi-app2-2-cucina.jpg',
          '/render/piranesi/piranesi-app2-3-camera.jpg',
          '/render/piranesi/piranesi-app2-4-bagno.jpg',
          '/render/piranesi/piranesi-app2-5-ingresso.jpg',
        ],
      },
    ],
    title: 'Via Piranesi',
    zona: 'Porta Vittoria',
    indirizzo: 'Via Piranesi, Milano',
    status: 'in-corso',
    statusLabel: 'In Corso',
    description: 'Frazionamento di 110 mq al piano rialzato in due bilocali indipendenti, in uno stabile d\'epoca con portineria a tempo pieno. Il progetto ottimizza ogni ambiente con finiture di pregio e soluzioni su misura. Uno dei due appartamenti dispone di un terrazzo privato di 20 mq, ideale per vivere gli spazi esterni in pieno centro città.',
    shortDescription: '2 bilocali al piano rialzato con portineria — uno con terrazzo da 20 mq.',
    mq: 110,
    locali: '2 Bilocali',
    piano: 'Piano rialzato',
    anno: '2027',
    consegna: 'Febbraio 2027',
    unita: 2,
    finiture: ['Parquet in rovere massello', 'Cucine italiane su misura', 'Sanitari sospesi di design', 'Infissi in legno con doppio vetro', 'Impianti completamente rifatti'],
    images: [
      '/render/piranesi/piranesi-app1-1-zona-giorno.jpg',
    ],
    hero: '/render/piranesi/piranesi-app1-1-zona-giorno.jpg',
  },
  {
    slug: 'via-reina',
    planimetria: '/planimetria-via-reina.pdf',
    title: 'Via Reina',
    zona: 'Susa',
    indirizzo: 'Via Reina, Milano',
    status: 'completato',
    statusLabel: 'Completato',
    description: 'Ristrutturazione integrale di un trilocale di 75 mq al piano rialzato nella zona Susa. Intervento completato con finiture di pregio e arredi italiani.',
    shortDescription: 'Trilocale di 75 mq al piano rialzato in zona Susa.',
    mq: 75,
    locali: 'Trilocale',
    piano: 'Piano rialzato',
    anno: '2026',
    consegna: 'Dicembre 2026',
    unita: 1,
    finiture: ['Parquet in rovere naturale', 'Cucina italiana su misura', 'Sanitari sospesi di design', 'Infissi in legno', 'Arredi italiani completi'],
    images: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80',
    ],
    hero: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=80',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

export function getProjectsByStatus(status: ProjectStatus): Project[] {
  return projects.filter(p => p.status === status)
}
