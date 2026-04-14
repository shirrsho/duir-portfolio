import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiMail, HiPhone, HiLocationMarker, HiClock,
  HiArrowRight, HiCheckCircle, HiAcademicCap,
  HiGlobe, HiDocumentText,
} from 'react-icons/hi'
import { FaFacebook, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import PageHero from '../components/ui/PageHero'

/* ─── Contact info cards ─────────────────────────────────────────── */
const CONTACT_INFO = [
  {
    icon: HiLocationMarker,
    label: 'Our Address',
    value: 'Department of International Relations',
    sub: 'Social Science Faculty Building, University of Dhaka, Dhaka-1000, Bangladesh',
    color: 'text-gold-400',
    bg: 'bg-gold-500/10',
  },
  {
    icon: HiPhone,
    label: 'Phone',
    value: '+880 2-9661920 Ext. 7422',
    sub: 'Mon – Fri · 9:00 AM – 5:00 PM (BST)',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: HiMail,
    label: 'Email',
    value: 'ir@du.ac.bd',
    sub: 'We respond within 2 business days',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: HiClock,
    label: 'Office Hours',
    value: 'Sunday – Thursday',
    sub: '9:00 AM – 5:00 PM (Bangladesh Standard Time)',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
]

/* ─── Admissions timeline ────────────────────────────────────────── */
const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Check Eligibility',
    desc: 'Review program-specific requirements for BSS, MSS, MPhil, or PhD.',
    icon: HiDocumentText,
  },
  {
    step: '02',
    title: 'Prepare Documents',
    desc: 'Gather academic transcripts, NID/passport, and two referee letters.',
    icon: HiAcademicCap,
  },
  {
    step: '03',
    title: 'Submit Application',
    desc: 'Apply online via the University of Dhaka Central Admissions Portal.',
    icon: HiGlobe,
  },
  {
    step: '04',
    title: 'Admission Test',
    desc: 'Sit the written test and viva voce examination at the department.',
    icon: HiCheckCircle,
  },
  {
    step: '05',
    title: 'Enrol',
    desc: "Receive your offer letter and complete registration at the Registrar's Office.",
    icon: HiArrowRight,
  },
]

/* ─── FAQ ────────────────────────────────────────────────────────── */
const FAQS = [
  {
    q: 'When do admissions open?',
    a: 'Undergraduate admissions open in October following the HSC results. Postgraduate applications open in January each year. Check the university notices for exact dates.',
  },
  {
    q: 'Is there a quota for international students?',
    a: 'Yes. A limited number of seats are reserved for SAARC and other international students. Applicants must meet language proficiency requirements (IELTS 6.5 or equivalent).',
  },
  {
    q: 'Can I apply for a scholarship?',
    a: 'Merit-based scholarships are available through the University of Dhaka scholarship office. Several research scholarships are also offered through our department research centres.',
  },
  {
    q: 'What is the medium of instruction?',
    a: 'All BSS and MSS courses are taught in Bangla and English. MPhil and PhD programmes are exclusively in English.',
  },
  {
    q: 'How do I apply for a research collaboration or visiting scholar position?',
    a: 'Contact the department directly via email with your CV, research proposal, and institutional affiliation. Our research committee meets quarterly to review applications.',
  },
]

/* ─── Social links ───────────────────────────────────────────────── */
const SOCIALS = [
  { Icon: FaFacebook,   label: 'Facebook',  href: '#' },
  { Icon: FaTwitter,    label: 'Twitter',   href: '#' },
  { Icon: FaLinkedinIn, label: 'LinkedIn',  href: '#' },
  { Icon: FaYoutube,    label: 'YouTube',   href: '#' },
]

/* ─── Accordion FAQ item ─────────────────────────────────────────── */
function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="border border-navy-200 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-navy-50 transition-colors"
      >
        <span className="font-semibold text-navy-900 text-sm">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-gold-500 text-xl font-light shrink-0"
        >
          +
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-5 text-navy-500 text-sm leading-relaxed">{a}</p>
      </motion.div>
    </motion.div>
  )
}

