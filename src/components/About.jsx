import React, { useEffect, useRef } from 'react';
import aboutImage from '../assets/about_section/222.jpg';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const frontendSkills = ["React.js", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Material UI", "HTML5"];
const backendSkills = ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "PostgreSQL", "MongoDB", "Database Systems"];
const aiSkills = ["TensorFlow", "Computer Vision", "OpenAI", "Claude", "Cursor AI", "LangChain", "RAG Systems", "Prompt Engineering", "Agentic AI"];
const toolsSkills = ["TEDx Licensee", "NYMUN Head", "Git", "GitHub", "Docker", "Postman", "VS Code", "CI/CD"];

const aboutWords = [
  { text: "Hey," }, { text: "I'm" },
  { text: "Shivanjay.", className: "font-bold text-transparent bg-clip-text bg-gradient-to-r from-ink to-accent" },
  { text: "An" }, { text: "enthusiastic" }, { text: "AI" }, { text: "full-stack" }, { text: "developer" }, { text: "and" }, { text: "2-time" }, { text: "TEDx" }, { text: "Licensee" }, { text: "who" }, { text: "loves" }, { text: "to" }, { text: "build" }, { text: "state-of-the-art" }, { text: "web" }, { text: "and" }, { text: "computer" }, { text: "vision" }, { text: "applications." },
  { text: "I" }, { text: "love" }, { text: "turning" }, { text: "complex" }, { text: "concepts" }, { text: "into" }, { text: "scalable" }, { text: "products" }, { text: "using" }, { text: "tech" }, { text: "stack" }, { text: "like" },
  { text: "React,", className: "text-ink font-medium" },
  { text: "FastAPI,", className: "text-ink font-medium" },
  { text: "Python,", className: "text-ink font-medium" },
  { text: "and" }, { text: "artificial" }, { text: "intelligence" }, { text: "technologies." },
  { text: "I" }, { text: "always" }, { text: "strive" }, { text: "to" }, { text: "keep" }, { text: "my" }, { text: "code" }, { text: "clean" }, { text: "and" }, { text: "design" }, { text: "great" }, { text: "user" }, { text: "experience" }, { text: "along" }, { text: "with" }, { text: "learning" }, { text: "new" }, { text: "technologies" }, { text: "like" },
  { text: "LLMs,", className: "text-ink font-medium" },
  { text: "LangChain,", className: "text-ink font-medium" },
  { text: "and" },
  { text: "MCP.", className: "text-accent font-medium" }
];

const About = ({ theme }) => {
  const textRef = useRef(null);
  const introMobileRef = useRef(null);
  const introDesktopRef = useRef(null);

  useEffect(() => {
    const headings = [introMobileRef.current, introDesktopRef.current];
    
    headings.forEach((heading) => {
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });
  }, []);

  // Runs again when the theme changes, because the scroll animation sets the word colour.
  useEffect(() => {
    const words = textRef.current.querySelectorAll('.word');
    const tween = gsap.fromTo(
      words,
      { color: theme === 'light' ? '#a1a1aa' : '#52525b', opacity: 0.2 },
      {
        color: theme === 'light' ? '#111111' : '#ffffff',
        opacity: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
          end: 'bottom 50%',
          scrub: true,
        },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [theme]);

  return (
    <section id="about" className="min-h-screen bg-page text-ink pt-24 pb-0 px-6 md:px-16 flex flex-col justify-between relative overflow-hidden">

      <div className="max-w-7xl mx-auto w-full z-10">

        {/* Mobile Intro Text */}
        <h2 ref={introMobileRef} className="lg:hidden text-center text-[18vw] md:text-[8rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-title-from via-title-via to-title-to drop-shadow-2xl light:drop-shadow-none leading-none mb-8 md:mb-12">
          Intro
        </h2>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

          {/* Left Column - Shivanjay's Full Vivid Color Photo 222 */}
          <div className="flex justify-center lg:justify-start pl-0 lg:pl-10">
            <div className="group relative bg-surface p-3 md:p-3.5 rounded-3xl border border-ink/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] light:shadow-xl hover:border-[#ccff00]/50 transition-all duration-500 transform hover:-rotate-1 hover:scale-[1.02]">
              
              {/* Image Container in Vivid Full Color */}
              <div className="relative w-64 sm:w-72 md:w-80 lg:w-84 aspect-[3/4] overflow-hidden rounded-2xl bg-black border border-white/10">
                <img
                  src={aboutImage}
                  alt="Shivanjay P. Bajpai"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Subtle Bottom Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                
                {/* Top Badge Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#ccff00] text-[10px] font-mono font-bold border border-[#ccff00]/30 shadow-md">
                    01 // SHIVANJAY
                  </span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-xs font-mono text-white/90 bg-black/70 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                  <span className="font-bold">Shivanjay P. Bajpai</span>
                  <span className="text-[#ccff00] text-[10px]">Full Stack & AI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Slightly Reduced Intro Text Card Aligned to Photo */}
          <div className="flex flex-col justify-center space-y-6 z-10 w-full px-2 md:px-0">
            {/* Desktop Intro Text */}
            <h2 ref={introDesktopRef} className="hidden lg:block text-[9rem] xl:text-[10rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-title-from via-title-via to-title-to drop-shadow-2xl light:drop-shadow-none leading-none">
              Intro
            </h2>
            
            {/* Adjusted Text Container Card */}
            <div className="relative bg-card backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-3xl border border-ink/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-card-hover transition-colors duration-300 text-center lg:text-left">
              <p ref={textRef} className="text-soft text-sm sm:text-base md:text-lg leading-relaxed font-light">
                {aboutWords.map((wordObj, index) => (
                  <React.Fragment key={index}>
                    <span className={`word ${wordObj.className || ''}`}>
                      {wordObj.text}
                    </span>
                    {index < aboutWords.length - 1 && " "}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Scrolling Skills Marquee */}
      <div className="flex flex-col border-t border-ink/5 bg-strip py-4 mt-16 -mx-6 md:-mx-16">
        {/* First Row */}
        <div className="flex overflow-hidden whitespace-nowrap mb-2">
          <div className="flex animate-marquee w-max">
            {[...frontendSkills, ...frontendSkills, ...frontendSkills, ...frontendSkills].map((item, i) => (
              <div key={`front-${i}`} className="flex items-center">
                <span className="text-muted font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-accent font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Second Row */}
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee-reverse w-max">
            {[...backendSkills, ...backendSkills, ...backendSkills, ...backendSkills].map((item, i) => (
              <div key={`back-${i}`} className="flex items-center">
                <span className="text-muted font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-accent font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Third Row */}
        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee w-max">
            {[...aiSkills, ...aiSkills, ...aiSkills, ...aiSkills].map((item, i) => (
              <div key={`ai-${i}`} className="flex items-center">
                <span className="text-muted font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-accent font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Fourth Row */}
        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee-reverse w-max">
            {[...toolsSkills, ...toolsSkills, ...toolsSkills, ...toolsSkills].map((item, i) => (
              <div key={`tools-${i}`} className="flex items-center">
                <span className="text-muted font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-accent font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default About;
