import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiChevronDown } from 'react-icons/hi'

const IMAGES = [
  'https://images.unsplash.com/photo-1562774053-701939374585?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&auto=format&fit=crop&q=80',
]

const WORDS = ['Diplomats.', 'Strategists.', 'Peacemakers.', 'Visionaries.']

export default function HeroSection() {
  const [imgIdx, setImgIdx]   = useState(0)
  const [wordIdx, setWordIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setImgIdx(i => (i + 1) % IMAGES.length)
      setWordIdx(i => (i + 1) % WORDS.length)
    }, 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Cross-fading background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={imgIdx}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES[imgIdx]})` }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* Layered gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-navy-950/45 to-navy-950/95 pointer-events-none" />
      {/* Left-side vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/40 to-transparent pointer-events-none" />

      {/* Decorative gold rule — left side */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3">
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold-500/60 to-transparent" />
        <p className="text-gold-500/60 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center whitespace-nowrap">
          Est. 1947
        </p>
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold-500/60 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 section-padding text-center text-white w-full max-w-5xl mx-auto px-6 pt-24">

        {/* Tag line */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <div className="h-px w-12 bg-gold-500/60" />
          <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-medium">
            University of Dhaka · Department of International Relations
          </p>
          <div className="h-px w-12 bg-gold-500/60" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="font-serif font-bold leading-[1.08] mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="block text-5xl md:text-7xl lg:text-8xl text-white">
            Shaping Global
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl text-gradient-gold mt-1">
            Leaders.
          </span>
        </motion.h1>

        {/* Cycling word */}
        <motion.div
          className="h-10 flex items-center justify-center mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/55 text-base md:text-lg">
            Scholars.&nbsp;
          </p>
          <div className="overflow-hidden h-7">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                className="block text-gold-300 font-medium text-base md:text-lg"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                {WORDS[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Sub-copy */}
        <motion.p
          className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          Bangladesh's foremost centre of excellence for the study of international affairs,
          diplomacy, and global governance — from the heart of South Asia to every corner of the world.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-3.5 rounded-full transition-colors duration-300 shadow-lg shadow-gold-500/30 text-sm"
            >
              Explore Programs <HiArrowRight />
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white hover:bg-white/10 font-medium px-8 py-3.5 rounded-full transition-all duration-300 backdrop-blur-sm text-sm"
            >
              Apply Now
            </Link>
          </motion.div>
        </motion.div>

        {/* Image progress dots */}
        <motion.div
          className="flex items-center justify-center gap-2 mt-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              className={`transition-all duration-500 rounded-full ${
                i === imgIdx
                  ? 'w-8 h-1 bg-gold-400'
                  : 'w-1 h-1 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35 z-10 cursor-default select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <HiChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
