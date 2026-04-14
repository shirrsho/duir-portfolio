import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiCalendar, HiLocationMarker, HiArrowRight, HiTag,
  HiFilter, HiExternalLink,
} from 'react-icons/hi'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

/* ─── News articles ──────────────────────────────────────────────── */
const NEWS = [
  {
    category: 'Conference',
    catStyle: 'bg-blue-950 text-blue-300 border-blue-700/50',
    date: { day: '15', month: 'Mar', year: '2026' },
    title: 'International Symposium on South Asian Security Dynamics',
    excerpt: 'Faculty and students engage with policymakers from 12 nations at our flagship annual conference on regional security architecture.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    category: 'Publication',
    catStyle: 'bg-emerald-950 text-emerald-300 border-emerald-700/50',
    date: { day: '28', month: 'Feb', year: '2026' },
    title: "New Research: Rohingya Crisis & ASEAN Diplomacy",
    excerpt: "Prof. Dr. Rahman's groundbreaking study published in the Journal of Asian Security and International Relations.",
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    category: 'Achievement',
    catStyle: 'bg-amber-950/70 text-gold-400 border-gold-700/40',
    date: { day: '10', month: 'Feb', year: '2026' },
    title: 'DU-IR Student Wins UN Model Assembly Gold Award',
    excerpt: 'For the third consecutive year, our students clinch top honours at the National Model United Nations Conference.',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=700&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    category: 'Faculty',
    catStyle: 'bg-violet-950 text-violet-300 border-violet-700/50',
    date: { day: '20', month: 'Jan', year: '2026' },
    title: 'Prof. Dr. Hussain Delivers Keynote at Chatham House',
    excerpt: 'Department chairman presents findings on Indo-Pacific geopolitics to senior policymakers in London.',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=700&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    category: 'Student',
    catStyle: 'bg-sky-950 text-sky-300 border-sky-700/50',
    date: { day: '08', month: 'Jan', year: '2026' },
    title: 'Six IR Students Selected for UN Summer Programme Geneva',
    excerpt: 'Competitive selection puts DU-IR students at the heart of multilateral diplomacy this July.',
    image: 'https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?w=700&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    category: 'Research',
    catStyle: 'bg-teal-950 text-teal-300 border-teal-700/50',
    date: { day: '15', month: 'Dec', year: '2025' },
    title: 'New Research Grant: Climate Diplomacy in the Bay of Bengal',
    excerpt: "Assoc. Prof. Dr. Begum's team receives ADB funding for a landmark two-year transboundary water governance study.",
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=700&auto=format&fit=crop&q=80',
    featured: false,
  },
]

const ALL_CATS = ['All', ...Array.from(new Set(NEWS.map(n => n.category)))]

/* ─── Upcoming Events ────────────────────────────────────────────── */
const EVENTS = [
  {
    day: '22', month: 'Apr',
    title: 'Annual IR Alumni Dinner & Networking Night',
    location: 'Nabab Hall, University of Dhaka',
    type: 'Social',
    typeColor: 'text-gold-400 bg-gold-500/10 border-gold-500/30',
    desc: 'A celebration of the department community bringing together alumni, faculty, and students.',
  },
  {
    day: '05', month: 'May',
    title: 'Seminar: Geopolitics of the Indo-Pacific',
    location: 'Social Science Faculty Auditorium',
    type: 'Seminar',
    typeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    desc: 'Distinguished speaker series featuring Prof. Rajesh Basrur from S. Rajaratnam School, Singapore.',
  },
  {
    day: '18', month: 'May',
    title: 'MPhil/PhD Research Colloquium',
    location: 'Department Seminar Room, SSBS',
    type: 'Academic',
    typeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    desc: 'Postgraduate students present work-in-progress chapters for faculty and peer feedback.',
  },
  {
    day: '12', month: 'Jun',
    title: 'Workshop: Introduction to Qualitative Research Methods',
    location: 'IT Lab, Arts Building',
    type: 'Workshop',
    typeColor: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
    desc: 'Hands-on workshop on interview design, content analysis, and case study methodology.',
  },
  {
    day: '01', month: 'Jul',
    title: 'UN Summer Programme — Geneva Delegation Departs',
    location: 'Dhaka International Airport',
    type: 'Programme',
    typeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
    desc: 'Six selected students travel to Geneva for the UNITAR-supported summer diplomatic immersion.',
  },
]

