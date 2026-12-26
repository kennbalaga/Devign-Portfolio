import { useLayoutEffect, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

const tiltedWords = new Set(["designed", "crafted", "stack", "me", "idea", "make"]);
const selectionTilt = -3 * Math.PI / 180;

function measureSelection(word, tilted) {
  const width = word.offsetWidth;
  const height = word.offsetHeight;
  const fontSize = Number.parseFloat(getComputedStyle(word).fontSize);
  const paddingX = 0.09 * fontSize;
  const paddingY = 0.12 * fontSize;
  const cosine = Math.cos(selectionTilt);
  const sine = Math.sin(selectionTilt);
  const boxWidth = tilted ? width * cosine + height * Math.abs(sine) + paddingX * 2 : width + paddingX * 2;
  const boxHeight = tilted ? width * Math.abs(sine) + height * cosine + paddingY * 2 : height + paddingY * 2;
  const boxLeft = tilted ? width / 2 - boxWidth * cosine / 2 + boxHeight * sine / 2 : -paddingX;
  const boxTop = tilted ? height / 2 - boxWidth * sine / 2 - boxHeight * cosine / 2 : -paddingY;
  return {
    width, height, boxWidth, boxHeight, boxLeft, boxTop,
    topLeft: { x: boxLeft, y: boxTop },
    bottomRight: tilted
      ? { x: boxLeft + boxWidth * cosine - boxHeight * sine, y: boxTop + boxWidth * sine + boxHeight * cosine }
      : { x: width + paddingX, y: height + paddingY },
  };
}

function setTiltedBoxSize(box) {
  const { boxWidth, boxHeight, boxLeft, boxTop } = measureSelection(box.parentElement, true);
  box.style.setProperty("--selection-width", `${boxWidth}px`);
  box.style.setProperty("--selection-height", `${boxHeight}px`);
  box.style.setProperty("--selection-left", `${boxLeft}px`);
  box.style.setProperty("--selection-top", `${boxTop}px`);
}

function curvedTrail(points) {
  if (points.length < 2) return "";
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    path += ` Q ${current.x} ${current.y} ${(current.x + next.x) / 2} ${(current.y + next.y) / 2}`;
  }
  const last = points[points.length - 1];
  return `${path} L ${last.x} ${last.y}`;
}

const clamp = (value) => Math.max(0, Math.min(1, value));
const phase = (time, start, end) => clamp((time - start) / (end - start));
const ease = (value) => value * value * (3 - 2 * value);
const easeOut = (value) => 1 - (1 - value) ** 3;
const mix = (start, end, amount) => start + (end - start) * amount;
const between = (start, end, amount) => ({
  x: mix(start.x, end.x, amount),
  y: mix(start.y, end.y, amount),
});
const cubic = (start, control1, control2, end, amount) => {
  const inverse = 1 - amount;
  return {
    x: inverse ** 3 * start.x + 3 * inverse ** 2 * amount * control1.x + 3 * inverse * amount ** 2 * control2.x + amount ** 3 * end.x,
    y: inverse ** 3 * start.y + 3 * inverse ** 2 * amount * control1.y + 3 * inverse * amount ** 2 * control2.y + amount ** 3 * end.y,
  };
};

