import React from 'react';

const projects = [
  {
    name: 'FITZEN SPORTS VISION PLATFORM',
    title: (
      <>
        FITZEN <span className="font-light italic text-gray-300 lowercase font-serif">ai</span><br />
        SPORTS VISION PLATFORM
      </>
    ),
    description: "I led a four-person team building this camera-based sports assessment platform for web and Android. My TypeScript motion engine uses MediaPipe to track 33 body landmarks on the device, count reps and check form across 90 exercises. Node.js, Supabase and PostgreSQL handle accounts and signed results, and more than 240 automated tests cover the project. It cleared the institute round of Smart India Hackathon 2025.",
    image: "/assets/projects/fitzen.webp",
    github: "https://github.com/shivanjayb/Fitzen-AI-Sports-Talent-Assessment",
    link: "https://fitzen-ai.vercel.app/home",
    linkLabel: "Live Demo"
  },
  {
    name: 'TERM SHEET PARSER & EXPLAINER',
    title: (
      <>
        TERM SHEET <span className="font-light italic text-gray-300 lowercase font-serif">rag</span><br />
        DOCUMENT PARSER
      </>
    ),
    description: "I built a full-stack tool that turns digital and scanned term sheets into structured data using OCR and language models. Each field gets a confidence score and a source citation so reviewers can check it quickly. The app also explains the product in plain English, charts the payoff, answers questions about the document and exports to Excel. Built with FastAPI, Next.js, PostgreSQL and Docker.",
    image: "/assets/projects/term-sheet-parser.webp",
    github: "https://github.com/shivanjayb/Project-Trade-Lifecycle-Event-Engine",
    link: "https://github.com/shivanjayb/Project-Trade-Lifecycle-Event-Engine#run-the-parser-with-docker",
    linkLabel: "Setup Guide"
  },
  {
    name: 'NASHIK SKILLS LIVE',
    title: (
      <>
        NASHIK SKILLS <br />
        LIVE DASHBOARD
      </>
    ),
    description: "A team project that maps the gap between local industry needs and student skills in Nashik. Students submit skill profiles and find learning resources, while colleges and employers compare skill gaps by sector on their own dashboards. Built with React, TypeScript, Express and Firebase.",
    image: "/assets/projects/nashikskills.webp",
    github: "https://github.com/shivanjayb/nashikskills-live",
    link: "https://nashikskills-live.vercel.app/",
    linkLabel: "Live Demo"
  },
  {
    name: 'TEDxKKWIEER EVENT WEBSITE',
    title: (
      <>
        TEDx <span className="font-light italic text-gray-300 lowercase font-serif">licensee</span><br />
        EVENT WEBSITE
      </>
    ),
    description: "I founded TEDxKKWIEER, my institute’s first TEDx event. I led more than 50 students across two editions for over 700 attendees and grew sponsorship revenue by more than 125%. Our event website brings together the speakers, talks, performances, partners and photo gallery from the 2025 and 2026 editions.",
    image: "/assets/projects/tedxkkwieer.webp",
    github: "https://github.com/shivanjayb/tedx26",
    link: "https://tedxkkwieer.com/",
    linkLabel: "Event Website"
  },
  {
    name: 'TRADE LIFECYCLE EVENT ENGINE',
    title: (
      <>
        TRADE LIFECYCLE <br />
        EVENT <span className="font-light italic text-gray-300 lowercase font-serif">engine</span>
      </>
    ),
    description: "I built an engine that checks daily market prices for coupon payments, barrier breaches and early redemptions on structured products. Celery and Redis run the scheduled jobs, and a PostgreSQL constraint stops reruns from recording an event twice. It also has an audit log, four access roles and live alerts. Built with FastAPI and Next.js.",
    image: "/assets/projects/trade-lifecycle-engine.webp",
    github: "https://github.com/shivanjayb/Project-Trade-Lifecycle-Event-Engine/tree/main/trade-lifecycle-engine",
    link: "https://tlee-trade-engine.vercel.app/",
    linkLabel: "UI Preview"
  },
  {
    name: 'COMPANY BRAIN',
    title: (
      <>
        COMPANY BRAIN <br />
        KNOWLEDGE <span className="font-light italic text-gray-300 lowercase font-serif">assistant</span>
      </>
    ),
    description: "I built an assistant that answers questions from a company’s GitHub, Notion, Slack and PDF content. A LangGraph pipeline routes each question by department, retrieves the evidence and returns a cited answer with a confidence score. Questions it can’t answer are logged to show gaps in the documentation. Built with FastAPI, ChromaDB and React.",
    image: "/assets/projects/company-brain.webp",
    github: "https://github.com/shivanjayb/company-brain",
    link: "https://company-brain-black.vercel.app/",
    linkLabel: "UI Preview"
  }
];

const Project = () => {
  return (
    <div id="project" className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16">

      {/* Top Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start w-full z-10 gap-12 lg:gap-0 mb-20 lg:mb-32">

        {/* Left Giant Title */}
        <div className="w-full lg:w-7/12 overflow-visible">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.9] uppercase flex items-center gap-3 whitespace-nowrap">
            Selected
            <span className="font-light italic text-gray-300 lowercase font-serif pr-4 pt-2 md:pt-4">work</span>
          </h2>
        </div>

        {/* Right Description */}
        <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
          <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-8">
            I build tools for athletes, financial analysts and students. Explore my work in computer vision, document processing and full-stack development.
          </p>
          <a href="https://github.com/shivanjayb?tab=repositories" target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black font-medium text-xs md:text-sm hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors flex items-center gap-2">
            All Projects
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>
      </div>

      {/* Projects List - Alternating Layout */}
      <div className="flex flex-col gap-24 lg:gap-40 w-full">
        {projects.map((proj, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div key={proj.name} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center justify-between gap-12 lg:gap-16 w-full group`}>

              {/* Image Side */}
              <div className="w-full lg:w-6/12 overflow-hidden relative aspect-[16/10] bg-[#111] rounded-sm">
                <img
                  src={proj.image}
                  alt={proj.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale hover:grayscale-0"
                />
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-5/12 flex flex-col items-start">
                <span className="text-[#ccff00] text-xs md:text-sm font-bold tracking-widest uppercase mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-white leading-[1.1] uppercase mb-6">
                  {proj.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-10">
                  {proj.description}
                </p>

                <div className="flex items-center gap-4 flex-wrap">
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black text-xs md:text-sm font-medium hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors inline-flex items-center gap-2">
                    {proj.linkLabel}
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2">
                    GitHub
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Project;
