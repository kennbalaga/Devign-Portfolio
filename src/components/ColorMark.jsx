export default function ColorMark({ className = "", showCursor = false, sceneRef }) {
  return (
    <span ref={sceneRef} className={`devign-loader__scene ${className}`.trim()} aria-hidden="true">
      <span className="devign-loader__tiles">
        <span className="devign-loader__tile devign-loader__tile--blue"><span className="devign-loader__tile-face" /></span>
        <span className="devign-loader__tile devign-loader__tile--purple"><span className="devign-loader__tile-face" /></span>
        <span className="devign-loader__tile devign-loader__tile--pink"><span className="devign-loader__tile-face" /></span>
        <span className="devign-loader__tile devign-loader__tile--green"><span className="devign-loader__tile-face" /></span>
      </span>
      <span className="devign-loader__selection">
        <i /><i /><i /><i />
      </span>
      {showCursor && (
        <span className="devign-loader__cursor">
          <svg viewBox="0 0 28 32" fill="none">
            <path d="M2 2 23 14l-9 2-4 11L2 2Z" fill="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </span>
  );
}