export default function SectionHeading({ eyebrow, title, description, firstSelectionIndex = 1, as: Heading = "h2" }) {
  const headingRef = useRef(null);
  const words = title.split(" ");
  const selectedWords = new Set(words.length >= 4 ? [firstSelectionIndex, words.length - 1] : [words.length - 1]);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    const reveal = heading?.closest(".section-heading-reveal");
    if (!reveal) return undefined;

    const tiltedBoxes = [...heading.querySelectorAll(".section-title-selection--tilted")];
    tiltedBoxes.forEach(setTiltedBoxSize);
    const resizeObserver = new ResizeObserver(() => tiltedBoxes.forEach(setTiltedBoxSize));
    tiltedBoxes.forEach((box) => resizeObserver.observe(box.parentElement));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => resizeObserver.disconnect();
    }

    let frame;
    let started = false;
    const startDrawing = () => {
      if (started || !reveal.classList.contains("is-visible")) return;
      started = true;
      const mobile = window.matchMedia("(max-width: 640px)").matches;
      const selections = [...heading.querySelectorAll(".section-title-trail")].map((svg) => {
        const word = svg.parentElement;
        const box = word.querySelector(".section-title-selection");
        const cursor = word.querySelector(".section-title-cursor");
        const develop = cursor.classList.contains("section-title-cursor--develop");
        if (mobile && develop && word.getBoundingClientRect().right > window.innerWidth - 105) {
          cursor.classList.add("section-title-cursor--flip");
        }
        const tilted = box.classList.contains("section-title-selection--tilted");
        const { width, height, boxWidth, boxHeight, boxLeft, boxTop, topLeft, bottomRight } = measureSelection(word, tilted);

        cursor.style.left = "var(--cursor-end-x)";
        cursor.style.top = "var(--cursor-end-y)";
        const home = { x: cursor.offsetLeft, y: cursor.offsetTop };
        const developEntry = mobile
          ? Math.min(120, Math.max(45, window.innerWidth - word.getBoundingClientRect().right - 20))
          : 120;
        const firstWord = word === heading.querySelector(".section-title-word");
        const leftEntry = -Math.min(width * 0.2, Math.max(0, word.getBoundingClientRect().left - 20));
        const origin = develop
          ? { x: width + developEntry, y: height * 0.35 }
          : mobile ? { x: width + 55, y: -height * 2.2 }
            : firstWord ? { x: leftEntry, y: -height * 1.4 }
              : { x: -width * 0.45, y: -height * 1.2 };
        const approach = (amount) => develop
          ? cubic(origin,
            { x: width + developEntry * 0.75, y: height * 0.4 },
            { x: width + developEntry * 0.25, y: height * 1.25 },
            bottomRight, amount)
          : mobile
            ? cubic(origin, { x: width + 80, y: -height * 2.7 }, { x: -width * 0.25, y: -height * 1.15 }, topLeft, amount)
            : firstWord
              ? cubic(origin, { x: leftEntry * 0.65, y: -height * 1.8 }, { x: leftEntry * 0.12, y: -height * 0.5 }, topLeft, amount)
              : cubic(origin, { x: -width * 0.15, y: -height * 1.8 }, { x: -width * 0.35, y: -height * 0.35 }, topLeft, amount);
        const start = develop ? 0.55 : 0.35;
        return {
          path: svg.querySelector("path"), box, cursor,
          label: cursor.querySelector(".section-title-cursor-float > span"),
          develop, tilted, width, height, boxWidth, boxHeight, boxLeft, boxTop, topLeft, bottomRight, home, approach,
          start, approachEnd: start + 0.36, dragEnd: start + 0.82, returnEnd: start + 1.26,
        };
      });
      const startedAt = performance.now();

      const draw = (now) => {
        const time = (now - startedAt) / 1000;
        for (const item of selections) {
          const { start, approachEnd, dragEnd, returnEnd, approach, topLeft, bottomRight, home } = item;
          const approachProgress = ease(phase(time, start, approachEnd));
          const dragProgress = easeOut(phase(time, approachEnd, dragEnd));
          const returnProgress = ease(phase(time, dragEnd, returnEnd));
          const dragStart = item.develop ? bottomRight : topLeft;
          const dragFinish = item.develop ? topLeft : bottomRight;
          const position = time < approachEnd ? approach(approachProgress)
            : time < dragEnd ? between(dragStart, dragFinish, dragProgress)
              : cubic(dragFinish,
                { x: dragFinish.x + item.width * 0.15, y: dragFinish.y + item.height * 0.1 },
                { x: home.x + item.width * 0.12, y: home.y - item.height * 0.25 },
                home, returnProgress);

          item.cursor.style.left = `${position.x}px`;
          item.cursor.style.top = `${position.y}px`;
          item.cursor.style.opacity = String(ease(phase(time, start, start + 0.18)));
          item.label.style.opacity = String(time < approachEnd
            ? 1 - ease(phase(time, approachEnd - 0.12, approachEnd))
            : ease(phase(time, dragEnd + 0.1, returnEnd)));

          const boxWidth = mix(item.develop ? 0 : 10, item.boxWidth, dragProgress);
          const boxHeight = mix(item.develop ? 0 : 10, item.boxHeight, dragProgress);
          item.box.style.width = `${boxWidth}px`;
          item.box.style.height = `${boxHeight}px`;
          if (item.tilted) {
            item.box.style.left = `${item.boxLeft}px`;
            item.box.style.top = `${item.boxTop}px`;
          } else if (item.develop) {
            item.box.style.left = `${bottomRight.x - boxWidth}px`;
            item.box.style.top = `${bottomRight.y - boxHeight}px`;
          }
          item.box.style.opacity = String(ease(phase(time, approachEnd - 0.05, approachEnd + 0.12)));
          item.box.classList.toggle("is-complete", time >= dragEnd - (item.develop ? 0 : 0.05));

          const drawnUntil = Math.min(approachEnd, time - 0.055);
          if (drawnUntil > start) {
            const count = Math.max(3, Math.ceil((drawnUntil - start) / 0.02));
            const points = Array.from({ length: count + 1 }, (_, index) =>
              approach(ease(phase(mix(start, drawnUntil, index / count), start, approachEnd))));
            item.path.setAttribute("d", curvedTrail(points));
          }
          const trailFadeStart = item.develop ? dragEnd - 0.12 : dragEnd + 0.2;
          const trailFadeEnd = item.develop ? dragEnd + 0.08 : returnEnd + 0.55;
          item.path.style.opacity = String(0.85 * (1 - ease(phase(time, trailFadeStart, trailFadeEnd))));

          if (time >= returnEnd) {
            item.cursor.style.left = "var(--cursor-end-x)";
            item.cursor.style.top = "var(--cursor-end-y)";
            item.box.style.width = "";
            item.box.style.height = "";
            item.box.style.left = "";
            item.box.style.top = "";
          }
        }
        if (time < 2.5) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };

    const observer = new MutationObserver(startDrawing);
    observer.observe(reveal, { attributes: true, attributeFilter: ["class"] });
    startDrawing();
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [title, firstSelectionIndex]);

  return (
    <ScrollReveal className="section-heading-reveal">
      <div className={`section-heading-layout ${description ? "section-heading-layout--split" : ""}`}>
        <div className="section-heading-main">
          <p className="section-kicker mb-4">{eyebrow}</p>
          <Heading ref={headingRef} className="section-title" aria-label={title}>
          <span aria-hidden="true">
            {words.map((word, wordIndex) => (
              <span
                key={`${word}-${wordIndex}`}
                className="section-title-word"
              >
                {[...word].map((letter, letterIndex) => (
                  <span
                    key={`${letter}-${letterIndex}`}
                    className="section-title-letter"
                    data-letter={letter}
                    style={{ "--letter-delay": `${wordIndex * 65 + letterIndex * 16}ms` }}
                  >
                    {letter}
                  </span>
                ))}
                {selectedWords.has(wordIndex) && (
                  <>
                    <svg className={`section-title-trail ${wordIndex === words.length - 1 && selectedWords.size > 1 ? "section-title-trail--develop" : "section-title-trail--design"}`} aria-hidden="true">
                      <path />
                    </svg>
                    <span className={`section-title-selection ${wordIndex === words.length - 1 && selectedWords.size > 1 ? "section-title-selection--last" : "section-title-selection--first"} ${tiltedWords.has(word.replace(/[^a-z]/gi, "").toLowerCase()) ? "section-title-selection--tilted" : ""}`}>
                      <i /><i /><i /><i />
                    </span>
                    <span className={`section-title-cursor ${wordIndex === words.length - 1 && selectedWords.size > 1 ? "section-title-cursor--develop" : "section-title-cursor--design"} ${wordIndex === 0 ? "section-title-cursor--first-word" : ""}`}>
                      <span className="section-title-cursor-float">
                        <svg viewBox="0 0 28 32" fill="none" aria-hidden="true">
                          <path d="M2 2 23 14l-9 2-4 11L2 2Z" fill="currentColor" stroke="var(--page)" strokeWidth="2.5" strokeLinejoin="round" />
                        </svg>
                        <span>{wordIndex === words.length - 1 && selectedWords.size > 1 ? "DEVELOP" : "DESIGN"}</span>
                      </span>
                    </span>
                  </>
                )}
              </span>
            ))}
          </span>
          </Heading>
        </div>
        {description && <p className="section-copy section-heading-description">{description}</p>}
      </div>
    </ScrollReveal>
  );
}
