import { getPayload } from 'payload'
import config from '@payload-config'

async function seed() {
  const payload = await getPayload({ config })

  // ── Projects ──────────────────────────────────────────────────────────────
  const projects = [
    {
      title: '14 dwellings', place: 'Enfield', year: '2024', tag: 'structural' as const, slug: 'enfield-terrace',
      meta: 'New-build terrace · Part L compliant',
      summary: 'A 14-unit new-build terrace on a tight urban infill site, designed with a rationalised steel transfer structure and SAP 10 compliance baked in at Stage 3.',
      disciplines: [{ discipline: 'Structural' }, { discipline: 'SAP' }],
      stats: [{ label: 'Dwellings', value: '14' }, { label: 'Floors', value: '3' }, { label: 'SAP', value: 'B 86' }, { label: 'Timeline', value: '11 mo' }],
    },
    {
      title: 'Internal alteration + rear extension', place: 'Ealing', year: '2024', tag: 'structural' as const, slug: 'ealing-alteration',
      meta: 'Residential · Steel frame · MVHR',
      summary: 'Full structural package plus MEP and MVHR coordination for a Victorian semi internal alteration. Delivered from brief to sign-off in 16 weeks.',
      disciplines: [{ discipline: 'Structural' }, { discipline: 'MEP & HVAC' }],
      stats: [{ label: 'Area', value: '110 m²' }, { label: 'Beams', value: '4' }, { label: 'MVHR', value: 'Single-room' }, { label: 'Timeline', value: '16 wk' }],
    },
    {
      title: 'Office refurb', place: 'Shoreditch', year: '2023', tag: 'mep' as const, slug: 'shoreditch-office',
      meta: 'Cat A fit-out · Heat pump retrofit',
      summary: "Cat A fit-out with full heat pump retrofit, coordinated with landlord's central plant. As-built SAP lodged within one week of PC.",
      disciplines: [{ discipline: 'MEP & HVAC' }, { discipline: 'SAP' }],
      stats: [{ label: 'Area', value: '1,840 m²' }, { label: 'Units', value: '28 kW VRF' }, { label: 'EPC', value: 'A' }, { label: 'Timeline', value: '22 wk' }],
    },
    {
      title: '9-unit block', place: 'Harrow', year: '2023', tag: 'structural' as const, slug: 'harrow-block',
      meta: 'RC frame · BREEAM Very Good',
      summary: '9-unit RC-frame residential block. Coordinated structural and SAP across all units, achieving BREEAM Very Good.',
      disciplines: [{ discipline: 'Structural' }, { discipline: 'SAP' }],
      stats: [{ label: 'Units', value: '9' }, { label: 'Floors', value: '4' }, { label: 'BREEAM', value: 'Very Good' }, { label: 'Timeline', value: '14 mo' }],
    },
    {
      title: 'Victorian retrofit', place: 'Islington', year: '2023', tag: 'sap' as const, slug: 'islington-retrofit',
      meta: 'Whole-house retrofit · ASHP',
      summary: 'Deep retrofit of a 4-storey Victorian terrace. Full SAP strategy, ASHP design and MVHR sized from first principles.',
      disciplines: [{ discipline: 'SAP' }, { discipline: 'MEP & HVAC' }],
      stats: [{ label: 'Area', value: '240 m²' }, { label: 'ASHP', value: '12 kW' }, { label: 'EPC', value: 'A' }, { label: 'Timeline', value: '9 mo' }],
    },
    {
      title: 'Warehouse conversion', place: 'Milton Keynes', year: '2022', tag: 'mep' as const, slug: 'milton-keynes-warehouse',
      meta: 'Light industrial · Mezzanine',
      summary: 'Structural and MEP for a light-industrial warehouse conversion with new mezzanine, plant upgrade and LED relighting.',
      disciplines: [{ discipline: 'MEP & HVAC' }, { discipline: 'Structural' }],
      stats: [{ label: 'Area', value: '2,400 m²' }, { label: 'Mezzanine', value: '420 m²' }, { label: 'Lighting', value: 'LED' }, { label: 'Timeline', value: '18 wk' }],
    },
  ]

  console.log('Seeding projects…')
  const { docs: existingProjects } = await payload.find({ collection: 'projects', limit: 100 })
  for (const p of existingProjects) {
    await payload.delete({ collection: 'projects', id: p.id })
  }
  for (const p of projects) {
    await payload.create({ collection: 'projects', data: p })
  }
  console.log(`  ✓ ${projects.length} projects`)

  const emptyLexical = {
    root: {
      type: 'root',
      children: [
        {
          type: 'paragraph',
          version: 1,
          children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: ' ', version: 1 }],
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          textFormat: 0,
        },
      ],
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
    },
  }

  // ── Posts ──────────────────────────────────────────────────────────────────
  const posts = [
    { slug: 'part-l-2025',           cat: 'Regs' as const,       readTime: '6 min',  publishedAt: '2026-03-14T00:00:00.000Z', title: 'Part L 2025: what actually changes on site',        excerpt: "The interim uplift is modest on paper but punitive in practice. Here's the one-page version for architects and developers.", content: emptyLexical },
    { slug: 'heat-pump-sizing',       cat: 'MEP' as const,        readTime: '8 min',  publishedAt: '2026-03-02T00:00:00.000Z', title: 'Sizing an ASHP without overdoing it',                excerpt: 'Most heat pumps we audit are 30–40% oversized. This is what a first-principles sizing workflow actually looks like.', content: emptyLexical },
    { slug: 'mvhr-that-works',        cat: 'MEP' as const,        readTime: '5 min',  publishedAt: '2026-02-18T00:00:00.000Z', title: 'MVHR that works on a terrace',                       excerpt: 'Ducted vs. single-room MVHR for period terrace retrofits — when each wins, and when each quietly fails.', content: emptyLexical },
    { slug: 'timber-frame-terraces',  cat: 'Structural' as const, readTime: '7 min',  publishedAt: '2026-01-29T00:00:00.000Z', title: 'Timber frame for 3-storey terraces: the numbers',    excerpt: "Timber frame is cheaper than you think and more regulated than you'd like. A quick numbers-led overview.", content: emptyLexical },
    { slug: 'sap-rookie-errors',      cat: 'SAP' as const,        readTime: '4 min',  publishedAt: '2026-01-11T00:00:00.000Z', title: 'Five SAP inputs that quietly fail you',              excerpt: 'The defaults that cost your project a band. Fixable in an afternoon, worth it on day one.', content: emptyLexical },
    { slug: 'party-wall-101',         cat: 'Structural' as const, readTime: '10 min', publishedAt: '2026-01-04T00:00:00.000Z', title: 'Party wall for developers, in 10 minutes',           excerpt: 'What you owe neighbours, when to serve, and how we run awards in parallel with structural design.', content: emptyLexical },
  ]

  console.log('Seeding posts…')
  const { docs: existingPosts } = await payload.find({ collection: 'posts', limit: 100 })
  for (const p of existingPosts) {
    await payload.delete({ collection: 'posts', id: p.id })
  }
  for (const p of posts) {
    await payload.create({
      collection: 'posts',
      data: p,
      draft: false,
    })
  }
  console.log(`  ✓ ${posts.length} posts`)

  // ── SiteSettings ───────────────────────────────────────────────────────────
  console.log('Seeding site-settings…')
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      heroHeadline: 'Structural, MEP & SAP engineering',
      heroSubline: 'Milton Keynes and across the UK. Fixed fees, coordinated packages, fast turnaround.',
      heroCTAPrimary: 'Start a project',
      heroCTASecondary: 'See our work',
      team: [
        { name: 'Sarosh Chaudhry',  role: 'Director · Structural Engineering', bio: 'CEng MIStructE, 14 yrs. Led structural packages on 300+ residential and light-commercial schemes across the UK.' },
        { name: 'Mahmood Daud',     role: 'Director · MEP & HVAC',             bio: 'CIBSE LCC. Specialist in heat pump strategies and low-carbon servicing for both new build and retrofit.' },
        { name: 'Priya Natarajan',  role: 'Head of SAP & Compliance',          bio: 'OCDEA & OCEA. Oversees 700+ SAP lodgements a year. Has lodged with every major scheme provider.' },
        { name: 'Tom Okonkwo',      role: 'Senior Structural Engineer',        bio: 'MEng. Eurocode and historic masonry specialist. Party Wall Surveyor.' },
      ],
      accreditations: [
        { name: 'IStructE' }, { name: 'CIBSE' }, { name: 'Elmhurst SAP' }, { name: 'Stroma' },
        { name: 'RIBA CPD' }, { name: 'CHAS' }, { name: 'Constructionline' }, { name: 'Living Wage' },
      ],
      partners: [
        { category: 'Architects',  items: [{ name: 'Mensah Architects' }, { name: 'North+South' }, { name: 'Jha & Partners' }, { name: 'Eleven Studio' }, { name: 'Fold Studio' }, { name: 'Boundary' }] },
        { category: 'Contractors', items: [{ name: 'Kynoch Build' }, { name: 'RB Construction' }, { name: 'Meridian Developments' }, { name: 'Fairford' }, { name: 'Lyon & Sons' }, { name: 'Oak' }] },
        { category: 'Developers',  items: [{ name: 'Prescott Living' }, { name: 'Tala Homes' }, { name: 'Howell Estates' }, { name: 'Birch' }, { name: 'Trellis' }, { name: 'Arbor' }] },
      ],
      testimonials: [
        { quote: 'SDMC turned a three-consultant headache into a single coordinated package. Drawings came back stamped first time.', name: 'Jordan Mensah', role: 'Principal · Mensah Architects' },
        { quote: 'Their SAPs are lodged before our site meeting. Never had an EPC come back late since we switched.',                  name: 'Rachel Kynoch',  role: 'Project Manager · Kynoch Build' },
        { quote: 'Calm, clear, and pragmatic. The MEP scheme they produced paid for itself in the first winter.',                      name: 'Ade Lawal',      role: 'Developer · Prescott Living' },
      ],
      roles: [
        { slug: 'senior-structural',   title: 'Senior Structural Engineer',    discipline: 'Structural',  location: 'Milton Keynes · Hybrid', type: 'Permanent' },
        { slug: 'mep-engineer',        title: 'MEP Engineer',                  discipline: 'MEP & HVAC',  location: 'Milton Keynes · Hybrid', type: 'Permanent' },
        { slug: 'sap-assessor',        title: 'SAP Assessor (OCDEA)',          discipline: 'SAP',         location: 'Remote UK',         type: 'Permanent' },
        { slug: 'bd-manager',          title: 'Business Development Manager',  discipline: 'Commercial',  location: 'Milton Keynes',           type: 'Permanent' },
        { slug: 'office-admin',        title: 'Office Administrator',          discipline: 'Admin',       location: 'Milton Keynes',           type: 'Permanent' },
        { slug: 'graduate-structural', title: 'Graduate Structural Engineer',  discipline: 'Structural',  location: 'Milton Keynes',           type: 'Graduate'  },
      ],
      careersEmail: 'careers@sdmc.co.uk',
      officeAddress: '1 Studio Court, Queensway, Bletchley, Milton Keynes MK2 2DG',
      contactEmail: 'hello@sdmc.co.uk',
      contactPhone: '+44 20 8004 7321',
      companiesHouseNumber: '09482173',
    },
  })
  console.log('  ✓ site-settings')

  console.log('\nSeed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
