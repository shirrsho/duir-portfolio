import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

const PROGRAMS = [
  {
    code:     'BSS',
    title:    'Bachelor of Social Science',
    track:    'in International Relations',
    duration: '4 Years · Undergraduate',
    summary:
      'A comprehensive foundation in global politics, diplomatic theory, international law, foreign policy analysis, and regional studies.',
    accent: 'from-navy-900 to-[#112a5e]',
    num: '01',
  },
  {
    code:     'MSS',
    title:    'Master of Social Science',
    track:    'in International Relations',
    duration: '2 Years · Postgraduate',
    summary:
      'Advanced study of international security, political economy, and regional integration for aspiring diplomats and policy practitioners.',
    accent: 'from-[#112a5e] to-navy-800',
    num: '02',
  },
  {
    code:     'MPhil',
    title:    'Master of Philosophy',
    track:    'in International Relations',
    duration: '2 Years · Research',
    summary:
      'Research-intensive programme for in-depth scholarly investigation of global affairs, conflict resolution, and foreign policy dynamics.',
    accent: 'from-navy-800 to-[#1a3a6e]',
    num: '03',
  },
  {
    code:     'PhD',
    title:    'Doctor of Philosophy',
    track:    'in International Relations',
    duration: '3–5 Years · Doctoral',
    summary:
      'Contribute original knowledge to the global field. Our doctoral graduates hold positions at UN agencies, embassies, and world-class universities.',
    accent: 'from-navy-950 to-navy-900',
    num: '04',
  },
]

export default function ProgramsPreview() {
  return (
    <section className="py-28 bg-[#f0f3f9] overflow-hidden">
      <div className="section-padding">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Academic Excellence
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900">
              Degree Programs
            </h2>
            <p className="text-navy-500 mt-3 max-w-lg text-base">
              Four pathways to global leadership — from foundational scholarship to cutting-edge doctoral research.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-navy-700 font-semibold text-sm hover:text-gold-600 transition-colors shrink-0 border-b-2 border-gold-500 pb-1"
          >
            All Program Details <HiArrowRight size={15} />
          </Link>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {PROGRAMS.map(({ code, title, track, duration, summary, accent, num }) => (
            <motion.div
              key={code}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              variants={{
                hidden: { opacity: 0, y: 30 },
                show:   { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              whileHover={{ y: -10, transition: { duration: 0.3, ease: 'easeOut' } }}
            >
              {/* Base card */}
              <div className={`bg-gradient-to-br ${accent} p-8 min-h-[300px] flex flex-col`}>
                {/* Number */}
                <span className="text-white/10 font-serif text-6xl font-bold absolute top-4 right-5 select-none">
                  {num}
                </span>

                {/* Level */}
                <span className="text-gold-500/60 text-[10px] tracking-[0.25em] uppercase mb-4 block">
                  {duration}
                </span>

                {/* Code */}
                <h3 className="text-gold-400 font-serif text-5xl font-bold mb-2 group-hover:text-gold-300 transition-colors duration-300">
                  {code}
                </h3>

                {/* Title */}
                <div className="mt-auto">
                  <p className="text-white/80 text-sm font-medium">{title}</p>
                  <p className="text-white/35 text-xs mt-0.5">{track}</p>
                </div>

                {/* Bottom bar */}
                <div className="mt-5 h-px bg-gold-500/20 group-hover:bg-gold-500/50 transition-colors duration-300" />
              </div>

              {/* Hover reveal overlay */}
              <motion.div
                className="absolute inset-0 bg-navy-950/96 p-8 flex flex-col justify-between"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px flex-1 bg-gold-500/30" />
                    <span className="text-gold-500/60 text-[10px] tracking-widest uppercase">{duration}</span>
                    <div className="h-px flex-1 bg-gold-500/30" />
                  </div>
                  <h4 className="text-gold-400 font-serif text-3xl font-bold mb-4">{code}</h4>
                  <p className="text-white/75 text-sm leading-relaxed">{summary}</p>
                </div>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm font-semibold group/link mt-4"
                >
                  Learn More
                  <HiArrowRight
                    size={14}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
