import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCalendar } from 'react-icons/hi'

const NEWS = [
  {
    tag:      'Conference',
    tagStyle: 'bg-blue-950 text-blue-300 border-blue-800/50',
    date:     'Mar 15, 2026',
    title:    'International Symposium on South Asian Security Dynamics',
    excerpt:
      'Faculty and students engage with policymakers from 12 nations at our flagship annual conference on regional security architecture.',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&auto=format&fit=crop&q=80',
  },
  {
    tag:      'Publication',
    tagStyle: 'bg-emerald-950 text-emerald-300 border-emerald-800/50',
    date:     'Feb 28, 2026',
    title:    'New Research: Rohingya Crisis & ASEAN Diplomacy',
    excerpt:
      "Prof. Dr. Rahman's groundbreaking study published in the Journal of Asian Security and International Relations.",
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&auto=format&fit=crop&q=80',
  },
  {
    tag:      'Achievement',
    tagStyle: 'bg-amber-950/70 text-gold-400 border-gold-700/40',
    date:     'Feb 10, 2026',
    title:    'DU-IR Student Wins UN Model Assembly Gold Award',
    excerpt:
      'For the third consecutive year, our students clinch top honours at the National Model United Nations Conference.',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=700&auto=format&fit=crop&q=80',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

export default function NewsPreview() {
  return (
    <section className="py-28 bg-white">
      <div className="section-padding">

        {/* Header row */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-gold-500 text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Latest Updates
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy-900">
              News & Events
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-navy-700 font-semibold text-sm hover:text-gold-600 transition-colors shrink-0 group"
          >
            View All
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" size={15} />
          </Link>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-7"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {NEWS.map(({ tag, tagStyle, date, title, excerpt, image }) => (
            <motion.article
              key={title}
              className="group rounded-2xl overflow-hidden bg-white border border-navy-100 hover:shadow-2xl hover:shadow-navy-900/8 hover:-translate-y-2 transition-all duration-400"
              variants={cardVariants}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                  loading="lazy"
                />
                {/* Dark gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                {/* Tag */}
                <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${tagStyle}`}>
                  {tag}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-navy-400 text-xs mb-3">
                  <HiCalendar size={13} />
                  {date}
                </div>
                <h3 className="text-navy-900 font-serif font-semibold text-lg leading-snug mb-3 group-hover:text-navy-700 transition-colors">
                  {title}
                </h3>
                <p className="text-navy-500 text-sm leading-relaxed mb-5">{excerpt}</p>
                <Link
                  to="/news"
                  className="text-gold-600 hover:text-gold-500 text-sm font-semibold inline-flex items-center gap-1.5 group/link"
                >
                  Read more
                  <HiArrowRight
                    size={13}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
