import { DarkModeToggle } from './DarkModeToggle';

interface HeroHeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function HeroHeader({ isDark, onToggleDark }: HeroHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4 py-16 text-center text-white sm:py-24">
      {/* Dark mode toggle */}
      <div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
        <DarkModeToggle isDark={isDark} onToggle={onToggleDark} />
      </div>

      {/* Decorative background circles */}
      <div
        className="absolute left-1/4 top-0 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 translate-x-1/2 translate-y-1/2 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Recharts Showcase
        </h1>
        <p className="mt-4 text-lg text-white/80 sm:text-xl">
          A comprehensive demo of every chart type in the Recharts library —
          interactive, animated, and responsive.
        </p>
        <div className="mt-8 flex justify-center gap-4" aria-hidden="true">
          <span className="inline-block h-1 w-12 rounded-full bg-white/40" />
          <span className="inline-block h-1 w-12 rounded-full bg-white/60" />
          <span className="inline-block h-1 w-12 rounded-full bg-white/40" />
        </div>
      </div>
    </header>
  );
}
