import { motion } from 'framer-motion'

/**
 * Reusable dark cinematic page hero for all inner pages.
 * Props: label, title, subtitle, image (URL), children (optional extra content)
 */
export default function PageHero({ label, title, subtitle, image, children }) {
  return (
    <section className="relative pt-44 pb-24 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image})` }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-navy-950/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 to-navy-950/60" />
      {/* Left vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/50 to-transparent pointer-events-none" />
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      {/* Decorative vertical bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 section-padding text-white">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Breadcrumb label */}
          {label && (
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gold-500/60" />
              <p className="text-gold-400 text-xs tracking-[0.35em] uppercase font-medium">
                {label}
              </p>
            </div>
          )}

          {/* Page title */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-5 leading-tight">
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}

          {/* Optional children (e.g., CTA buttons in hero) */}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}
