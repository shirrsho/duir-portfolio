import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const NAV_LINKS = [
  { label: 'Home',      to: '/' },
  { label: 'Programs',  to: '/programs' },
  { label: 'Faculty',   to: '/faculty' },
  { label: 'Research',  to: '/research' },
  { label: 'News & Events', to: '/news' },
]

const logoSvg = (
  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="19" cy="19" r="18" stroke="#D4A817" strokeWidth="1.5" />
    <circle cx="19" cy="19" r="12" stroke="#D4A817" strokeWidth="1" strokeDasharray="2 2" />
    {/* Globe lines */}
    <ellipse cx="19" cy="19" rx="6" ry="12" stroke="#D4A817" strokeWidth="1" />
    <line x1="7" y1="19" x2="31" y2="19" stroke="#D4A817" strokeWidth="1" />
    <line x1="10" y1="12" x2="28" y2="12" stroke="#D4A817" strokeWidth="0.8" />
    <line x1="10" y1="26" x2="28" y2="26" stroke="#D4A817" strokeWidth="0.8" />
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobile]   = useState(false)
  const location                  = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobile(false) }, [location])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glassmorphism py-3' : 'bg-transparent py-5'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <nav className="section-padding flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 15 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {logoSvg}
            </motion.div>
            <div className="leading-tight">
              <p className="text-gold-400 font-serif font-semibold text-base tracking-wide">
                University of Dhaka
              </p>
              <p className="text-white/80 text-xs font-light tracking-[0.2em] uppercase">
                International Relations
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `gold-underline text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-gold-400' : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-300 shadow-lg shadow-gold-500/20"
              >
                Apply Now
              </Link>
            </motion.div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMobile(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
              onClick={() => setMobile(false)}
            />
            {/* Panel */}
            <motion.nav
              className="absolute top-0 right-0 h-full w-72 bg-navy-900 flex flex-col pt-24 px-8 pb-8 gap-1 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {NAV_LINKS.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `block py-3 text-base font-medium border-b border-white/10 transition-colors ${
                        isActive ? 'text-gold-400' : 'text-white/80 hover:text-white'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                className="mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <Link
                  to="/contact"
                  className="block w-full text-center bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold py-3 rounded-full transition-colors"
                >
                  Apply Now
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
