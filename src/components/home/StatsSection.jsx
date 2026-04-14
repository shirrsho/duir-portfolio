import { useEffect, useRef, useState } from 'react'
import { motion, animate, useInView } from 'framer-motion'
import { HiAcademicCap, HiGlobeAlt, HiUserGroup, HiLibrary } from 'react-icons/hi'

const STATS = [
  {
    icon:    <HiLibrary size={26} />,
    value:   75,
    suffix:  '+',
    label:   'Years of Legacy',
    sub:     'Est. 1947',
  },
  {
    icon:    <HiUserGroup size={26} />,
    value:   500,
    suffix:  '+',
    label:   'Global Alumni',
    sub:     'On 6 continents',
  },
  {
    icon:    <HiGlobeAlt size={26} />,
    value:   45,
    suffix:  '+',
    label:   'Partner Universities',
    sub:     'Across the world',
  },
  {
    icon:    <HiAcademicCap size={26} />,
    value:   4,
    suffix:  '',
    label:   'Degree Programs',
    sub:     'BSS · MSS · MPhil · PhD',
  },
]

function Counter({ to, suffix = '' }) {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, margin: '-60px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(0, to, {
      duration: 2.2,
      ease: [0.17, 0.55, 0.55, 1],
      onUpdate: v => setVal(Math.floor(v)),
    })
    return ctrl.stop
  }, [inView, to])

  return (
    <span ref={ref}>
      {val.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="bg-navy-950 py-20 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-navy-800/20 via-transparent to-transparent pointer-events-none" />

      <div className="section-padding relative">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {STATS.map(({ icon, value, suffix, label, sub }) => (
            <motion.div
              key={label}
              className="bg-navy-950 flex flex-col items-center text-center px-6 py-10 lg:py-12 hover:bg-navy-900/60 transition-colors duration-300 group"
              variants={{
                hidden: { opacity: 0, y: 24 },
                show:   { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              <div className="text-gold-500/70 group-hover:text-gold-400 transition-colors mb-4">
                {icon}
              </div>
              <p className="font-serif font-bold text-white text-4xl lg:text-5xl mb-2 tabular-nums">
                <Counter to={value} suffix={suffix} />
              </p>
              <p className="text-white/75 text-sm font-medium mb-1">{label}</p>
              <p className="text-white/35 text-xs tracking-wider">{sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
