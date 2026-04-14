import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMail, HiBookOpen, HiAcademicCap, HiUserGroup, HiFilter } from 'react-icons/hi'
import PageHero  from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

/* ─────────────────────────────────────────────
   Faculty Data
───────────────────────────────────────────── */
const CHAIR = {
  name:      'Prof. Dr. Mohammed Iqbal Hussain',
  title:     'Professor & Chairman',
  rank:      'Professor',
  research:  'International Security, South Asian Strategic Studies, Counter-Terrorism & Diplomacy',
  bio:       'Prof. Dr. Hussain leads the Department with over three decades of distinguished scholarship. A former visiting fellow at the London School of Economics and a consultant to the Ministry of Foreign Affairs of Bangladesh, he has authored 12 books and more than 80 peer-reviewed articles. He represents Bangladesh on the UN Advisory Panel on Counter-Terrorism.',
  email:     'mih@du.ac.bd',
  photo:     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  pubs:      84,
  years:     32,
}

const FACULTY = [
  {
    id: 1,
    name:     'Prof. Dr. Rahela Khanam',
    title:    'Professor',
    rank:     'Professor',
    research: 'Gender & International Relations, UN Women Policy, Feminist IR Theory',
    email:    'r.khanam@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
    pubs: 62,
  },
  {
    id: 2,
    name:     'Prof. Dr. Aminur Rahman',
    title:    'Professor',
    rank:     'Professor',
    research: 'Bangladesh–India Relations, South Asian Regionalism, River Diplomacy',
    email:    'a.rahman@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=80',
    pubs: 55,
  },
  {
    id: 3,
    name:     'Assoc. Prof. Dr. Tarek Masud',
    title:    'Associate Professor',
    rank:     'Associate Professor',
    research: 'Global Political Economy, WTO & Trade Policy, Development Finance',
    email:    't.masud@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=500&auto=format&fit=crop&q=80',
    pubs: 38,
  },
  {
    id: 4,
    name:     'Assoc. Prof. Dr. Nasrin Begum',
    title:    'Associate Professor',
    rank:     'Associate Professor',
    research: 'International Human Rights Law, Humanitarian Intervention, Refugee Studies',
    email:    'n.begum@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&auto=format&fit=crop&q=80',
    pubs: 31,
  },
  {
    id: 5,
    name:     'Assoc. Prof. Dr. Rezaul Karim',
    title:    'Associate Professor',
    rank:     'Associate Professor',
    research: 'Conflict Resolution, Post-Conflict Peacebuilding, UN Peacekeeping Operations',
    email:    'r.karim@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=500&auto=format&fit=crop&q=80',
    pubs: 27,
  },
  {
    id: 6,
    name:     'Assoc. Prof. Dr. Farida Islam',
    title:    'Associate Professor',
    rank:     'Associate Professor',
    research: 'Chinese Foreign Policy, Belt & Road Initiative, Bangladesh–China Strategic Relations',
    email:    'f.islam@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
    pubs: 24,
  },
  {
    id: 7,
    name:     'Asst. Prof. Dr. Mahfuz Alam',
    title:    'Assistant Professor',
    rank:     'Assistant Professor',
    research: 'Climate Change & Security, Environmental Diplomacy, Sustainable Development Goals',
    email:    'm.alam@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
    pubs: 18,
  },
  {
    id: 8,
    name:     'Asst. Prof. Dr. Sabrina Chowdhury',
    title:    'Assistant Professor',
    rank:     'Assistant Professor',
    research: 'Feminist IR, Rohingya Crisis & Statelessness, Critical Security Studies',
    email:    's.chowdhury@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=500&auto=format&fit=crop&q=80',
    pubs: 14,
  },
  {
    id: 9,
    name:     'Asst. Prof. Md. Tanvir Ahmed',
    title:    'Assistant Professor',
    rank:     'Assistant Professor',
    research: 'European Integration, NATO & Transatlantic Security, EU–Bangladesh Trade Relations',
    email:    't.ahmed@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80',
    pubs: 11,
  },
  {
    id: 10,
    name:     'Asst. Prof. Dr. Sadia Afrin',
    title:    'Assistant Professor',
    rank:     'Assistant Professor',
    research: 'Nuclear Non-Proliferation, Arms Control, South Asian Strategic Stability',
    email:    's.afrin@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=80',
    pubs: 9,
  },
  {
    id: 11,
    name:     'Lecturer Dr. Nusrat Jahan',
    title:    'Lecturer',
    rank:     'Lecturer',
    research: 'ASEAN Regional Dynamics, Southeast Asian Politics, Indo-Pacific Strategy',
    email:    'n.jahan@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=500&auto=format&fit=crop&q=80',
    pubs: 6,
  },
  {
    id: 12,
    name:     'Lecturer Md. Kamrul Hasan',
    title:    'Lecturer',
    rank:     'Lecturer',
    research: 'Middle East Politics, OIC Diplomacy, Islam & International Relations',
    email:    'k.hasan@du.ac.bd',
    photo:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    pubs: 5,
  },
]

