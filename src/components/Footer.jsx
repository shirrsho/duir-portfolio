import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from 'react-icons/fa'
import {
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineGlobe,
} from 'react-icons/hi'

const QUICK_LINKS = [
  { label: 'Home',            to: '/' },
  { label: 'Academic Programs', to: '/programs' },
  { label: 'Faculty Members', to: '/faculty' },
  { label: 'Research',        to: '/research' },
  { label: 'News & Events',   to: '/news' },
  { label: 'Contact Us',      to: '/contact' },
]

const PROGRAMS = [
  { label: 'BSS in IR',            to: '/programs' },
  { label: 'MSS in IR',            to: '/programs' },
  { label: 'MPhil Program',        to: '/programs' },
  { label: 'PhD Program',          to: '/programs' },
  { label: 'Model UN (DUMMUNA)',   to: '/news' },
]

const SOCIALS = [
  { icon: <FaFacebookF />,  href: '#', label: 'Facebook' },
  { icon: <FaTwitter />,    href: '#', label: 'Twitter' },
  { icon: <FaLinkedinIn />, href: '#', label: 'LinkedIn' },
  { icon: <FaYoutube />,    href: '#', label: 'YouTube' },
  { icon: <FaInstagram />,  href: '#', label: 'Instagram' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0 },
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/75">
      {/* Top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="section-padding py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {/* Brand Column */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <GlobeIcon />
              <div>
                <p className="text-gold-400 font-serif font-semibold text-base">
                  University of Dhaka
                </p>
                <p className="text-white/50 text-xs tracking-[0.15em] uppercase">
                  Department of International Relations
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/55 mb-6">
              Established in 1947, we are Bangladesh's premier institution for
              the study of global politics, diplomacy, and international affairs.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {SOCIALS.map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:border-gold-500 hover:text-gold-400 transition-colors duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-5 after:block after:mt-2 after:w-8 after:h-0.5 after:bg-gold-500">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm hover:text-gold-400 hover:pl-1 transition-all duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-gold-600 text-xs">›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-5 after:block after:mt-2 after:w-8 after:h-0.5 after:bg-gold-500">
              Programs
            </h3>
            <ul className="space-y-3">
              {PROGRAMS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm hover:text-gold-400 hover:pl-1 transition-all duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-gold-600 text-xs">›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-5 after:block after:mt-2 after:w-8 after:h-0.5 after:bg-gold-500">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <HiOutlineLocationMarker className="text-gold-500 mt-0.5 shrink-0" size={16} />
                <span>
                  Department of International Relations<br />
                  Social Sciences Building (3rd Floor)<br />
                  University of Dhaka<br />
                  Dhaka 1000, Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <HiOutlinePhone className="text-gold-500 shrink-0" size={16} />
                <a href="tel:+8802961900" className="hover:text-gold-400 transition-colors">
                  +880-2-9619000 (Ext. 7xxx)
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <HiOutlineMail className="text-gold-500 shrink-0" size={16} />
                <a href="mailto:ir@du.ac.bd" className="hover:text-gold-400 transition-colors">
                  ir@du.ac.bd
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <HiOutlineGlobe className="text-gold-500 shrink-0" size={16} />
                <span>www.du.ac.bd/ir</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Map embed strip */}
        <motion.div
          className="mt-12 rounded-xl overflow-hidden border border-white/10 h-40"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <iframe
            title="University of Dhaka Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902551785946!2d90.39551131536!3d23.72840908459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sUniversity%20of%20Dhaka!5e0!3m2!1sen!2sbd!4v1625000000000!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-padding py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
          <p>
            © {new Date().getFullYear()} Department of International Relations, University of Dhaka.
            All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Crafted with&nbsp;
            <span className="text-gold-500">♦</span>
            &nbsp;for global excellence
          </p>
        </div>
      </div>
    </footer>
  )
}

function GlobeIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 38 38" fill="none">
      <circle cx="19" cy="19" r="18" stroke="#D4A817" strokeWidth="1.5" />
      <ellipse cx="19" cy="19" rx="6" ry="12" stroke="#D4A817" strokeWidth="1" />
      <line x1="7" y1="19" x2="31" y2="19" stroke="#D4A817" strokeWidth="1" />
      <line x1="10" y1="12" x2="28" y2="12" stroke="#D4A817" strokeWidth="0.8" />
      <line x1="10" y1="26" x2="28" y2="26" stroke="#D4A817" strokeWidth="0.8" />
    </svg>
  )
}
