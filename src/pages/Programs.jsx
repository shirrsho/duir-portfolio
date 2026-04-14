import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiAcademicCap, HiClock, HiUserGroup, HiBookOpen,
  HiCheckCircle, HiArrowRight, HiChevronRight,
} from 'react-icons/hi'
import PageHero  from '../components/ui/PageHero'
import CTABanner from '../components/home/CTABanner'

/* ─────────────────────────────────────────────
   Program Data
───────────────────────────────────────────── */
const PROGRAMS = {
  BSS: {
    code: 'BSS', num: '01',
    fullName: 'Bachelor of Social Science',
    subtitle: 'in International Relations',
    level: 'Undergraduate Degree',
    duration: '4 Years', credits: '136 Credits', intake: '~80 Students / Year',
    accent: 'from-navy-900 to-[#112a5e]',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    overview:
      'The BSS in International Relations provides a rigorous, interdisciplinary foundation in global politics, diplomatic theory, and international law. Students gain analytical tools to understand contemporary world affairs and emerge as critical thinkers prepared for careers in civil service, diplomacy, and beyond.',
    requirements: [
      'HSC / A-Level (or equivalent) from any recognised board',
      'Minimum GPA 4.0 in HSC or equivalent',
      'Pass the DU admission test (units: Ka / Kha)',
      'Interview at the Department',
    ],
    courses: [
      'Introduction to International Relations',
      'Comparative Politics',
      'International Law & Organizations',
      'History of Diplomacy',
      'South Asian Politics & Society',
      'Foreign Policy Analysis',
      'Political Economy of Development',
      'Research Methods in Social Science',
    ],
    careers: ['Civil Service (BCS)', 'Journalism & Media', 'NGO & Development Sector', 'Graduate Study (MSS/MPhil)'],
  },
  MSS: {
    code: 'MSS', num: '02',
    fullName: 'Master of Social Science',
    subtitle: 'in International Relations',
    level: 'Postgraduate Degree',
    duration: '2 Years', credits: '60 Credits', intake: '~40 Students / Year',
    accent: 'from-[#112a5e] to-navy-800',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&auto=format&fit=crop&q=80',
    overview:
      'The MSS programme deepens analytical competency in international security, global political economy, and multilateral diplomacy. Designed for practitioners seeking advanced credentials and for students pursuing doctoral research in international affairs.',
    requirements: [
      'BSS / BA / Honours in Social Sciences or related discipline',
      'Minimum Second Class (2nd Division) in undergraduate degree',
      'Pass the departmental written admission test',
      'Oral interview by a faculty selection committee',
    ],
    courses: [
      'IR Theory: Advanced Studies',
      'International Security Studies',
      'Global Political Economy',
      'Conflict Resolution & Peacebuilding',
      'International Humanitarian Law',
      'Regional Integration & Multilateralism',
      'Quantitative & Qualitative Research Methods',
      'Thesis / Major Research Paper',
    ],
    careers: ['Bangladesh Foreign Service', 'International Organizations (UN, WB, IMF)', 'Policy Research & Think Tanks', 'Doctoral (MPhil / PhD) Study'],
  },
  MPhil: {
    code: 'MPhil', num: '03',
    fullName: 'Master of Philosophy',
    subtitle: 'in International Relations',
    level: 'Research Degree',
    duration: '2 Years', credits: 'Coursework + Thesis', intake: '~15 Students / Year',
    accent: 'from-navy-800 to-[#1a3a6e]',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&fit=crop&q=80',
    overview:
      'The MPhil is a research-intensive programme that bridges postgraduate study and doctoral candidacy. Students work closely with a faculty supervisor to produce a substantial thesis contributing to the scholarly literature on international relations.',
    requirements: [
      'MSS / MA in IR, Political Science, or related field',
      'Minimum First Class or equivalent research potential',
      'Submission of a research proposal (3–5 pages)',
      'Interview with faculty supervisory panel',
    ],
    courses: [
      'Advanced IR Theory & Epistemology',
      'Research Design in International Relations',
      'Qualitative Research Methods',
      'Quantitative Methods for IR Scholars',
      'Doctoral Seminar Series (x4)',
      'Supervised Thesis Research',
      'Conference Paper Presentation',
      'Thesis Defence',
    ],
    careers: ['PhD Programme (DU or abroad)', 'University Lectureship', 'Senior Policy Analyst', 'Research Fellow (Think Tanks)'],
  },
  PhD: {
    code: 'PhD', num: '04',
    fullName: 'Doctor of Philosophy',
    subtitle: 'in International Relations',
    level: 'Doctoral Degree',
    duration: '3–5 Years', credits: 'Full Research Dissertation', intake: '~10 Students / Year',
    accent: 'from-navy-950 to-navy-900',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    overview:
      'The PhD programme demands the highest level of original scholarly inquiry. Candidates contribute new knowledge to the field of international relations through a supervised dissertation, working alongside world-class faculty and engaging with global academic networks.',
    requirements: [
      'MPhil or MSS with First Class / Distinction',
      'A detailed research proposal demonstrating originality',
      'Proof of research / academic publications (preferred)',
      'Rigorous interview with a supervisory panel of three faculty',
    ],
    courses: [
      'Doctoral Research Orientation',
      'Advanced Dissertation Methodology',
      'Literature Review & Theoretical Framework',
      'Field Research & Data Collection',
      'Academic Writing for Publication',
      'Dissertation Progress Reviews (x3)',
      'International Conference Presentation',
      'Dissertation Final Defence',
    ],
    careers: ['Professor / Associate Professor', 'Ambassador / Senior Diplomat', 'UN Senior Policy Officer', 'Director, Think Tank / Research Institute'],
  },
}

