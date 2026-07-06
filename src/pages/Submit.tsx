import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'

const steps = [
  {
    title: '1. Prepare the package',
    content: (
      <>
        <p className="text-text-dim">
          Bundle the required files into a single archive with a clear team name.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/8 bg-surface-900/80 p-4 text-sm font-mono text-text">
          <code>{`team-name_submission.tar.gz
├── head_params.pt
├── config.yaml
├── results.json
└── report.pdf`}</code>
        </pre>
      </>
    ),
  },
  {
    title: '2. Validate locally',
    content: (
      <>
        <p className="text-text-dim">
          Re-run the official evaluation harness with a fixed seed before you submit.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/8 bg-surface-900/80 p-4 text-sm font-mono text-text">
          <code>{`python -m minirouter.eval \\
  --head-checkpoint head_params.pt \\
  --config config.yaml \\
  --seed 42 \\
  --output results.json`}</code>
        </pre>
      </>
    ),
  },
  {
    title: '3. Deliver through the official channel',
    content: (
      <div className="space-y-4">
        <p className="text-text-dim">
          This GitHub Pages site is informational only. Final submissions should use the
          competition backend or organizer-provided upload endpoint when it is available.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            'Keep the report to two pages max',
            'Include your team name in every file',
            'Verify the archive opens cleanly',
            'Retain the raw evaluation outputs',
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm text-text">
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export default function Submit() {
  return (
    <>
      <PageHeader
        title="Submit Your Entry"
        subtitle="Package the head, config, results, and report, then deliver them through the official competition channel."
      />
      <section className="section-band pt-0">
        <div className="section-shell">
          <div className="max-w-4xl space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="panel p-7 md:p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <h2 className="text-xl font-semibold text-text">{step.title}</h2>
                <div className="mt-4 space-y-4 leading-7">{step.content}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
