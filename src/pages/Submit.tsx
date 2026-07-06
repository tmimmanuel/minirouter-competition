import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import PageHeader from '../components/PageHeader'

const steps = [
  {
    title: '1. Prepare your submission',
    content: (
      <>
        <p className="text-text-dim mb-4">
          Create a tarball with the following structure:
        </p>
        <pre className="bg-surface-800 rounded-xl p-4 text-sm font-mono overflow-x-auto">
          <code>{`team-name_submission.tar.gz
├── head_params.pt         # trained head weights
├── config.yaml            # architecture + training config
├── results.json           # per-task accuracy scores
└── report.pdf             # max 2 pages`}</code>
        </pre>
      </>
    ),
  },
  {
    title: '2. Verify your results',
    content: (
      <>
        <p className="text-text-dim mb-4">
          Run the official evaluation harness locally before submitting:
        </p>
        <pre className="bg-surface-800 rounded-xl p-4 text-sm font-mono overflow-x-auto">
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
    title: '3. Upload',
    content: <UploadZone />,
  },
  {
    title: 'Or submit via CLI',
    content: (
      <>
        <p className="text-text-dim mb-4">
          Use curl to upload directly from your terminal:
        </p>
        <pre className="bg-surface-800 rounded-xl p-4 text-sm font-mono overflow-x-auto">
          <code>{`curl -F "file=@team-name_submission.tar.gz" \\
  https://minirouter.challenge/submit`}</code>
        </pre>
      </>
    ),
  },
]

function UploadZone() {
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | ''
    message: string
  }>({ type: '', message: '' })
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.tar.gz')) {
      setStatus({ type: 'error', message: 'Please upload a .tar.gz file.' })
      return
    }
    setStatus({ type: '', message: `Uploading ${file.name}...` })

    const formData = new FormData()
    formData.append('file', file)

    fetch('/submit', { method: 'POST', body: formData })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setStatus({
          type: 'success',
          message: `Upload successful! Submission ID: ${data.id}`,
        })
      })
      .catch(() => {
        setStatus({
          type: 'error',
          message:
            'Upload failed. This is a demo — in production, the server would process your file.',
        })
      })
  }

  return (
    <div>
      <div
        className="border-2 border-dashed border-surface-500 hover:border-accent rounded-2xl p-12 text-center cursor-pointer transition-colors duration-200 bg-surface-800/50 hover:bg-surface-700/50"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          e.currentTarget.classList.add('border-accent', 'bg-surface-700/50')
        }}
        onDragLeave={(e) => {
          e.currentTarget.classList.remove('border-accent', 'bg-surface-700/50')
        }}
        onDrop={(e) => {
          e.preventDefault()
          e.currentTarget.classList.remove('border-accent', 'bg-surface-700/50')
          const file = e.dataTransfer.files[0]
          if (file) handleFile(file)
        }}
      >
        <p className="text-text-dim mb-2">
          Drag & drop your <code className="text-accent">.tar.gz</code> file here
        </p>
        <p className="text-xs text-text-dim">or click to browse</p>
        <input
          ref={inputRef}
          type="file"
          accept=".tar.gz"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
          }}
        />
      </div>
      {status.message && (
        <div
          className={`mt-4 px-4 py-3 rounded-xl text-sm ${
            status.type === 'success'
              ? 'bg-green/10 text-green border border-green/30'
              : status.type === 'error'
                ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                : 'text-text-dim'
          }`}
        >
          {status.message}
        </div>
      )}
    </div>
  )
}

export default function Submit() {
  return (
    <>
      <PageHeader
        title="Submit Your Entry"
        subtitle="Ready to compete? Follow the steps below to submit your optimized routing head."
      />
      <section className="pb-24 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="glass rounded-2xl p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <h2 className="text-xl font-bold mb-4">{s.title}</h2>
              {s.content}
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
