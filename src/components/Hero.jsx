import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { email, github, linkedin, resume } from '../profile';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="wrap hero">
        <div className="relative z-10">
          <p className="eyebrow flex items-center gap-3"><span className="w-8 h-px bg-current" />Software engineer · Class of 2027</p>
          <h1 className="display">Shivanjay<br /><em>Bajpai</em><span className="accent">.</span></h1>
          <p className="hero-copy">I build backend systems and AI applications. My latest project, FITZEN, uses your phone camera to count reps and show where your form changed.</p>
          <div className="flex flex-wrap items-center gap-3 mt-7">
            <a className="button primary" href="#project">View projects <ArrowDown /></a>
            <a className="button" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight /></a>
          </div>
          <div className="flex items-center gap-5 mt-6 text-zinc-300 text-sm">
            <a aria-label="GitHub profile" href={github} target="_blank" rel="noreferrer"><Github size={19} /></a>
            <a aria-label="LinkedIn profile" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /></a>
            <a aria-label="Email Shivanjay" href={'mailto:' + email}><Mail size={19} /></a>
            <span className="pl-5 border-l border-white/20">Nashik, India</span>
          </div>
        </div>
        <div className="portrait">
          <div className="orbit" aria-hidden="true" />
          <img src="/assets/photos/shivanjay.webp" width="1408" height="1117" alt="Shivanjay Bajpai" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