const KEYS = Object.keys(PROGRAMS)

/* ─────────────────────────────────────────────
   Admissions Steps
───────────────────────────────────────────── */
const STEPS = [
  { num: '01', icon: <HiBookOpen size={22} />,    title: 'Check Eligibility',    body: 'Review entry requirements for your target programme and confirm your qualifications meet the minimum criteria.' },
  { num: '02', icon: <HiCheckCircle size={22} />, title: 'Prepare Documents',    body: 'Gather transcripts, certificates, national ID, passport photos, and a research proposal (MPhil/PhD only).' },
  { num: '03', icon: <HiAcademicCap size={22} />, title: 'Submit Application',   body: 'Apply online via the University of Dhaka admissions portal during the published application window.' },
  { num: '04', icon: <HiClock size={22} />,       title: 'Admission Test',       body: 'Sit the written examination at the Department. MPhil/PhD candidates present their research proposal instead.' },
  { num: '05', icon: <HiUserGroup size={22} />,   title: 'Interview & Enrolment', body: 'Shortlisted candidates attend a faculty interview. Successful applicants receive an offer and complete enrolment.' },
]

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
export default function Programs() {
  const [active, setActive] = useState('BSS')
  const prog = PROGRAMS[active]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <PageHero
        label="University of Dhaka · IR Department"
        title="Academic Programs"
        subtitle="Four world-class pathways — from foundational undergraduate study to cutting-edge doctoral research in international relations."
        image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&auto=format&fit=crop&q=80"
      />

      {/* ── Program Selector ── */}
      <section className="bg-[#f0f3f9] py-14">
        <div className="section-padding">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {KEYS.map(key => {
              const p        = PROGRAMS[key]
              const isActive = active === key
              return (
                <motion.button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`group relative rounded-2xl overflow-hidden text-left transition-all duration-300 ${
                    isActive
                      ? 'ring-2 ring-gold-500 shadow-xl shadow-navy-900/20'
                      : 'hover:shadow-lg hover:-translate-y-1'
                  }`}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                >
                  <div className={`bg-gradient-to-br ${p.accent} p-7 min-h-[160px] flex flex-col`}>
                    <span className="text-white/15 font-serif text-5xl font-bold absolute top-3 right-4 select-none">
                      {p.num}
                    </span>
                    <span className="text-gold-500/60 text-[10px] tracking-widest uppercase mb-3 block">
                      {p.level}
                    </span>
                    <h3 className={`font-serif text-4xl font-bold transition-colors ${
                      isActive ? 'text-gold-300' : 'text-gold-400 group-hover:text-gold-300'
                    }`}>
                      {p.code}
                    </h3>
                    <p className="text-white/50 text-xs mt-auto pt-3">{p.duration}</p>
                  </div>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 to-gold-400" />
                  )}
                </motion.button>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Program Detail ── */}
      <section className="bg-white py-20">
        <div className="section-padding">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="grid lg:grid-cols-5 gap-14 items-start">

                {/* Left — image + quick stats */}
                <div className="lg:col-span-2">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl shadow-navy-900/15 mb-6">
                    <img
                      src={prog.image}
                      alt={prog.fullName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 to-transparent" />
                    <div className="absolute bottom-5 left-5">
                      <span className="text-gold-400 font-serif text-4xl font-bold">{prog.code}</span>
                      <p className="text-white/65 text-sm">{prog.subtitle}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {[
                      { label: 'Level',    value: prog.level },
                      { label: 'Duration', value: prog.duration },
                      { label: 'Credits',  value: prog.credits },
                      { label: 'Intake',   value: prog.intake },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-navy-50 rounded-xl p-4 border border-navy-100">
                        <p className="text-gold-600 text-[10px] tracking-widest uppercase font-semibold mb-1">{label}</p>
                        <p className="text-navy-800 text-sm font-semibold leading-snug">{value}</p>
                      </div>
                    ))}
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-gold-500/20"
                    >
                      Apply for {prog.code} <HiArrowRight />
                    </Link>
                  </motion.div>
                </div>

                {/* Right — content */}
                <div className="lg:col-span-3">
                  <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-2">{prog.level}</p>
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-navy-900 mb-1 leading-tight">
                    {prog.fullName}
                  </h2>
                  <p className="text-navy-500 text-base mb-4">{prog.subtitle}</p>
                  <div className="w-10 h-0.5 bg-gold-500 mb-6 rounded-full" />
                  <p className="text-navy-600 leading-relaxed mb-10">{prog.overview}</p>

                  {/* Entry Requirements */}
                  <div className="mb-10">
                    <h3 className="text-navy-900 font-semibold text-sm mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center">
                        <HiCheckCircle className="text-gold-600" size={14} />
                      </span>
                      Entry Requirements
                    </h3>
                    <ul className="space-y-3">
                      {prog.requirements.map(r => (
                        <li key={r} className="flex items-start gap-3 text-sm text-navy-600">
                          <HiChevronRight className="text-gold-500 mt-0.5 shrink-0" size={14} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Curriculum */}
                  <div className="mb-10">
                    <h3 className="text-navy-900 font-semibold text-sm mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center">
                        <HiBookOpen className="text-gold-600" size={14} />
                      </span>
                      Core Curriculum
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {prog.courses.map((c, i) => (
                        <motion.div
                          key={c}
                          className="flex items-center gap-3 bg-navy-50 rounded-lg px-4 py-3 border border-navy-100/80 hover:border-gold-300 hover:bg-gold-50/30 transition-colors cursor-default"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * i }}
                        >
                          <span className="text-gold-500/50 font-serif text-xs font-bold shrink-0 tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <p className="text-navy-700 text-xs font-medium leading-snug">{c}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Career Paths */}
                  <div>
                    <h3 className="text-navy-900 font-semibold text-sm mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center">
                        <HiAcademicCap className="text-gold-600" size={14} />
                      </span>
                      Career Pathways
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {prog.careers.map(c => (
                        <span
                          key={c}
                          className="text-xs font-semibold text-navy-700 bg-navy-100 border border-navy-200 px-4 py-2 rounded-full hover:bg-gold-50 hover:border-gold-300 hover:text-navy-900 transition-colors cursor-default"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Admissions Timeline ── */}
      <section className="py-24 bg-navy-950">
        <div className="section-padding">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              How to Apply
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
              Admissions Process
            </h2>
            <p className="text-white/45 mt-4 max-w-xl mx-auto text-sm">
              Five clear steps between you and your place at Bangladesh's leading centre of international relations study.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ show: { transition: { staggerChildren: 0.11 } } }}
          >
            {/* Connector line (desktop) */}
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {STEPS.map(({ num, icon, title, body }) => (
                <motion.div
                  key={num}
                  className="group flex flex-col items-center text-center"
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show:   { opacity: 1, y: 0, transition: { duration: 0.55 } },
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-navy-900 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-5 relative z-10 shadow-lg group-hover:bg-navy-800 group-hover:border-gold-500 group-hover:text-gold-300 transition-all duration-300">
                    {icon}
                  </div>
                  <span className="text-gold-600/50 text-[10px] tracking-widest uppercase font-bold mb-1.5">
                    Step {num}
                  </span>
                  <h4 className="text-white font-semibold text-sm mb-2">{title}</h4>
                  <p className="text-white/38 text-xs leading-relaxed">{body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Notice box */}
          <motion.div
            className="mt-14 border border-gold-500/20 rounded-2xl p-7 bg-navy-900/50 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
          >
            <p className="text-white/55 text-sm leading-relaxed">
              Applications for the{' '}
              <span className="text-gold-400 font-semibold">2026–27 academic year</span> are now open.
              For exact dates and the online portal, contact us directly.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm font-semibold mt-4 border-b border-gold-500/40 pb-1 transition-all"
            >
              Contact Admissions <HiArrowRight size={13} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </motion.div>
  )
}
