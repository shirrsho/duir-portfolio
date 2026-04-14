import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiArrowRight, HiArrowLeft, HiBookOpen, HiGlobe,
  HiAcademicCap, HiLightBulb, HiChartBar, HiUsers,
} from 'react-icons/hi'
import PageHero from '../components/ui/PageHero'
import CTABanner  from '../components/home/CTABanner'

/* ─── Publications data ─────────────────────────────────────────── */
const PUBLICATIONS = [
  {
    journal: 'Journal of Asian Security & International Relations',
    year: '2025',
    authors: 'Rahman, M. A. & Chowdhury, S.',
    title: 'Rohingya Crisis and the Limits of ASEAN Diplomacy: A Normative Analysis',
    impact: '4.2',
    type: 'Article',
    color: 'from-blue-900 to-navy-950',
    accent: '#d4a817',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&fit=crop&q=80',
  },
  {
    journal: 'International Studies Quarterly',
    year: '2025',
    authors: 'Hussain, M. I.',
    title: 'Power Transitions in South Asia: Rethinking the India-Bangladesh Strategic Equation',
    impact: '5.1',
    type: 'Research Paper',
    color: 'from-emerald-900 to-navy-950',
    accent: '#10b981',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
  {
    journal: 'Cambridge Review of International Affairs',
    year: '2024',
    authors: 'Islam, F. & Begum, N.',
    title: 'Climate Diplomacy in the Bay of Bengal: Multilateral Frameworks and National Interests',
    impact: '3.8',
    type: 'Article',
    color: 'from-sky-900 to-navy-950',
    accent: '#0ea5e9',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
  },
  {
    journal: 'Third World Quarterly',
    year: '2024',
    authors: 'Khan, A. H., Alam, R.',
    title: 'Post-Colonial Sovereignty and Development Finance: BRI Investments in South Asia',
    impact: '4.6',
    type: 'Article',
    color: 'from-violet-900 to-navy-950',
    accent: '#8b5cf6',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600&auto=format&fit=crop&q=80',
  },
  {
    journal: 'Pacific Affairs',
    year: '2024',
    authors: 'Karim, S. & Zaman, S.',
    title: 'Nuclear Signalling and Strategic Stability in South Asia: Revisiting Deterrence Theory',
    impact: '3.5',
    type: 'Research Paper',
    color: 'from-rose-900 to-navy-950',
    accent: '#f43f5e',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&auto=format&fit=crop&q=80',
  },
]

/* ─── Research Centres ──────────────────────────────────────────── */
const CENTRES = [
  {
    icon: HiGlobe,
    name: 'Centre for South Asian Studies',
    abbr: 'CSAS',
    founded: '1998',
    lead: 'Prof. Dr. M. I. Hussain',
    focus: 'Regional security, trade, and diplomatic architecture of SAARC and beyond.',
    projects: 8,
    publications: 142,
    color: 'border-gold-500/40 hover:border-gold-500',
    iconBg: 'bg-gold-500/10 text-gold-400',
  },
  {
    icon: HiChartBar,
    name: 'Institute for Global Governance',
    abbr: 'IGG',
    founded: '2004',
    lead: 'Prof. Dr. Salma Begum',
    focus: 'UN reform, multilateralism, and global financial architecture governance.',
    projects: 5,
    publications: 97,
    color: 'border-blue-500/40 hover:border-blue-500',
    iconBg: 'bg-blue-500/10 text-blue-400',
  },
  {
    icon: HiLightBulb,
    name: 'Peace & Conflict Research Unit',
    abbr: 'PCRU',
    founded: '2009',
    lead: 'Assoc. Prof. Dr. Farid Islam',
    focus: 'Conflict resolution, post-conflict reconstruction, and peacebuilding in the Global South.',
    projects: 6,
    publications: 83,
    color: 'border-emerald-500/40 hover:border-emerald-500',
    iconBg: 'bg-emerald-500/10 text-emerald-400',
  },
  {
    icon: HiAcademicCap,
    name: 'Climate & Environmental Diplomacy Lab',
    abbr: 'CEDL',
    founded: '2017',
    lead: 'Assoc. Prof. Dr. Nadia Begum',
    focus: 'Climate finance, COP negotiations, and Bangladesh\'s environmental diplomacy.',
    projects: 4,
    publications: 51,
    color: 'border-sky-500/40 hover:border-sky-500',
    iconBg: 'bg-sky-500/10 text-sky-400',
  },
]

/* ─── Ongoing Projects ──────────────────────────────────────────── */
const PROJECTS = [
  {
    tag: 'Funded · UGRC 2024',
    title: 'Bangladesh\'s Role in UN Peacekeeping: Strategic Interests & Normative Commitments',
    pi: 'Prof. Dr. M. I. Hussain',
    partners: ['University of Oxford', 'BRAC University'],
    status: 72,
    end: 'Dec 2025',
    image: 'https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?w=600&auto=format&fit=crop&q=80',
  },
  {
    tag: 'Funded · EU Horizon',
    title: 'Transboundary Water Governance in the Ganges-Brahmaputra-Meghna Basin',
    pi: 'Prof. Dr. A. H. Khan',
    partners: ['Humboldt University Berlin', 'IWM Bangladesh'],
    status: 45,
    end: 'Jun 2026',
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=600&auto=format&fit=crop&q=80',
  },
  {
    tag: 'Funded · ADB Grant',
    title: 'Digital Sovereignty and Data Nationalism: South Asian Regulatory Responses',
    pi: 'Assoc. Prof. Dr. F. Islam',
    partners: ['NUS Singapore', 'BIGD Dhaka'],
    status: 30,
    end: 'Mar 2026',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80',
  },
  {
    tag: 'Funded · Sasakawa',
    title: 'Youth-Led Peacebuilding Initiatives in Post-Conflict Zones of South Asia',
    pi: 'Asst. Prof. Dr. S. Karim',
    partners: ['UNDP', 'Search for Common Ground'],
    status: 85,
    end: 'Sep 2025',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80',
  },
  {
    tag: 'Internal · DU Research',
    title: 'Remittances, Diaspora Diplomacy, and Soft Power: The Bangladeshi Experience',
    pi: 'Asst. Prof. Dr. T. Ahmed',
    partners: ['Centre for NRB Studies'],
    status: 58,
    end: 'Jan 2026',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80',
  },
  {
    tag: 'Funded · World Bank',
    title: 'Geopolitics of the Indo-Pacific: Implications for Least Developed Countries',
    pi: 'Prof. Dr. R. Alam',
    partners: ['Chatham House London', 'CSIS Washington'],
    status: 20,
    end: 'Dec 2026',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
]

/* ─── Stats strip ───────────────────────────────────────────────── */
const STATS = [
  { value: '380+', label: 'Publications' },
  { value: '4',    label: 'Research Centres' },
  { value: '31',   label: 'Active Projects' },
  { value: '18',   label: 'International Partners' },
]

/* ─── Publications Carousel ─────────────────────────────────────── */
function PublicationsCarousel() {
  const [active, setActive] = useState(0)
  const total = PUBLICATIONS.length

  const prev = () => setActive(i => (i - 1 + total) % total)
  const next = () => setActive(i => (i + 1) % total)

  const pub = PUBLICATIONS[active]

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`rounded-2xl overflow-hidden bg-gradient-to-br ${pub.color} grid md:grid-cols-5`}
        >
          {/* Left: image */}
          <div className="md:col-span-2 relative h-56 md:h-auto overflow-hidden">
            <img
              src={pub.image}
              alt={pub.title}
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-950/60" />
            {/* Journal badge */}
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Journal</p>
              <p className="text-white font-serif text-sm leading-snug font-semibold">{pub.journal}</p>
            </div>
          </div>

          {/* Right: content */}
          <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full border"
                  style={{ borderColor: pub.accent + '60', color: pub.accent, backgroundColor: pub.accent + '18' }}
                >
                  {pub.type}
                </span>
                <span className="text-white/40 text-xs">{pub.year}</span>
              </div>

              <h3 className="font-serif text-xl md:text-2xl font-bold text-white leading-snug mb-4">
                {pub.title}
              </h3>
              <p className="text-white/55 text-sm">{pub.authors}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HiBookOpen size={16} style={{ color: pub.accent }} />
                <span className="text-white/50 text-xs">Impact Factor</span>
                <span className="font-bold text-white text-sm">{pub.impact}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full border border-white/20 hover:border-white/50 hover:bg-white/10 flex items-center justify-center text-white transition-all"
                >
                  <HiArrowLeft size={15} />
                </button>
                <span className="text-white/40 text-xs w-14 text-center tabular-nums">
                  {active + 1} / {total}
                </span>
                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full border border-white/20 hover:border-white/50 hover:bg-white/10 flex items-center justify-center text-white transition-all"
                >
                  <HiArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-5">
        {PUBLICATIONS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`transition-all duration-300 rounded-full ${
              i === active
                ? 'w-6 h-2 bg-gold-500'
                : 'w-2 h-2 bg-navy-300/40 hover:bg-navy-300/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/* ─── Progress bar component ────────────────────────────────────── */
function ProgressBar({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="h-1.5 bg-navy-200 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-gold-500 to-gold-400 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: inView ? `${value}%` : 0 }}
        transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
      />
    </div>
  )
}

/* ─── Main page ─────────────────────────────────────────────────── */
export default function Research() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <PageHero
        label="Research & Global Impact"
        title="Knowledge That Moves the World"
        subtitle="From Dhaka to Geneva — our faculty and students produce scholarship that shapes policy, advances diplomacy, and redefines South Asian studies on the global stage."
        image="https://images.unsplash.com/photo-1532094349884-543559244cbb?w=1800&auto=format&fit=crop&q=80"
      />

      {/* Stats Strip */}
      <section className="bg-navy-950 border-b border-navy-800/60">
        <div className="section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="py-8 px-6 text-center border-r border-navy-800/60 last:border-r-0"
              >
                <p className="font-serif text-3xl font-bold text-gold-400 mb-1">{value}</p>
                <p className="text-navy-400 text-xs tracking-widest uppercase">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Publications */}
      <section className="py-28 bg-navy-950">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Scholarly Output
            </p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
                Featured Publications
              </h2>
              <p className="text-navy-400 text-sm max-w-sm leading-relaxed">
                Peer-reviewed research from our faculty published in leading international journals.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <PublicationsCarousel />
          </motion.div>
        </div>
      </section>

      {/* Research Centres */}
      <section className="py-28 bg-white">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Our Centres
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900">
              Research Centres & Institutes
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {CENTRES.map(({ icon: Icon, name, abbr, founded, lead, focus, projects, publications, color, iconBg }, i) => (
              <motion.div
                key={abbr}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className={`group rounded-2xl border-2 bg-white p-7 hover:shadow-xl hover:shadow-navy-900/8 hover:-translate-y-1 transition-all duration-300 ${color}`}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-navy-400 text-xs uppercase tracking-widest mb-0.5">{abbr} · Est. {founded}</p>
                    <h3 className="font-serif text-lg font-bold text-navy-900 leading-snug">{name}</h3>
                  </div>
                </div>

                <p className="text-navy-500 text-sm leading-relaxed mb-5">{focus}</p>

                <div className="flex items-center justify-between text-xs pt-4 border-t border-navy-100">
                  <div>
                    <p className="text-navy-400 mb-0.5">Principal Investigator</p>
                    <p className="font-semibold text-navy-700">{lead}</p>
                  </div>
                  <div className="flex gap-5 text-right">
                    <div>
                      <p className="font-bold text-navy-900 text-base">{projects}</p>
                      <p className="text-navy-400">Active Projects</p>
                    </div>
                    <div>
                      <p className="font-bold text-navy-900 text-base">{publications}</p>
                      <p className="text-navy-400">Publications</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing Projects */}
      <section className="py-28 bg-navy-50">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Live Work
            </p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900">
                Ongoing Research Projects
              </h2>
              <p className="text-navy-500 text-sm max-w-xs leading-relaxed">
                Collaborations with universities, think-tanks, and international organisations worldwide.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map(({ tag, title, pi, partners, status, end, image }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                className="group rounded-2xl overflow-hidden bg-white border border-navy-100 hover:shadow-xl hover:shadow-navy-900/8 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                  <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30 backdrop-blur-sm">
                    {tag}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-serif font-semibold text-navy-900 text-sm leading-snug mb-3">
                    {title}
                  </h3>

                  <p className="text-navy-500 text-xs mb-1">
                    <span className="text-navy-400">PI: </span>{pi}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {partners.map(p => (
                      <span key={p} className="text-[11px] bg-navy-50 text-navy-600 border border-navy-200 px-2 py-0.5 rounded-full">
                        {p}
                      </span>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-navy-400">
                      <span>Completion</span>
                      <span className="font-semibold text-navy-700">{status}% · Due {end}</span>
                    </div>
                    <ProgressBar value={status} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborate CTA strip */}
      <section className="py-20 bg-white border-t border-navy-100">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 bg-navy-950 rounded-2xl px-10 py-10"
          >
            <div>
              <p className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
                Research Collaboration
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                Partner With Our Researchers
              </h3>
              <p className="text-navy-400 text-sm max-w-md leading-relaxed">
                We welcome joint research proposals, visiting scholar arrangements, and funded collaborative projects with universities and policy institutions worldwide.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-3.5 rounded-full text-sm shadow-xl shadow-gold-500/20 transition-colors"
                >
                  Get in Touch <HiArrowRight size={15} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/faculty"
                  className="inline-flex items-center gap-2 border border-navy-700 hover:border-white/40 text-white hover:bg-white/5 font-medium px-8 py-3.5 rounded-full text-sm transition-all"
                >
                  <HiUsers size={15} /> Meet the Faculty
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  )
}
