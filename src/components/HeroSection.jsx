import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowRight, BarChart3, BookOpen, Dumbbell, Mail, Shapes } from "lucide-react";
import { getLenis } from "../hooks/useLenis";
import { contactEmail } from "../config";
import "./HeroSection.css";

const collaborators = [
  { name: "DESIGN", className: "hero-cursor--design" },
  { name: "DEVELOP", className: "hero-cursor--develop" },
  { name: "DETAIL", className: "hero-cursor--detail" },
];
const title = "PORTFOLIO";
const featuredProjects = [
  { name: "FitHub", Icon: Dumbbell },
  { name: "Clazo", Icon: BookOpen },
  { name: "HRMS Portal", Icon: BarChart3 },
  { name: "Unmark", Icon: Shapes },
];
const clamp = (value) => Math.max(0, Math.min(1, value));
const phase = (time, start, end) => clamp((time - start) / (end - start));
const ease = (value) => value * value * (3 - 2 * value);
const easeOut = (value) => 1 - (1 - value) ** 3;
const mix = (start, end, amount) => start + (end - start) * amount;
const cubic = (a, b, c, d, amount) => {
  const inverse = 1 - amount;
  return {
    x: inverse ** 3 * a.x + 3 * inverse ** 2 * amount * b.x + 3 * inverse * amount ** 2 * c.x + amount ** 3 * d.x,
    y: inverse ** 3 * a.y + 3 * inverse ** 2 * amount * b.y + 3 * inverse * amount ** 2 * c.y + amount ** 3 * d.y,
  };
};

function CursorTag({ name, className }) {
  return (
    <div className={`hero-cursor ${className}`}>
      <div className="hero-cursor-float">
        <svg className="hero-cursor-pointer" viewBox="0 0 28 32" fill="none" aria-hidden="true">
          <path d="M2 2 23 14l-9 2-4 11L2 2Z" fill="currentColor" stroke="var(--hero-bg)" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <span>{name}</span>
      </div>
    </div>
  );
}

