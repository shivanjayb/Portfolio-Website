import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { email, github, linkedin, resume } from '../profile';

export default function Contact() {
  return (
    <footer id="contact" className="section wrap">
      <h2>Get in <em>touch</em></h2>
      <p className="text-zinc-300 mb-4">For software engineering roles in backend, full-stack or applied AI, reach me at</p>
      <a className="accent inline-flex items-center gap-2 text-[clamp(15px,4.6vw,44px)] tracking-tight font-semibold break-all" href={'mailto:' + email}>
        {email} <ArrowUpRight className="shrink-0 w-[1em] h-[1em]" />
      </a>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8 text-sm">
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={resume} download>Download résumé</a>
        <a href="tel:+917020637824">+91 70206 37824</a>
        <a href="https://instagram.com/shivanjay_bajpai" target="_blank" rel="noreferrer">Instagram</a>
      </div>
      <div className="flex items-center justify-between mt-14 text-xs text-zinc-400">
        <span>© {new Date().getFullYear()} Shivanjay P. Bajpai</span>
        <a className="flex items-center gap-2" href="#home">Back to top <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}
