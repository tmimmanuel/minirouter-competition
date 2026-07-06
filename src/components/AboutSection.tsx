import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          What is this?
        </motion.h2>
        <motion.div
          className="space-y-6 text-text-dim leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <p>
            The <strong className="text-text">MiniRouter</strong> is a ~10K-parameter
            neural head that decides <em className="text-text">which</em> LLM to call and
            in <em className="text-text">what role</em> — Thinker, Worker, or Verifier.
            It sits on top of a frozen 0.6B encoder and routes queries across a pool of
            three open-source models. The head is trained by{' '}
            <strong className="text-text">separable CMA-ES</strong>, a derivative-free
            evolution strategy.
          </p>
          <p>
            Your job: design a better head. Better accuracy on the benchmark suite wins.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
