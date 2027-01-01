import { ArrowUpRight } from 'lucide-react';
import { github } from '../profile';

const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, SQL, Java, C++'],
  ['Web & data', 'FastAPI, Node.js, React, Next.js, PostgreSQL, Redis'],
  ['Applied AI', 'MediaPipe, LangGraph, retrieval-augmented generation, scikit-learn'],
  ['Testing & delivery', 'pytest, Vitest, Postman, Jira, Docker, Git'],
];

export default function Experience() {
  return (
    <>
      <section id="experience" className="section wrap">
        <h2>Experience <em>& education</em></h2>
        <div id="about" className="grid lg:grid-cols-[1fr_33%] gap-10 lg:gap-20">
          <div className="space-y-9">
            <article>
              <p className="eyebrow">Sep 2026 – Present · Remote</p>
              <h3>QA Intern at Crowdera <span className="text-zinc-400">/ ACAI</span></h3>
              <p>I turn requirements into test cases, run regression and cross-browser checks, and track defects in Jira. I also test REST APIs in Postman, checking response data, status codes and error handling.</p>
            </article>
            <article>
              <p className="eyebrow">Oct 2024 – Present · Nashik</p>
              <h3>Organizer & licensee at TEDxKKWIEER</h3>
              <p>I founded our institute’s first TEDx event and led a team of more than 50 students across two editions. We welcomed over 700 attendees and increased sponsorship revenue by more than 125%.</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                <a className="text-link" href="https://tedxkkwieer.com/" target="_blank" rel="noreferrer">Event website <ArrowUpRight /></a>
                <a className="text-link" href={github + '/tedx26'} target="_blank" rel="noreferrer">React microsite on GitHub <ArrowUpRight /></a>
              </div>
            </article>
            <article>
              <p className="eyebrow">Aug 2023 – Jun 2027 (expected)</p>
              <h3>B.Tech in Computer Science & Design Engineering</h3>
              <p>K.K. Wagh Institute of Engineering Education and Research, Nashik. I also serve as a student coordinator for the department’s Training & Placement Cell.</p>
            </article>
          </div>
          <img className="w-full h-full min-h-0 max-h-[560px] object-cover object-[center_54%] rounded-2xl" src="/assets/photos/tedx-stage.webp" alt="Shivanjay speaking on stage at TEDxKKWIEER" loading="lazy" />
        </div>
      </section>
      <section id="service" className="section wrap">
        <h2>Technical <em>skills</em></h2>
        <dl className="grid sm:grid-cols-2 gap-x-14 gap-y-7">
          {skills.map(([label, tools]) => (
            <div key={label}>
              <dt className="eyebrow mb-2">{label}</dt>
              <dd className="text-zinc-200 leading-relaxed">{tools}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