/* ─── Main page ─────────────────────────────────────────────────── */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', type: 'General Inquiry' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <PageHero
        label="Contact & Admissions"
        title="Let's Start a Conversation"
        subtitle="Whether you're a prospective student, researcher, journalist, or institutional partner — we're here to help."
        image="https://images.unsplash.com/photo-1423592707957-3b212afa6733?w=1800&auto=format&fit=crop&q=80"
      />

      {/* ── Contact Info + Form ──────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="section-padding">
          <div className="grid lg:grid-cols-5 gap-14">

            {/* Left: info + map */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                  Find Us
                </p>
                <h2 className="font-serif text-3xl font-bold text-navy-900 mb-8">
                  Contact Information
                </h2>

                <div className="space-y-4">
                  {CONTACT_INFO.map(({ icon: Icon, label, value, sub, color, bg }) => (
                    <div key={label} className="flex gap-4 p-4 rounded-xl border border-navy-100 hover:border-navy-200 hover:shadow-sm transition-all">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${bg}`}>
                        <Icon size={18} className={color} />
                      </div>
                      <div>
                        <p className="text-navy-400 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                        <p className="font-semibold text-navy-900 text-sm">{value}</p>
                        <p className="text-navy-500 text-xs leading-relaxed mt-0.5">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="mt-7">
                  <p className="text-navy-400 text-xs uppercase tracking-wider mb-3">Follow Us</p>
                  <div className="flex gap-3">
                    {SOCIALS.map(({ Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="w-9 h-9 rounded-full border border-navy-200 hover:border-gold-500/60 hover:bg-gold-500/10 flex items-center justify-center text-navy-500 hover:text-gold-500 transition-all"
                      >
                        <Icon size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="rounded-2xl overflow-hidden border border-navy-100 h-52"
              >
                <iframe
                  title="University of Dhaka"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.5823673!2d90.3952!3d23.7340!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8fef0d4b8f1%3A0x9d4b79c3f0a99e31!2sUniversity%20of%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(20%) contrast(1.05)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </div>

            {/* Right: Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                Write to Us
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-8">
                Send a Message
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 px-8 bg-navy-50 rounded-2xl border border-navy-100"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                    <HiCheckCircle size={30} className="text-emerald-500" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">Message Sent!</h3>
                  <p className="text-navy-500 text-sm max-w-sm leading-relaxed mb-6">
                    Thank you for reaching out. Our team will get back to you within 2 business days.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '', type: 'General Inquiry' }) }}
                    className="text-gold-600 hover:text-gold-500 text-sm font-semibold"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Inquiry type */}
                  <div>
                    <label className="block text-navy-600 text-xs font-semibold uppercase tracking-wider mb-2">
                      Inquiry Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['General Inquiry', 'Admissions', 'Research Collaboration', 'Media', 'Alumni'].map(t => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm(prev => ({ ...prev, type: t }))}
                          className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                            form.type === t
                              ? 'bg-navy-900 text-white border-navy-900'
                              : 'text-navy-600 border-navy-200 hover:border-navy-400'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-navy-600 text-xs font-semibold uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-navy-900 text-sm placeholder-navy-300 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-navy-600 text-xs font-semibold uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-navy-900 text-sm placeholder-navy-300 transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-navy-600 text-xs font-semibold uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Brief subject of your message"
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-navy-900 text-sm placeholder-navy-300 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-navy-600 text-xs font-semibold uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-navy-900 text-sm placeholder-navy-300 transition-all resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-xl shadow-navy-900/20 transition-colors"
                  >
                    Send Message <HiArrowRight size={16} />
                  </motion.button>

                  <p className="text-navy-400 text-xs text-center">
                    We respect your privacy and will never share your information.
                  </p>
                </form>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Admissions Process ───────────────────────────────────── */}
      <section className="py-28 bg-navy-950">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              How to Apply
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-4">
              Admissions Process
            </h2>
            <p className="text-navy-400 text-base max-w-xl mx-auto">
              Five straightforward steps to becoming a member of our academic community.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

            <div className="grid md:grid-cols-5 gap-6">
              {ADMISSION_STEPS.map(({ step, title, desc, icon: Icon }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-navy-800 border-2 border-gold-500/40 flex flex-col items-center justify-center mb-5 group hover:border-gold-500 hover:bg-navy-700 transition-all duration-300">
                    <Icon size={20} className="text-gold-400 mb-0.5" />
                    <span className="text-gold-500/60 text-[10px] font-bold">{step}</span>
                  </div>

                  <h3 className="font-serif font-bold text-white text-sm mb-2">{title}</h3>
                  <p className="text-navy-400 text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-10 py-4 rounded-full text-sm shadow-2xl shadow-gold-500/25 transition-colors"
            >
              View All Programs <HiArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ─────────────────────────────────────────── */}
      <section className="py-28 bg-navy-50">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                Common Questions
              </p>
              <h2 className="font-serif text-4xl font-bold text-navy-900">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <FaqItem key={faq.q} {...faq} index={i} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mt-10"
            >
              <p className="text-navy-500 text-sm">
                Still have questions?{' '}
                <a href="mailto:ir@du.ac.bd" className="text-gold-600 hover:text-gold-500 font-semibold transition-colors">
                  Email us directly
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

    </motion.div>
  )
}
