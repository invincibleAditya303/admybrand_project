// src/app/components/Button.tsx
import Link from 'next/link';
export function Button({ href, children, variant = 'primary', className = '' }: any) {
  const base = 'px-6 py-3 rounded-lg font-medium transition transform hover:-translate-y-0.5 focus:outline-none focus:ring';
  const classes =
    variant === 'primary'
      ? `bg-white text-purple-600 ring‑1 ring‑white/50 glass shadow-lg ${base}`
      : `bg-transparent text-white ring‑1 ring‑white/70 ${base}`;
  return href
    ? <Link href={href} className={`${classes} ${className}`}>{children}</Link>
    : <button className={`${classes} ${className}`}>{children}</button>;
}