export default function HeroSection({ onExploreProjects }) {
  const stageRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const cue = scrollCueRef.current;
    if (!cue) return undefined;

    const updateOpacity = () => {
      const fadeStart = window.innerHeight * 0.15;
      const fadeEnd = window.innerHeight * 0.8;
      const opacity = 1 - clamp((window.scrollY - fadeStart) / (fadeEnd - fadeStart));
      cue.style.opacity = opacity;
      cue.style.visibility = opacity === 0 ? "hidden" : "visible";
    };

    updateOpacity();
    window.addEventListener("scroll", updateOpacity, { passive: true });
    window.addEventListener("resize", updateOpacity);
    return () => {
      window.removeEventListener("scroll", updateOpacity);
      window.removeEventListener("resize", updateOpacity);
    };
  }, []);

  const scrollToProjects = () => {
    const target = document.querySelector("#projects");
    if (!target) return;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -80 });
    } else {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const names = ["design", "develop", "detail"];
    const cursors = names.map((name) => stage.querySelector(`.hero-cursor--${name}`));
    const paths = names.map((name) => stage.querySelector(`.hero-trail--${name}`));
    const boxes = [...stage.querySelectorAll(".hero-selection")];
    if (cursors.some((cursor) => !cursor) || paths.some((path) => !path) || boxes.length !== 2) return undefined;

    const startedAt = performance.now();
    let frame;

    const placeCursor = (cursor, point, opacity) => {
      cursor.style.left = `${point.x}px`;
      cursor.style.top = `${point.y}px`;
      cursor.style.opacity = opacity;
    };

    const setBox = (box, width, height, opacity, angle, complete) => {
      box.style.width = `${width}px`;
      box.style.height = `${height}px`;
      box.style.opacity = opacity;
      box.style.transform = `rotate(${angle}deg)`;
      box.classList.toggle("is-complete", complete);
    };

    const drawTrail = (path, route, start, stop, time, fadeStart, fadeEnd) => {
      const drawnUntil = Math.min(stop, time - 0.055);
      if (drawnUntil > start) {
        const steps = Math.max(2, Math.ceil((drawnUntil - start) / 0.025));
        const points = Array.from({ length: steps + 1 }, (_, index) => route(mix(start, drawnUntil, index / steps)));
        path.setAttribute("d", `M ${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`);
      } else {
        path.setAttribute("d", "");
      }
      path.style.opacity = time < start ? 0 : 0.85 * (1 - ease(phase(time, fadeStart, fadeEnd)));
    };

    const drawTrails = (now) => {
      const { width, height } = stage.getBoundingClientRect();
      // Let the cursors enter while the letters fill, instead of after the title settles.
      const time = (now - startedAt) / 1000 + 1.3;
      if (width && height) {
        const point = (x, y) => ({ x: x * width, y: y * height });
        const secondAnchor = point(0.81, -0.03);
        const firstSize = { width: 0.26 * width, height: 1.06 * height };
        const firstCorner = point(0.48, 0.99);
        const secondCorner = point(1.015, 1.07);
        const designHome = point(0.46, -0.28);
        const developHome = point(0.93, 0.10);
        const detailHome = point(0.015, 0.72);

        const designApproach = (at) => cubic(
          point(-0.55, -1.25), point(-0.42, -2.45), point(-0.06, -1.72), point(0.28, 0.13),
          ease(phase(at, 1.16, 1.91))
        );
        const designDrag = easeOut(phase(time, 1.91, 2.31));
        const designCorner = point(mix(0.28, 0.48, designDrag), mix(0.13, 0.99, designDrag));
        const designReturn = cubic(
          firstCorner, point(0.64, 0.72), point(0.56, -0.54), designHome,
          ease(phase(time, 2.31, 2.78))
        );

        const detailRoute = (at) => cubic(
          point(-0.4, 2.45), point(-0.48, 1.46), point(-0.16, 0.78), detailHome,
          ease(phase(at, 1.34, 2.38))
        );

        const developApproach = (at) => cubic(
          point(0.72, -0.48), point(0.79, -0.38), point(0.81, -0.02), point(0.85, 0.17),
          ease(phase(at, 2.12, 2.42))
        );
        const developDrag = easeOut(phase(time, 2.42, 2.98));
        const developCorner = cubic(
          point(0.85, 0.17), point(0.92, 0.34), point(1.03, 0.73), secondCorner, developDrag
        );
        const developRoute = (at) => at < 2.42
          ? developApproach(at)
          : cubic(point(0.85, 0.17), point(0.92, 0.34), point(1.03, 0.73), secondCorner, easeOut(phase(at, 2.42, 2.98)));
        const developReturn = cubic(
          secondCorner, point(1.17, 1.20), point(1.08, 0.25), developHome,
          ease(phase(time, 2.98, 3.36))
        );

        const designPosition = time < 1.16 ? designHome
          : time < 1.91 ? designApproach(time)
            : time < 2.31 ? designCorner : designReturn;
        const detailPosition = time < 1.34 ? detailHome
          : detailRoute(time);
        const developPosition = time < 2.12 ? developHome
          : time < 2.42 ? developApproach(time)
            : time < 2.98 ? developCorner : developReturn;

        placeCursor(cursors[0], designPosition, ease(phase(time, 1.16, 1.48)));
        placeCursor(cursors[1], developPosition, ease(phase(time, 2.12, 2.42)));
        placeCursor(cursors[2], detailPosition, ease(phase(time, 1.34, 1.68)));

        const firstVisible = ease(phase(time, 1.91, 2.13));
        const secondVisible = ease(phase(time, 2.42, 2.68));
        setBox(boxes[0], mix(0.06 * width, firstSize.width, designDrag),
          mix(0.20 * height, firstSize.height, designDrag), firstVisible,
          time < 2.31 ? 0 : -6 * ease(phase(time, 2.31, 2.78)), time >= 2.26);
        setBox(boxes[1], Math.max(0.04 * width, developCorner.x - secondAnchor.x),
          Math.max(0.20 * height, developCorner.y - secondAnchor.y), secondVisible,
          0, time >= 2.98);
        drawTrail(paths[0], designApproach, 1.16, 1.91, time, 2.32, 3.15);
        drawTrail(paths[1], developRoute, 2.12, 2.98, time, 2.95, 3.55);
        drawTrail(paths[2], detailRoute, 1.34, 2.38, time, 2.60, 3.42);
      }

      if (time < 4.8) frame = window.requestAnimationFrame(drawTrails);
    };

    drawTrails(startedAt);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main id="top" className="hero-section">
      <div className="hero-content">
        <div className="hero-availability">
          <span className="hero-availability-dot" aria-hidden="true" />
          Available for work
        </div>

        <div ref={stageRef} className="hero-stage">
          <h1 className="hero-title" aria-label={title}>
            {[...title].map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="hero-title-letter"
                data-letter={letter}
                style={{
                  "--letter-delay": `${index * 35}ms`,
                }}
                aria-hidden="true"
              >
                {letter}
              </span>
            ))}
          </h1>
          <div className="hero-effects" aria-hidden="true">
            <svg className="hero-trails">
              <path className="hero-trail hero-trail--design" />
              <path className="hero-trail hero-trail--develop" />
              <path className="hero-trail hero-trail--detail" />
            </svg>
            <div className="hero-selection hero-selection--first"><i /><i /><i /><i /></div>
            <div className="hero-selection hero-selection--last"><i /><i /><i /><i /></div>
            <div className="hero-cursors">
              {collaborators.map((collaborator) => <CursorTag key={collaborator.name} {...collaborator} />)}
            </div>
          </div>
        </div>

        <p className="hero-subheader">
          Specialized in designing and developing responsive web interfaces that balance aesthetics, usability, and performance.
        </p>

        <div className="hero-actions">
          <button type="button" className="hero-action hero-action--primary" onClick={onExploreProjects}>
            See projects <ArrowRight aria-hidden="true" strokeWidth={1.8} />
          </button>
          <a className="hero-action hero-action--secondary" href={`mailto:${contactEmail}`}>
            <Mail aria-hidden="true" strokeWidth={2} /> Contact me
          </a>
        </div>

        <div className="hero-project-carousel" role="group" aria-label="Selected project concepts">
          <div className="hero-project-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="hero-project-group" aria-hidden={copy === 1 ? "true" : undefined}>
                {featuredProjects.map(({ name, Icon }) => (
                  <span key={name} className="hero-project-wordmark">
                    <Icon aria-hidden="true" strokeWidth={2} />
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <button ref={scrollCueRef} type="button" className="hero-scroll-cue" onClick={scrollToProjects}>
        <span className="hero-scroll-cue-content">
          <span>Scroll to explore</span>
          <ArrowDown aria-hidden="true" strokeWidth={1.6} />
        </span>
      </button>
    </main>
  );
}
