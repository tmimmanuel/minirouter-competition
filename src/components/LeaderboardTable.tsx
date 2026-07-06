import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { LEADERBOARD_DATA } from '../data/leaderboard'

export default function LeaderboardTable() {
  const [search, setSearch] = useState('')
  const [taskFilter, setTaskFilter] = useState('all')

  const filtered = useMemo(() => {
    return LEADERBOARD_DATA.filter((e) =>
      e.team.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <label className="text-sm text-text-dim">Task:</label>
          <select
            value={taskFilter}
            onChange={(e) => setTaskFilter(e.target.value)}
            className="bg-surface-700 border border-surface-500 rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-accent"
          >
            <option value="all">All Tasks (Avg)</option>
            <option value="gsm8k">GSM8K</option>
            <option value="mmlu">MMLU</option>
            <option value="math">MATH</option>
            <option value="humaneval">HumanEval</option>
            <option value="bbh">BBH</option>
          </select>
        </div>
        <input
          type="text"
          placeholder="Search team..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-surface-700 border border-surface-500 rounded-lg px-4 py-2 text-sm text-text w-full sm:w-56 focus:outline-none focus:border-accent"
        />
      </div>

      <motion.div
        className="glass rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-500 text-text-dim text-xs uppercase tracking-wider">
                <th className="text-left p-4 font-medium">Rank</th>
                <th className="text-left p-4 font-medium">Team</th>
                <th className="text-right p-4 font-medium">Accuracy</th>
                <th className="text-right p-4 font-medium">GSM8K</th>
                <th className="text-right p-4 font-medium">MMLU</th>
                <th className="text-right p-4 font-medium">MATH</th>
                <th className="text-right p-4 font-medium">HumanEval</th>
                <th className="text-right p-4 font-medium">BBH</th>
                <th className="text-right p-4 font-medium">Params</th>
                <th className="text-right p-4 font-medium">Submitted</th>
                <th className="text-center p-4 font-medium">Report</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-8 text-center text-text-dim">
                    No entries found
                  </td>
                </tr>
              ) : (
                filtered.map((entry) => {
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
                        {(entry.gsm8k * 100).toFixed(1)}%
                      </td>
                      <td className="p-4 text-right font-mono text-text-dim">
                        {(entry.mmlu * 100).toFixed(1)}%
                      </td>
                      <td className="p-4 text-right font-mono text-text-dim">
                        {(entry.math * 100).toFixed(1)}%
                      </td>
                      <td className="p-4 text-right font-mono text-text-dim">
                        {(entry.humaneval * 100).toFixed(1)}%
                      </td>
                      <td className="p-4 text-right font-mono text-text-dim">
                        {(entry.bbh * 100).toFixed(1)}%
                      </td>
                      <td className="p-4 text-right font-mono text-text-dim">
                        {entry.params.toLocaleString()}
                      </td>
                      <td className="p-4 text-right text-text-dim">
                        {entry.submitted}
                      </td>
                      <td className="p-4 text-center">
                        <a
                          href={entry.report}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline text-xs"
                        >
                          View
                        </a>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
