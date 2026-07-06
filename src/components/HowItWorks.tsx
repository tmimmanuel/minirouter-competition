import { motion } from 'framer-motion'

const steps = [
  { num: '01', title: 'Fork the Repo', desc: 'Clone the minirouter repo and set up your environment with GPU + Fireworks API key.' },
  { num: '02', title: 'Design Your Head', desc: 'Modify the routing head architecture, training hyperparameters, or both.' },
  { num: '03', title: 'Train & Evaluate', desc: 'Run sep-CMA-ES on your head. Measure accuracy on the 120-question held-out set.' },
  { num: '04', title: 'Submit', desc: 'Push your weights and results. We run a standardized eval and update the leaderboard.' },
]

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-surface-700/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          How It Works
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="glass rounded-2xl p-6 text-center hover:border-accent/40 transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent font-bold text-lg flex items-center justify-center mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-text-dim">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
