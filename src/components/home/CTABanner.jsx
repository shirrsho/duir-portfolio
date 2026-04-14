import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

export default function CTABanner() {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1920&auto=format&fit=crop&q=80')",
        }}
      />
      {/* Navy overlay */}
      <div className="absolute inset-0 bg-navy-950/82" />
      {/* Radial highlight */}
      <div className="absolute inset-0 bg-gradient-radial from-navy-800/30 via-transparent to-transparent pointer-events-none" />
      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 section-padding text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Decorative top */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold-500/50" />
            <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-medium">
              Join the Next Generation
            </p>
            <div className="h-px w-16 bg-gold-500/50" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-5 max-w-3xl mx-auto leading-tight">
            Ready to{' '}
            <span className="text-gradient-gold">Shape the World?</span>
          </h2>

          {/* Sub-text */}
          <p className="text-white/55 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Applications are open for the 2026–27 academic year. Take the first
            step toward your career in diplomacy, research, and global governance.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-10 py-4 rounded-full text-sm shadow-2xl shadow-gold-500/25 transition-colors duration-300"
              >
                Apply Now <HiArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/60 text-white hover:bg-white/10 font-medium px-10 py-4 rounded-full text-sm backdrop-blur-sm transition-all duration-300"
              >
                Explore Programs
              </Link>
            </motion.div>
          </div>

          {/* Contact nudge */}
          <p className="text-white/30 text-xs mt-8">
            Questions?&nbsp;
            <Link to="/contact" className="text-white/50 hover:text-gold-400 transition-colors underline underline-offset-2">
              Contact the admissions team
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
