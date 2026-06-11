@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-sans: "Inter", "Helvetica Neue", Arial, sans-serif;
  color: #141414;
  background: #f8f7f4;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background:
    radial-gradient(circle at 12% 8%, rgba(220, 231, 238, .55), transparent 28%),
    radial-gradient(circle at 88% 24%, rgba(234, 217, 220, .42), transparent 26%),
    #f8f7f4;
  color: #141414;
}

body::before {
  content: "";
  position: fixed;
  inset: -50%;
  pointer-events: none;
  z-index: 50;
  opacity: .06;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  animation: grain 8s steps(10) infinite;
}

::selection { background: #ead9dc; color: #141414; }

.reveal {
  opacity: 0;
  transform: translateY(28px);
  animation: reveal .8s ease forwards;
  animation-timeline: view();
  animation-range: entry 12% cover 28%;
}

@keyframes reveal {
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
  .reveal { opacity: 1; transform: none; }
}
