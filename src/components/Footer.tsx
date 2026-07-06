export default function Footer() {
  return (
    <footer className="border-t border-surface-500/50 py-8 px-6">
      <div className="max-w-6xl mx-auto text-center text-sm text-text-dim space-y-1">
        <p>&copy; {new Date().getFullYear()} MiniRouter Challenge</p>
        <p>
          Built on{' '}
          <a
            href="https://arxiv.org/abs/2512.04695"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            TRINITY
          </a>{' '}
          &middot; Powered by open-source LLMs
        </p>
      </div>
    </footer>
  )
}
