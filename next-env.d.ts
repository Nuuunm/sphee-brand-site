export function Footer() {
  return (
    <footer className="px-5 pb-8 pt-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-ink/10 pt-8 text-[11px] uppercase tracking-mood text-ink/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© Quiet Mood</p>
        <div className="flex gap-7">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-55">Instagram</a>
          <a href="mailto:hello@example.com" className="transition-opacity hover:opacity-55">Contact</a>
        </div>
      </div>
    </footer>
  );
}
