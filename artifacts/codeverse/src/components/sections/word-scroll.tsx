import { useLang } from "@/context/language";

const wordsEn = [
  "websites.",
  "iOS apps.",
  "Android apps.",
  "platforms.",
  "web applications.",
  "interfaces.",
  "design systems.",
  "API platforms.",
  "backend services.",
  "distributed systems.",
  "data architectures.",
  "automation pipelines.",
  "infrastructure.",
  "developer tooling.",
  "scalable software.",
];

const wordsAr = [
  "مواقع ويب.",
  "تطبيقات iOS.",
  "تطبيقات أندرويد.",
  "منصات.",
  "تطبيقات ويب.",
  "واجهات مستخدم.",
  "أنظمة تصميم.",
  "منصات API.",
  "خدمات خلفية.",
  "أنظمة موزعة.",
  "بنى تحتية بيانات.",
  "أنظمة أتمتة.",
  "بنية تحتية.",
  "أدوات تطوير.",
  "برمجيات قابلة للتوسع.",
];

export const WordScroll = () => {
  const { isAr } = useLang();
  const words = isAr ? wordsAr : wordsEn;
  const count = words.length;

  return (
    <section
      className="word-scroll-section"
      style={{
        background: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        .word-scroll-section {
          --start: 25;
          --end: 100;
          --lightness: 55%;
          --base-chroma: 0.25;
          --count: ${count};
          font-family: inherit;
        }
        .ws-container {
          height: 100vh;
          overflow-y: auto;
          scroll-snap-type: y proximity;
          scrollbar-width: none;
        }
        .ws-container::-webkit-scrollbar { display: none; }
        .ws-inner {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          line-height: 1.25;
          padding: 0 2rem;
          gap: 0.4em;
        }
        .ws-label {
          position: sticky;
          top: calc(50vh - 0.7lh);
          margin: 0;
          font-size: clamp(2rem, 5vw, 4.5rem);
          font-weight: 200;
          height: fit-content;
          color: #1a1a2e;
          letter-spacing: -0.02em;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .ws-list {
          font-weight: 300;
          font-size: clamp(2rem, 5vw, 4.5rem);
          letter-spacing: -0.02em;
          list-style: none;
          margin: 0;
          padding-top: calc(50vh - 0.7lh);
          padding-bottom: calc(50vh - 0.7lh);
          padding-left: 0;
          --step: calc((var(--end) - var(--start)) / (${count} - 1));
        }
        .ws-list li {
          scroll-snap-align: center;
          color: oklch(var(--lightness) var(--base-chroma) calc(var(--start) * 1deg + var(--step) * var(--i) * 1deg));
          transition: opacity 0.2s;
          opacity: 0.25;
          white-space: nowrap;
        }
        @supports (animation-timeline: scroll()) {
          .ws-list li {
            animation: ws-brighten linear both;
            animation-range: cover calc(50% - 1.5lh) calc(50% + 1.5lh);
            animation-timeline: view();
          }
          @keyframes ws-brighten {
            0%   { opacity: 0.2; filter: none; }
            50%  { opacity: 1;   filter: brightness(1.15); }
            100% { opacity: 0.2; filter: none; }
          }
          .ws-list li:first-child { animation: none; opacity: 1; }
          .ws-list li:last-child  { animation: none; opacity: 0.85; }
        }
        .ws-spacer { height: 20vh; }
      `}</style>

      <div className="ws-spacer" />
      <div className="ws-container">
        <div className="ws-inner">
          <h2 className="ws-label">
            {isAr ? "أبني\u00A0" : "I build\u00A0"}
          </h2>
          <ul className="ws-list">
            {words.map((word, i) => (
              <li key={i} style={{ "--i": i } as React.CSSProperties}>
                {word}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ws-spacer" />
    </section>
  );
};