/* ─── Model UN gallery images ────────────────────────────────────── */
const MUN_GALLERY = [
  { src: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&auto=format&fit=crop&q=80', span: 'md:col-span-2 md:row-span-2', alt: 'MUN delegates in formal session' },
  { src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80', span: '', alt: 'Student delegates debating' },
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80', span: '', alt: 'Conference panel discussion' },
  { src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&auto=format&fit=crop&q=80', span: '', alt: 'Award ceremony' },
  { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format&fit=crop&q=80', span: '', alt: 'Networking reception' },
]

/* ─── MUN Stats ──────────────────────────────────────────────────── */
const MUN_STATS = [
  { value: '12+', label: 'Years Running' },
  { value: '300+', label: 'Annual Delegates' },
  { value: '40+', label: 'Committees' },
  { value: '18', label: 'National Awards' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function NewsEvents() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? NEWS
    : NEWS.filter(n => n.category === activeFilter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <PageHero
        label="News, Events & Model UN"
        title="Voices From the Department"
        subtitle="Stay informed about the latest research breakthroughs, faculty achievements, student milestones, and flagship events that shape our academic community."
        image="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1800&auto=format&fit=crop&q=80"
      />

      {/* ── News Section ─────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="section-padding">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Latest Updates
            </p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900">
                News & Stories
              </h2>
              {/* Filter pills */}
              <div className="flex flex-wrap gap-2">
                {ALL_CATS.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 ${
                      activeFilter === cat
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'text-navy-600 border-navy-200 hover:border-navy-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="grid md:grid-cols-3 gap-7"
            >
              {filtered.map(({ category, catStyle, date, title, excerpt, image, featured }) => (
                <motion.article
                  key={title}
                  variants={cardVariants}
                  className={`group rounded-2xl overflow-hidden bg-white border border-navy-100 hover:shadow-2xl hover:shadow-navy-900/8 hover:-translate-y-2 transition-all duration-400 ${featured ? 'ring-1 ring-gold-500/30' : ''}`}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                    <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${catStyle}`}>
                      {category}
                    </span>
                    {featured && (
                      <span className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full bg-gold-500 text-navy-950">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-navy-400 text-xs mb-3">
                      <HiCalendar size={13} />
                      {date.day} {date.month} {date.year}
                    </div>
                    <h3 className="text-navy-900 font-serif font-semibold text-lg leading-snug mb-3 group-hover:text-navy-700 transition-colors">
                      {title}
                    </h3>
                    <p className="text-navy-500 text-sm leading-relaxed mb-5">{excerpt}</p>
                    <button className="text-gold-600 hover:text-gold-500 text-sm font-semibold inline-flex items-center gap-1.5 group/link">
                      Read more
                      <HiArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Upcoming Events ──────────────────────────────────────── */}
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
              Mark Your Calendar
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
              Upcoming Events
            </h2>
          </motion.div>

          <div className="space-y-4">
            {EVENTS.map(({ day, month, title, location, type, typeColor, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="group flex gap-5 bg-navy-900/60 hover:bg-navy-800/70 border border-navy-800/70 hover:border-navy-700 rounded-2xl p-5 transition-all duration-300 cursor-default"
              >
                {/* Date block */}
                <div className="shrink-0 w-16 flex flex-col items-center justify-center bg-navy-800 group-hover:bg-gold-500/15 rounded-xl py-3 border border-navy-700 group-hover:border-gold-500/30 transition-all duration-300">
                  <p className="font-serif text-2xl font-bold text-gold-400 leading-none">{day}</p>
                  <p className="text-navy-400 text-xs uppercase tracking-wider mt-0.5">{month}</p>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <h3 className="font-serif font-semibold text-white text-base leading-snug group-hover:text-gold-100 transition-colors">
                      {title}
                    </h3>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${typeColor}`}>
                      {type}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-navy-400 text-xs mb-2">
                    <HiLocationMarker size={12} />
                    {location}
                  </div>
                  <p className="text-navy-400 text-sm leading-relaxed hidden md:block">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Model UN Section ─────────────────────────────────────── */}
      <section className="py-28 bg-navy-50">
        <div className="section-padding">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              DU-MUNC
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
              Model United Nations
            </h2>
            <p className="text-navy-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Bangladesh's premier collegiate MUN conference, hosted annually by the Department of International Relations at the University of Dhaka.
            </p>
          </motion.div>

          {/* MUN Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
          >
            {MUN_STATS.map(({ value, label }, i) => (
              <div
                key={label}
                className="bg-white border border-navy-100 rounded-2xl py-7 px-5 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <p className="font-serif text-3xl font-bold text-navy-900 mb-1">{value}</p>
                <p className="text-navy-400 text-xs uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* Masonry-style gallery */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[480px]"
          >
            {MUN_GALLERY.map(({ src, span, alt }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group relative rounded-2xl overflow-hidden ${span}`}
              >
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/30 transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* MUN CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 text-center"
          >
            <p className="text-navy-500 text-sm mb-5">
              Applications for DU-MUNC 2026 open in August. Delegates from all Bangladeshi universities are welcome.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-xl transition-colors"
                >
                  Register Interest <HiArrowRight size={15} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <button className="inline-flex items-center gap-2 border border-navy-200 hover:border-navy-400 text-navy-700 font-medium px-8 py-3.5 rounded-full text-sm transition-all">
                  <HiExternalLink size={15} /> View Past Editions
                </button>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>

      <CTABanner />
    </motion.div>
  )
}
