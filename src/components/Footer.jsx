import React from 'react';
import footerBg from '../assets/Footer/Footer.png';

const Footer = () => {
  return (
    <footer className="relative bg-footer text-ink py-12 px-6 md:px-16 h-screen flex flex-col justify-between overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Scale and translate the image to crop the top */}
        <div 
          className="absolute inset-0 bg-cover bg-bottom w-full h-full scale-[1.3] md:scale-[1.5] origin-bottom translate-y-[10%] light:opacity-40 light:invert light:hue-rotate-180"
          style={{ backgroundImage: `url(${footerBg})` }}
        />
        {/* Dark overlay at the top to blend the background smoothly */}
        <div className="absolute inset-0 bg-gradient-to-b from-footer via-footer/50 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full justify-between">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-10">
          <div className="flex flex-col gap-6 w-full md:w-auto">
            <div>
              <p className="text-muted text-sm mb-2">Connect with me</p>
              <a href="mailto:shivanjayprakashbajpai@gmail.com" className="text-xl md:text-4xl lg:text-5xl font-medium hover:text-accent transition-colors break-words">
                shivanjayprakashbajpai@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-soft mt-4">
              <a href="#home" className="hover:text-accent transition-colors">Home</a>
              <a href="#about" className="hover:text-accent transition-colors">About</a>
              <a href="#project" className="hover:text-accent transition-colors">Projects</a>
              <a href="#service" className="hover:text-accent transition-colors">Services</a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end text-left md:text-right w-full md:w-auto mt-4 md:mt-0">
            <h3 className="text-lg md:text-2xl font-medium mb-2">Let's build something</h3>
            <p className="text-muted text-sm mb-6 max-w-xs">
              Open for full-time engineering roles, AI research, & collaborations.
            </p>
            <a href="#contact" className="bg-[#ccff00] text-black px-6 py-3 rounded-full text-sm font-bold hover:bg-[#b3e600] transition-colors">
              Get in touch
            </a>
          </div>
        </div>

        {/* Middle Section - Socials */}
        <div className="flex flex-wrap justify-between items-center py-6 border-t border-ink/10 mb-4 text-sm md:text-lg font-medium">
          <a href="https://linkedin.com/in/shivanjay-bajpai" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
          <a href="https://github.com/shivanjayb" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Github</a>
          <a href="https://instagram.com/shivanjay_bajpai" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a>
          <a href="mailto:shivanjayprakashbajpai@gmail.com" className="hover:text-accent transition-colors">Email</a>
        </div>

        {/* Huge Text Section */}
        <div className="w-full text-center flex-1 flex items-center justify-center min-h-0">
          <h1 className="text-[12vw] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-title-from via-title-via to-title-to" style={{ fontFamily: 'Inter, sans-serif' }}>
            SHIVANJAY
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-muted mt-auto pt-6">
          <p>© {new Date().getFullYear()} Shivanjay P. Bajpai. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#home" className="hover:text-ink transition-colors">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
