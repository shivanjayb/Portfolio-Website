import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Projects', '#project'],
  ['Experience', '#experience'],
  ['Skills', '#service'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#090a0a]/95 backdrop-blur-md border-b border-white/10"
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          e.currentTarget.querySelector('button').focus();
        }
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <nav aria-label="Main" className="wrap flex items-center gap-4 h-17 md:h-20" onClick={e => {
        if (e.target.closest('a')) setOpen(false);
      }}>
        <a href="#home" className="mr-auto font-extrabold tracking-tight text-xl md:text-2xl">
          Shivanjay<span className="accent">.</span>
        </a>
        <div className="hidden md:flex gap-9 mr-6 text-sm font-medium text-zinc-300">
          {links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
        </div>
        <a className="button compact" href="#contact">Contact <ArrowUpRight /></a>
        <button className="md:hidden p-2 -mr-2" aria-expanded={open} aria-controls="mobile-links"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="mobile-links" hidden={!open} className="md:hidden absolute inset-x-0 top-full bg-[#101111] border-b border-white/15 p-6">
          {links.map(([label, url]) => <a className="block py-3 text-xl" key={url} href={url}>{label}</a>)}
        </div>
      </nav>
    </header>
  );
}