const RANKS = ['All', 'Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer']

const RANK_COLOR = {
  'Professor':            'bg-gold-500/15 text-gold-700 border-gold-400/30',
  'Associate Professor':  'bg-navy-100 text-navy-700 border-navy-200',
  'Assistant Professor':  'bg-blue-50 text-blue-700 border-blue-200',
  'Lecturer':             'bg-emerald-50 text-emerald-700 border-emerald-200',
}

/* ─────────────────────────────────────────────
   Faculty Card (hover-reveal overlay)
───────────────────────────────────────────── */
function FacultyCard({ member, index }) {
  const { name, title, rank, research, email, photo, pubs } = member
  return (
    <motion.div
      className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:shadow-navy-900/20 transition-shadow duration-400"
      variants={{
        hidden: { opacity: 0, y: 28 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.06 } },
      }}
    >
      {/* Photo */}
      <img
        src={photo}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
        loading="lazy"
      />

      {/* Always-visible bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent px-5 py-5 translate-y-0 group-hover:translate-y-full transition-transform duration-350">
        <h3 className="text-white font-serif font-semibold text-base leading-snug">{name}</h3>
        <p className="text-gold-400 text-xs mt-0.5">{title}</p>
      </div>

      {/* Hover overlay — slides up */}
      <div className="absolute inset-0 bg-navy-950/93 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out">
        {/* Rank badge */}
        <span className={`self-start text-[10px] font-bold tracking-widest uppercase border px-2.5 py-1 rounded-full mb-4 ${RANK_COLOR[rank]}`}>
          {rank}
        </span>

        {/* Name */}
        <h3 className="text-white font-serif font-bold text-lg leading-snug mb-1">{name}</h3>
        <p className="text-gold-400 text-xs mb-4">{title}</p>

        {/* Research */}
        <div className="flex items-start gap-2 mb-5">
          <HiBookOpen className="text-gold-500 shrink-0 mt-0.5" size={14} />
          <p className="text-white/60 text-xs leading-relaxed">{research}</p>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 mb-5 text-xs text-white/40">
          <span className="flex items-center gap-1">
            <HiAcademicCap size={12} className="text-gold-600" />
            {pubs} Publications
          </span>
        </div>

        {/* Email CTA */}
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-xs font-semibold border-b border-gold-500/30 hover:border-gold-400 pb-1 w-fit transition-all"
          onClick={e => e.stopPropagation()}
        >
          <HiMail size={13} /> {email}
        </a>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function Faculty() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? FACULTY
    : FACULTY.filter(f => f.rank === filter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* ── Hero ── */}
      <PageHero
        label="University of Dhaka · IR Department"
        title="Esteemed Faculty"
        subtitle="World-class scholars, seasoned diplomats, and passionate educators — shaping the next generation of global leaders."
        image="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&auto=format&fit=crop&q=80"
      />

      {/* ── Stats Strip ── */}
      <section className="bg-navy-900 py-6">
        <div className="section-padding">
          <motion.div
            className="flex flex-wrap items-center justify-center gap-10 md:gap-16"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {[
              { value: '13', label: 'Faculty Members' },
              { value: '3',  label: 'Full Professors' },
              { value: '4',  label: 'Associate Professors' },
              { value: '380+', label: 'Combined Publications' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-gold-400 font-serif text-2xl font-bold">{value}</p>
                <p className="text-white/40 text-xs tracking-wider uppercase mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Chairman Spotlight ── */}
      <section className="bg-[#f0f3f9] pt-20 pb-10">
        <div className="section-padding">
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="h-px w-10 bg-gold-500" />
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold">
              Department Chairman
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-5 gap-10 items-center bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-navy-900/8 border border-navy-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Photo */}
            <div className="md:col-span-2 relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden max-w-xs mx-auto md:max-w-none">
                <img
                  src={CHAIR.photo}
                  alt={CHAIR.name}
                  className="w-full h-full object-cover object-top"
                />
                {/* Gold corner */}
                <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-gold-400 rounded-tl-xl pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-gold-400 rounded-br-xl pointer-events-none" />
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-3">
              <span className="inline-block text-[10px] font-bold tracking-widest uppercase border px-3 py-1 rounded-full mb-4 bg-gold-500/10 text-gold-700 border-gold-400/30">
                Full Professor · Chairman
              </span>
              <h2 className="font-serif text-2xl lg:text-3xl font-bold text-navy-900 mb-1">
                {CHAIR.name}
              </h2>
              <p className="text-gold-600 text-sm font-medium mb-4">{CHAIR.title}</p>
              <div className="w-8 h-0.5 bg-gold-500 mb-5 rounded-full" />

              <p className="text-navy-600 text-sm leading-relaxed mb-6">{CHAIR.bio}</p>

              {/* Research area */}
              <div className="flex items-start gap-2 mb-6">
                <HiBookOpen className="text-gold-500 shrink-0 mt-0.5" size={15} />
                <p className="text-navy-500 text-sm">{CHAIR.research}</p>
              </div>

              {/* Quick stats */}
              <div className="flex flex-wrap gap-6 mb-6 text-sm">
                <div>
                  <p className="text-gold-500 font-serif font-bold text-2xl">{CHAIR.pubs}</p>
                  <p className="text-navy-500 text-xs">Publications</p>
                </div>
                <div>
                  <p className="text-gold-500 font-serif font-bold text-2xl">{CHAIR.years}+</p>
                  <p className="text-navy-500 text-xs">Years of Experience</p>
                </div>
              </div>

              <a
                href={`mailto:${CHAIR.email}`}
                className="inline-flex items-center gap-2 text-navy-700 hover:text-gold-600 text-sm font-semibold border-b-2 border-gold-500 pb-1 transition-colors"
              >
                <HiMail size={14} /> {CHAIR.email}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Faculty Grid ── */}
      <section className="bg-[#f0f3f9] py-16">
        <div className="section-padding">

          {/* Header + Filter */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
                Academic Staff
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-navy-900">
                Our Faculty
              </h2>
            </motion.div>

            {/* Filter tabs */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {RANKS.map(rank => (
                <button
                  key={rank}
                  onClick={() => setFilter(rank)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                    filter === rank
                      ? 'bg-navy-900 text-white border-navy-900 shadow-md'
                      : 'bg-white text-navy-600 border-navy-200 hover:border-navy-400 hover:text-navy-800'
                  }`}
                >
                  {rank === 'All' && <HiUserGroup size={12} />}
                  {rank === 'All' ? `All (${FACULTY.length})` : rank}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              variants={{ show: { transition: { staggerChildren: 0 } } }}
            >
              {filtered.map((member, i) => (
                <FacultyCard key={member.id} member={member} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-navy-400">
              No faculty found for this filter.
            </div>
          )}
        </div>
      </section>

      {/* ── Join the Team CTA ── */}
      <section className="py-20 bg-white">
        <div className="section-padding">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Join Our Team
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
              Faculty Positions
            </h2>
            <p className="text-navy-500 leading-relaxed mb-8">
              The Department of International Relations, University of Dhaka, welcomes applications
              from outstanding scholars with expertise in all areas of international affairs, diplomacy,
              and global governance.
            </p>
            <a
              href="mailto:ir@du.ac.bd"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors shadow-lg"
            >
              <HiMail size={15} /> Enquire About Vacancies
            </a>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  )
}
