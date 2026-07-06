import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LEADERBOARD_DATA } from '../data/leaderboard'

export default function LeaderboardPreview() {
  return (
    <section className="py-24 px-6 bg-surface-700/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          Leaderboard
        </motion.h2>

        <motion.div
          className="glass rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-500 text-text-dim text-xs uppercase tracking-wider">
                <th className="text-left p-4 font-medium">Rank</th>
                <th className="text-left p-4 font-medium">Team</th>
                <th className="text-right p-4 font-medium">Accuracy</th>
                <th className="text-right p-4 font-medium">Head Params</th>
                <th className="text-right p-4 font-medium">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD_DATA.map((entry) => {
                const rankClass =
                  entry.rank === 1
                    ? 'text-gold'
                    : entry.rank === 2
                      ? 'text-silver'
                      : entry.rank === 3
                        ? 'text-bronze'
                        : 'text-text-dim'
                return (
                  <tr
                    key={entry.rank}
                    className="border-b border-surface-500/50 last:border-0 hover:bg-surface-600/30 transition-colors"
                  >
                    <td className={`p-4 font-bold ${rankClass}`}>{entry.rank}</td>
                    <td className="p-4 font-medium">{entry.team}</td>
                    <td className="p-4 text-right font-mono">
                      {(entry.accuracy * 100).toFixed(1)}%
                    </td>
                    <td className="p-4 text-right font-mono text-text-dim">
                      {entry.params.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-text-dim">{entry.submitted}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </motion.div>

        <div className="text-center mt-8">
          <Link
            to="/leaderboard"
            className="inline-block px-8 py-3 rounded-xl glass text-text font-semibold text-sm hover:bg-surface-600 transition-all duration-200"
          >
            Full Leaderboard
          </Link>
        </div>
      </div>
    </section>
  )
}
