import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

/**
 * Positions calculated for equirectangular world map (2:1 ratio)
 * x = (longitude + 180) / 360 * 100
 * y = (90 - latitude) / 180 * 100
 */
const LOCATIONS = [
  { name: 'New York',      x: 29.4,  y: 27.4, type: 'alumni' },
  { name: 'Washington DC', x: 30.3,  y: 28.9, type: 'alumni' },
  { name: 'London',        x: 50.0,  y: 21.4, type: 'partner' },
  { name: 'Paris',         x: 50.6,  y: 22.8, type: 'partner' },
  { name: 'Geneva (UN)',   x: 51.7,  y: 24.3, type: 'alumni' },
  { name: 'Berlin',        x: 53.7,  y: 20.8, type: 'partner' },
  { name: 'Moscow',        x: 60.4,  y: 18.9, type: 'partner' },
  { name: 'Istanbul',      x: 57.1,  y: 29.2, type: 'alumni' },
  { name: 'Cairo',         x: 58.7,  y: 33.3, type: 'alumni' },
  { name: 'New Delhi',     x: 71.4,  y: 33.9, type: 'partner' },
  { name: 'Dhaka',         x: 75.1,  y: 36.8, type: 'home' },
  { name: 'Kuala Lumpur',  x: 78.2,  y: 48.3, type: 'alumni' },
  { name: 'Singapore',     x: 78.7,  y: 50.6, type: 'alumni' },
  { name: 'Beijing',       x: 82.3,  y: 27.8, type: 'partner' },
  { name: 'Tokyo',         x: 88.8,  y: 30.2, type: 'partner' },
  { name: 'Seoul',         x: 87.2,  y: 27.4, type: 'partner' },
  { name: 'Nairobi',       x: 60.2,  y: 50.7, type: 'alumni' },
  { name: 'Brasília',      x: 36.7,  y: 58.8, type: 'alumni' },
  { name: 'Sydney',        x: 92.0,  y: 68.8, type: 'partner' },
  { name: 'Canberra',      x: 91.8,  y: 70.0, type: 'alumni' },
]

const STATS = [
  { value: '45+',  label: 'Partner Universities' },
  { value: '6',    label: 'Continents' },
  { value: '500+', label: 'Alumni in Diplomacy' },
  { value: '20+',  label: 'Countries Represented' },
]

export default function GlobalFootprint() {
  const [tooltip, setTooltip] = useState(null)

  return (
    <section className="py-28 bg-navy-950 overflow-hidden relative">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,168,23,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,23,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="section-padding relative">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            Our Global Reach
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-4">
            A World-Wide Network
          </h2>
          <p className="text-white/45 max-w-xl mx-auto text-base">
            Our alumni and research partnerships span every continent — from the United Nations
            in Geneva to universities across five continents.
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          className="relative w-full max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full" style={{ paddingBottom: '50%' }}>

            {/* World map image */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/WorldMap-A_non-Frame.png/2560px-WorldMap-A_non-Frame.png"
              alt="World map showing global reach"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
              style={{
                opacity: 0.18,
                filter: 'sepia(100%) hue-rotate(175deg) saturate(4) brightness(0.9)',
              }}
              loading="lazy"
            />

            {/* Fallback gradient for when image loads */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-navy-900/50 to-navy-950/80 pointer-events-none" />

            {/* Location dots */}
            {LOCATIONS.map(({ name, x, y, type }, i) => (
              <motion.div
                key={name}
                className="absolute"
                style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-50%)' }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.04 * i + 0.3, type: 'spring', stiffness: 350, damping: 15 }}
              >
                {type === 'home' ? (
                  /* Dhaka — home pulse */
                  <div className="relative cursor-default">
                    <div className="w-4 h-4 rounded-full bg-gold-400 z-10 relative shadow-lg shadow-gold-400/50" />
                    <div className="absolute inset-0 rounded-full bg-gold-400/60 animate-ping" />
                    <div className="absolute -inset-2 rounded-full bg-gold-500/20 animate-ping"
                         style={{ animationDelay: '0.6s' }} />
                  </div>
                ) : (
                  /* Other cities */
                  <div
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setTooltip(name)}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    <div className={`rounded-full transition-all duration-200 ${
                      type === 'partner'
                        ? 'w-2.5 h-2.5 bg-gold-500/80 group-hover:bg-gold-300 group-hover:scale-150'
                        : 'w-2 h-2 bg-blue-400/60 group-hover:bg-blue-300 group-hover:scale-150'
                    }`} />
                    {/* Tooltip */}
                    {tooltip === name && (
                      <motion.div
                        className="absolute z-20 bottom-5 left-1/2 -translate-x-1/2 bg-navy-900/95 text-white text-[11px] px-2.5 py-1.5 rounded-lg whitespace-nowrap border border-gold-500/20 shadow-xl pointer-events-none"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        {name}
                        <span className={`ml-1.5 text-[10px] ${
                          type === 'partner' ? 'text-gold-400' : 'text-blue-400'
                        }`}>
                          {type === 'partner' ? '⭐' : '●'}
                        </span>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-5 text-xs text-white/45">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gold-400 ring-2 ring-gold-400/30" />
              <span>Dhaka (Home)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-gold-500/80" />
              <span>Partner Universities</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400/60" />
              <span>Alumni Locations</span>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="group">
              <p className="text-gold-400 font-serif text-3xl font-bold group-hover:text-gold-300 transition-colors">
                {value}
              </p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-1.5">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link
            to="/research"
            className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm font-semibold border-b border-gold-500/40 hover:border-gold-400 pb-1 transition-all"
          >
            Explore Global Footprint <HiArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
