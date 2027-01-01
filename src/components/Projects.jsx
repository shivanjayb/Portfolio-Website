import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2, Play, X } from 'lucide-react';
import { github } from '../profile';

const fitzen = 'Fitzen-AI-Sports-Talent-Assessment';
const trade = 'Project-Trade-Lifecycle-Event-Engine';
const photos = [
  ['01-FITZEN', 'FITZEN dashboard with weekly training activity and a squat replay'],
  ['03-Replay', 'Squat replay with the third rep flagged on a knee-angle graph'],
  ['02-Training', 'Exercise library and weekly training reports'],
  ['04-Health', 'Recovery estimate and water intake on the health timeline'],
];

const webProjects = [
  {
    name: 'NashikSkills Live',
    repo: 'nashikskills-live',
    live: 'https://nashikskills-live.vercel.app/',
    screenshot: 'nashik',
    alt: 'NashikSkills home page comparing gaps in local industry skills',
    stack: 'React · TypeScript · Express · Firebase',
    description: 'Students submit skill profiles and find learning resources. The Express API aggregates submissions from Firestore so colleges and employers can compare local skill gaps by sector.',
  },
  {
    name: 'FreshMart',
    repo: 'FreshMart-Modern-Grocery-E-Commerce-Platform',
    live: 'https://freshmart-one-lac.vercel.app/',
    screenshot: 'freshmart',
    alt: 'FreshMart product catalog with grocery filters and shopping cart controls',
    stack: 'Next.js · React · Prisma · SQLite',
    description: 'Shoppers filter groceries, change quantities and track orders. The cart stays in the browser while Next.js routes handle checkout and store orders, reviews and accounts through Prisma.',
  },
];

const systems = [
  {
    name: 'Trade Lifecycle Event Engine',
    repo: trade + '/tree/main/trade-lifecycle-engine',
    preview: 'https://tlee-trade-engine.vercel.app/',
    stack: 'FastAPI · PostgreSQL · Celery · Redis',
    description: 'Built a simulator that checks daily prices for coupon payments, barrier breaches and early redemptions. A database constraint prevents repeat jobs from recording the same trade event twice.',
  },
  {
    name: 'Company Brain',
    repo: 'company-brain',
    preview: 'https://company-brain-black.vercel.app/',
    stack: 'FastAPI · LangGraph · ChromaDB · React',
    description: 'Built a hackathon assistant that searches GitHub, Slack, Notion and PDFs. It routes questions by department, cites the source of each answer and logs questions the documents can’t resolve.',
  },
  {
    name: 'Term Sheet Parser & Client Explainer',
    repo: trade,
    stack: 'Python · OCR · Pydantic · RAG',
    description: 'Extracts terms from scanned and digital financial PDFs. Each field links to a page and source snippet so reviewers can check uncertain values before exploring payoff scenarios.',
  },
  {
    name: 'BNPL Credit Decision API',
    repo: 'BNPL-Credit-Scoring',
    stack: 'FastAPI · Redis · scikit-learn',
    description: 'Separated feature processing, risk scoring and approval rules in a buy now, pay later prototype. In a local load test at about 540 requests per second, 99% of requests finished within 53 ms.',
  },
];

function ProjectLinks({ name, live, preview, repo }) {
  return (
    <div className="flex gap-3 flex-wrap items-center">
      {live && <a className="button primary" aria-label={name + ' live demo'} href={live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>}
      <a className="button" aria-label={name + ' on GitHub'} href={github + '/' + repo} target="_blank" rel="noreferrer"><Github /> GitHub</a>
      {preview && <a className="text-link px-2 py-3" aria-label={name + ' UI preview'} href={preview} target="_blank" rel="noreferrer">UI preview <ArrowUpRight /></a>}
    </div>
  );
}

function FitzenGallery() {
  const dialog = useRef(null);
  const [current, setCurrent] = useState(0);
  const [file, alt] = photos[current];
  const move = step => setCurrent(i => (i + step + photos.length) % photos.length);
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {photos.slice(0, 2).map(([image, description], index) => (
          <button className="group relative rounded-xl overflow-hidden" key={image} aria-label={'Enlarge ' + description}
            onClick={() => { setCurrent(index); dialog.current.showModal(); }}>
            <img className="w-full" width="960" height="1200" src={'/assets/projects/' + image + '.webp'} alt={description} loading="lazy" />
            <span className="absolute right-2 bottom-2 p-2 bg-black/70 rounded-full group-hover:text-[#ccff00]"><Maximize2 size={15} /></span>
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center text-xs text-zinc-400 mt-2 gap-3">
        <span>Product mockups with sample data</span>
        <button className="text-link py-3 shrink-0" onClick={() => { setCurrent(0); dialog.current.showModal(); }}>View all 4 <ArrowUpRight /></button>
      </div>
      <dialog ref={dialog} className="gallery" aria-label="FITZEN product gallery" onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}>
        <div className="flex justify-between items-center mb-2">
          <span className="eyebrow">FITZEN · {current + 1} / {photos.length}</span>
          <button className="p-3" aria-label="Close gallery" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <img className="mx-auto max-h-[65dvh] rounded-lg object-contain" width="960" height="1200" src={'/assets/projects/' + file + '.webp'} alt={alt} loading="lazy" />
        <div className="flex gap-2 items-center justify-between mt-3 text-center text-sm">
          <button className="p-3" aria-label="Previous image" onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{alt}</span>
          <button className="p-3" aria-label="Next image" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="project" className="section wrap">
      <div className="flex items-baseline justify-between gap-4 flex-wrap mb-10">
        <h2 style={{ marginBottom: 0 }}>Selected <em>projects</em></h2>
        <a className="text-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">All repositories <ArrowUpRight /></a>
      </div>
      <article id="fitzen" className="grid lg:grid-cols-2 items-center gap-6 lg:gap-16">
        <FitzenGallery />
        <div>
          <p className="eyebrow">Lead developer · Team of four</p>
          <h3>FITZEN</h3>
          <p>In the sample workout, two of three squats hit the target. Replay the third rep and follow the knee-angle graph to see where it fell short.</p>
          <p className="mt-3">I built the motion engine for our final-year project. It tracks 33 body landmarks on the device and uses shared TypeScript rules for 90 exercises across the web and Android apps.</p>
          <p className="stack">TypeScript · MediaPipe · Kotlin · React · PostgreSQL</p>
          <div className="flex flex-wrap items-center gap-4">
            <ProjectLinks name="FITZEN" repo={fitzen} live="https://fitzen-ai.vercel.app/home" />
            <a className="text-link py-2" href={github + '/' + fitzen + '#watch-the-60-second-android-demo'} target="_blank" rel="noreferrer"><Play /> 60s demo video</a>
          </div>
        </div>
      </article>

      <div className="grid md:grid-cols-2 gap-12 md:gap-9 mt-16">
        {webProjects.map(project => (
          <article key={project.repo} className="flex flex-col items-start">
            <img className="rounded-xl border border-white/10 mb-4" src={'/assets/projects/' + project.screenshot + '.webp'} width="1360" height="850" alt={project.alt} loading="lazy" />
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p className="stack grow">{project.stack}</p>
            <ProjectLinks {...project} />
          </article>
        ))}
      </div>

      <div className="mt-18">
        <h2>Backend <em>& applied AI</em></h2>
        {systems.map(project => (
          <article key={project.repo} className="system">
            <div>
              <h3>{project.name}</h3>
              <p className="stack">{project.stack}</p>
            </div>
            <p>{project.description}</p>
            <ProjectLinks {...project} />
          </article>
        ))}
      </div>
    </section>
  );
}
