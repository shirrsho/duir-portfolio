import { motion } from 'framer-motion'
import HeroSection     from '../components/home/HeroSection'
import StatsSection    from '../components/home/StatsSection'
import VisionSection   from '../components/home/VisionSection'
import ProgramsPreview from '../components/home/ProgramsPreview'
import GlobalFootprint from '../components/home/GlobalFootprint'
import NewsPreview     from '../components/home/NewsPreview'
import CTABanner       from '../components/home/CTABanner'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <StatsSection />
      <VisionSection />
      <ProgramsPreview />
      <GlobalFootprint />
      <NewsPreview />
      <CTABanner />
    </motion.div>
  )
}
