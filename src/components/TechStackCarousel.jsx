"use client";

import { useRef, useEffect, useState } from "react";

const techStack = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#000000" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178C6" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", color: "#06B6D4" },
];

export default function TechStackCarousel() {
  const trackRef = useRef(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const calculateWidth = () => {
      const items = track.querySelectorAll('.tech-item');
      if (items.length === 0) return;
      
      // Get the width of one original set (half the items since we duplicate)
      const originalCount = items.length / 2;
      let width = 0;
      for (let i = 0; i < originalCount; i++) {
        width += items[i].getBoundingClientRect().width;
      }
      // Add gap width (gap-20 = 80px, but we have originalCount - 1 gaps in one set)
      width += 80 * (originalCount - 1);
      setTrackWidth(width);
    };

    // Initial calculation
    calculateWidth();

    // Recalculate on resize
    const handleResize = () => calculateWidth();
    window.addEventListener('resize', handleResize);
    
    // Also recalculate after images load
    const images = track.querySelectorAll('img');
    images.forEach(img => {
      img.addEventListener('load', calculateWidth);
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      images.forEach(img => {
        img.removeEventListener('load', calculateWidth);
      });
    };
  }, []);

  // Animation duration based on track width (constant speed ~50px/s)
  const duration = trackWidth > 0 ? Math.max(trackWidth / 50, 20) : 30;

  return (
    <section id="tech-stack" className="w-full py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-[1128px] mx-auto">
          {/* Carousel Container */}
          <div 
            className="tech-carousel-container overflow-hidden relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Gradient overlays on sides - matches page background */}
            <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
              <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#f4f4f1] to-transparent" />
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#f4f4f1] to-transparent" />
            </div>

            {/* Track - Pure CSS animation for smooth infinite scroll */}
            <div 
              ref={trackRef}
              className="flex items-center gap-20"
              style={{
                '--marquee-duration': `${duration}s`,
                animation: isHovered ? 'none' : 'marquee var(--marquee-duration) linear infinite',
                animationPlayState: isHovered ? 'paused' : 'running',
              }}
            >
              {techStack.map((tech, index) => (
                <div key={index} className="tech-item flex-shrink-0">
                  <img
                    src={tech.src}
                    alt={tech.name}
                    className="h-12 object-contain transition-opacity duration-300 hover:opacity-70"
                    loading="lazy"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {techStack.map((tech, index) => (
                <div key={index + techStack.length} className="tech-item flex-shrink-0">
                  <img
                    src={tech.src}
                    alt={tech.name}
                    className="h-12 object-contain transition-opacity duration-300 hover:opacity-70"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      
    </section>
  );
}