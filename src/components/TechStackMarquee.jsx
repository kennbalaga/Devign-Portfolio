"use client";

import { useEffect, useRef, useState } from "react";

const row1Icons = [
  { name: "Webflow", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webflow/webflow-original.svg" },
  { name: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Cloudflare", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg" },
  { name: "GSAP", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/gsap.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Angular", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
  { name: "Vue.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
];

const row2Icons = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Three.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg" },
  { name: "Framer", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/framer.svg" },
  { name: "Vercel", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "Claude", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/claude.svg" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

function MarqueeRow({ icons, reverse = false, trackRef }) {
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const calculateWidth = () => {
      const items = track.querySelectorAll('.marquee-item');
      if (items.length === 0) return;
      
      const originalCount = items.length / 3;
      let width = 0;
      for (let i = 0; i < originalCount; i++) {
        width += items[i].getBoundingClientRect().width;
      }
      width += 16 * (originalCount - 1);
      setTrackWidth(width);
    };

    calculateWidth();
    const handleResize = () => calculateWidth();
    window.addEventListener('resize', handleResize);
    
    const images = track.querySelectorAll('img');
    images.forEach(img => img.addEventListener('load', calculateWidth));

    return () => {
      window.removeEventListener('resize', handleResize);
      images.forEach(img => img.removeEventListener('load', calculateWidth));
    };
  }, [trackRef]);

  const duration = trackWidth > 0 ? Math.max(trackWidth / 50, 20) : 30;

  const renderItems = () => {
    const items = [];
    for (let dup = 0; dup < 3; dup++) {
      icons.forEach((icon, i) => {
        items.push(
          <div key={`${dup}-${i}`} className="marquee-item flex-shrink-0">
            <TechTile icon={icon} />
          </div>
        );
      });
    }
    return items;
  };

  return (
    <div
      ref={trackRef}
      className="flex w-max items-center gap-4"
      style={{
        '--marquee-duration': `${duration}s`,
        animation: `marquee${reverse ? '-reverse' : ''} var(--marquee-duration) linear infinite`,
      }}
      aria-hidden="true"
    >
      {renderItems()}
    </div>
  );
}

function TechTile({ icon }) {
  return (
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-[#1c1c1c] border border-white/[0.04] flex items-center justify-center shrink-0 shadow-inner">
      <img
        src={icon.src}
        alt={icon.name}
        className="w-7 h-7 md:w-8 md:h-8 object-contain grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
        loading="lazy"
      />
    </div>
  );
}

export default function TechStackMarquee() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  return (
    <section id="tech-stack-marquee" className="relative w-full overflow-hidden py-12 md:py-16">
      {/* Left fade gradient - matches page background #0d0d0d */}
      <div className="absolute left-0 top-0 bottom-0 w-[120px] pointer-events-none z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] to-transparent" />
      </div>
      
      {/* Right fade gradient - matches page background #0d0d0d */}
      <div className="absolute right-0 top-0 bottom-0 w-[120px] pointer-events-none z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-l from-[#0d0d0d] to-transparent" />
      </div>

      {/* Row 1 - Left to Right */}
      <div className="relative z-0">
        <MarqueeRow 
          icons={row1Icons} 
          reverse={false} 
          trackRef={row1Ref} 
        />
      </div>

      {/* Row 2 - Right to Left */}
      <div className="relative z-0 mt-4">
        <MarqueeRow 
          icons={row2Icons} 
          reverse={true} 
          trackRef={row2Ref} 
        />
      </div>

      {/* Global keyframes - injected once */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}