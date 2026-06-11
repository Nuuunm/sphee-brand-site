const navItems = ["About", "Mood", "Philosophy", "Soon"];

export function Header() {
  return (
    <header className="fixed left-0 top-0 z-40 w-full px-5 py-5 mix-blend-difference sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between text-[11px] uppercase tracking-mood text-white">
        <a href="#top" aria-label="Back to top" className="font-medium">Quiet Mood</a>
        <div className="hidden gap-7 sm:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition-opacity hover:opacity-60">
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
