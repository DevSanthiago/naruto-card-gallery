const repositoryUrl = 'https://github.com/DevSanthiago/naruto-card-gallery'

export const SiteFooter = () => (
  <footer className="mt-12 flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
    <p>Projeto de fã, sem fins lucrativos. Naruto © Masashi Kishimoto / Shueisha.</p>
    <p className="flex items-center gap-4">
      <a
        href={repositoryUrl}
        target="_blank"
        rel="noreferrer"
        className="rounded text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
      >
        Dev Santhiago no GitHub
      </a>
      <span className="font-mono text-xs text-white/60">v{__APP_VERSION__}</span>
    </p>
  </footer>
)
