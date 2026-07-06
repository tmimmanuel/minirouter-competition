import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'

const metrics = [
  { value: '10K', label: 'Parameters' },
  { value: '3', label: 'LLM Slots' },
  { value: '5', label: 'Turns' },
  { value: '∞', label: 'Possibilities' },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_600px_400px_at_50%_0%,var(--color-accent-glow),transparent)] pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6"
          variants={itemVariants}
        >
          MiniRouter
          <br />
          <span className="gradient-text">Optimization Challenge</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-text-dim max-w-xl mx-auto mb-12"
          variants={itemVariants}
        >
          Evolve the world's smallest routing head. Beat the baseline. Win the pool.
        </motion.p>

        <motion.div
          className="flex justify-center gap-10 md:gap-16 mb-12 flex-wrap"
          variants={itemVariants}
        >
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <span className="block text-3xl md:text-4xl font-bold text-accent">
                {m.value}
              </span>
              <span className="block text-xs text-text-dim uppercase tracking-widest mt-1">
                {m.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center gap-4 flex-wrap"
          variants={itemVariants}
        >
          <Link
            to="/rules"
            className="inline-block px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm glow-accent hover:brightness-110 transition-all duration-200"
          >
            Get Started
          </Link>
          <Link
            to="/leaderboard"
            className="inline-block px-8 py-3 rounded-xl glass text-text font-semibold text-sm hover:bg-surface-600 transition-all duration-200"
          >
            View Leaderboard
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
