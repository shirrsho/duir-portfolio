import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'

const PILLARS = [
  'Rigorous interdisciplinary scholarship',
  'Global diplomatic immersion',
  'Policy-driven applied research',
]

export default function VisionSection() {
  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Left: Image stack ── */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Background image (slightly offset) */}
            <div className="absolute -bottom-6 -right-6 w-4/5 aspect-square rounded-2xl overflow-hidden border-2 border-navy-100">
              <img
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&auto=format&fit=crop&q=80"
                alt="University campus life"
                className="w-full h-full object-cover grayscale opacity-40"
              />
            </div>

            {/* Main image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-navy-900/20">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&auto=format&fit=crop&q=80"
                alt="Students studying International Relations"
                className="w-full h-full object-cover"
              />
              {/* Gold corner accents */}
              <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-gold-400 rounded-tl-xl pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-gold-400 rounded-br-xl pointer-events-none" />
              {/* Gradient footer */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy-950/60 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-navy-900 text-white rounded-2xl px-6 py-5 shadow-2xl border border-gold-500/20 z-10"
              initial={{ opacity: 0, scale: 0.75, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.55, type: 'spring', stiffness: 200 }}
            >
              <p className="text-gold-400 font-serif text-3xl font-bold leading-none">75+</p>
              <p className="text-white/55 text-xs mt-1.5 leading-tight">
                Years of academic<br />excellence
              </p>
            </motion.div>
          </motion.div>

          {/* ── Right: Text ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Our Vision
            </p>
            <h2 className="font-serif text-4xl xl:text-5xl font-bold text-navy-900 leading-tight mb-5">
              Nurturing the Architects of Tomorrow's World
            </h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold-500 to-gold-400 mb-6 rounded-full" />

            <p className="text-navy-600 text-lg leading-relaxed mb-4">
              The Department of International Relations at the University of Dhaka is dedicated
              to producing scholars and practitioners who will navigate the complexities of a
              rapidly changing world.
            </p>
            <p className="text-navy-500 leading-relaxed mb-8">
              Through rigorous academic inquiry, transformative global partnerships, and applied
              diplomacy, we cultivate critical thinkers, compassionate leaders, and principled
              citizens of the world — from the heart of South Asia to every corner of the globe.
            </p>

            {/* Pillars list */}
            <ul className="space-y-3 mb-10">
              {PILLARS.map(p => (
                <li key={p} className="flex items-center gap-3 text-navy-700 text-sm">
                  <HiCheckCircle className="text-gold-500 shrink-0" size={18} />
                  {p}
                </li>
              ))}
            </ul>

            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-navy-800 font-semibold text-sm border-b-2 border-gold-500 pb-1 hover:text-gold-600 hover:gap-3 transition-all duration-200"
            >
              Explore Our Research & Impact
              <HiArrowRight size={16} />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
