import { motion } from 'framer-motion'

const prizes = [
  {
    place: '1st',
    amount: '$500',
    desc: 'Top accuracy on the held-out benchmark suite',
    color: 'text-gold',
    border: 'border-gold/30',
  },
  {
    place: '2nd',
    amount: '$250',
    desc: 'Runner-up with strongest generalization',
    color: 'text-silver',
    border: 'border-silver/30',
  },
  {
    place: '3rd',
    amount: '$100',
    desc: 'Most creative architecture or training approach',
    color: 'text-bronze',
    border: 'border-bronze/30',
  },
]

export default function PrizesSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          Prizes
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {prizes.map((p, i) => (
            <motion.div
              key={p.place}
              className={`rounded-2xl p-8 text-center glass border ${p.border} hover:scale-[1.02] transition-transform duration-300`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={`text-xl font-bold ${p.color} mb-2`}>{p.place}</div>
              <div className={`text-4xl font-extrabold ${p.color} mb-3`}>{p.amount}</div>
              <p className="text-sm text-text-dim">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
