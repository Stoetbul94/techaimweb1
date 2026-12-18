/**
 * Hand-drawn illustration of a connected range:
 * 6 targets → line controller (PLC) → range laptop (Range Management System) → supporter screen.
 * Pure SVG so it stays sharp on every screen and costs nothing to load.
 */
const lanes = [0, 1, 2, 3, 4, 5];
const laneX = (i: number) => 75 + i * 130; // centres across an 800-wide canvas

export default function RangeIllustration() {
  return (
    <figure className="glass overflow-hidden p-3 md:p-5">
      <svg
        viewBox="0 0 860 930"
        className="h-auto w-full"
        role="img"
        aria-labelledby="range-ill-title range-ill-desc"
      >
        <title id="range-ill-title">How a Tech Aim range connects</title>
        <desc id="range-ill-desc">
          Six targets send every shot down a cable to the line controller. The line controller collects them all and passes them to the range laptop,
          which shows everyone&apos;s scores on a big screen for supporters.
        </desc>
        <defs>
          <linearGradient id="ri-wire" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff3d7f" stopOpacity="0.9" />
            <stop offset="1" stopColor="#a80038" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="ri-box" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c1c22" />
            <stop offset="1" stopColor="#0b0b0e" />
          </linearGradient>
          <radialGradient id="ri-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ff3d7f" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ff3d7f" stopOpacity="0" />
          </radialGradient>
          <filter id="ri-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* background grid */}
        <g opacity="0.12" stroke="#ff3d7f" strokeWidth="1">
          {Array.from({ length: 18 }, (_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="930" />
          ))}
          {Array.from({ length: 19 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="860" y2={i * 50} />
          ))}
        </g>

        {/* STEP 1: targets */}
        <text x="30" y="44" fill="#ff3d7f" fontFamily="monospace" fontSize="20" letterSpacing="3">1 · THE TARGETS</text>
        {lanes.map((i) => {
          const cx = laneX(i) + 5;
          return (
            <g key={i}>
              <rect x={cx - 48} y="70" width="96" height="120" rx="10" fill="url(#ri-box)" stroke="#3a3a44" strokeWidth="2" />
              <rect x={cx - 38} y="80" width="76" height="76" rx="6" fill="#f3efe4" />
              {[30, 22, 14, 7].map((r, k) => (
                <circle key={r} cx={cx} cy="118" r={r} fill={k === 1 || k === 2 || k === 3 ? "#111" : "none"} stroke="#111" strokeWidth="1.5" />
              ))}
              <circle cx={cx + 3 - i} cy={116 + (i % 3)} r="4" fill="#ff3d7f">
                <animate attributeName="opacity" values="0;1;1;0" dur="3s" begin={`${i * 0.45}s`} repeatCount="indefinite" />
              </circle>
              <text x={cx} y="180" textAnchor="middle" fill="#e8e8ee" fontFamily="monospace" fontSize="16">LANE {i + 1}</text>
              {/* cable to controller */}
              <path d={`M ${cx} 190 C ${cx} 260, 430 250, 430 320`} fill="none" stroke="url(#ri-wire)" strokeWidth="3" opacity="0.85" />
              <circle r="5" fill="#fff">
                <animateMotion dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={`M ${cx} 190 C ${cx} 260, 430 250, 430 320`} />
              </circle>
            </g>
          );
        })}

        {/* STEP 2: line controller */}
        <ellipse cx="430" cy="370" rx="210" ry="70" fill="url(#ri-glow)" />
        <rect x="270" y="320" width="320" height="100" rx="14" fill="url(#ri-box)" stroke="#ff3d7f" strokeWidth="2.5" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <circle key={k} cx={300 + k * 18} cy="400" r="4" fill="#25D366">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" begin={`${k * 0.2}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <text x="430" y="362" textAnchor="middle" fill="#ffffff" fontFamily="sans-serif" fontWeight="700" fontSize="26">Line controller</text>
        <text x="430" y="392" textAnchor="middle" fill="#bdbdc7" fontFamily="sans-serif" fontSize="17">(PLC) links up to 6 targets</text>
        <text x="30" y="300" fill="#ff3d7f" fontFamily="monospace" fontSize="20" letterSpacing="3">2 · COLLECT</text>

        {/* cable controller -> laptop */}
        <path id="ri-c2" d="M 430 420 C 430 500, 230 480, 230 560" fill="none" stroke="url(#ri-wire)" strokeWidth="4" />
        <circle r="6" fill="#fff">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M 430 420 C 430 500, 230 480, 230 560" />
        </circle>

        {/* STEP 3: laptop */}
        <text x="30" y="530" fill="#ff3d7f" fontFamily="monospace" fontSize="20" letterSpacing="3">3 · CONTROL</text>
        <g>
          <rect x="90" y="560" width="280" height="170" rx="10" fill="#0b0b0e" stroke="#ff3d7f" strokeWidth="2.5" />
          <rect x="104" y="574" width="252" height="142" rx="4" fill="#15151b" />
          <text x="116" y="600" fill="#ff3d7f" fontFamily="monospace" fontSize="13">RANGE MANAGEMENT</text>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <g key={k}>
              <rect x={116 + (k % 3) * 80} y={612 + Math.floor(k / 3) * 50} width="70" height="42" rx="4" fill="#1f1f27" stroke="#33333d" />
              <circle cx={136 + (k % 3) * 80} cy={633 + Math.floor(k / 3) * 50} r="9" fill="none" stroke="#e8e8ee" strokeWidth="1.5" />
              <text x={152 + (k % 3) * 80} y={638 + Math.floor(k / 3) * 50} fill="#e8e8ee" fontFamily="monospace" fontSize="12">L{k + 1}</text>
            </g>
          ))}
          <path d="M 70 730 L 390 730 L 410 752 L 50 752 Z" fill="#1c1c22" stroke="#3a3a44" strokeWidth="2" />
          <text x="230" y="790" textAnchor="middle" fill="#ffffff" fontFamily="sans-serif" fontWeight="700" fontSize="24">Range laptop</text>
          <text x="230" y="818" textAnchor="middle" fill="#bdbdc7" fontFamily="sans-serif" fontSize="17">names, start / stop, results</text>
        </g>

        {/* laptop -> screen */}
        <path d="M 372 645 L 478 645" fill="none" stroke="#ff3d7f" strokeWidth="4" strokeDasharray="10 8">
          <animate attributeName="stroke-dashoffset" values="36;0" dur="1s" repeatCount="indefinite" />
        </path>

        {/* STEP 4: supporter screen */}
        <text x="480" y="530" fill="#ff3d7f" fontFamily="monospace" fontSize="20" letterSpacing="3">4 · SHOW</text>
        <g>
          <rect x="480" y="560" width="350" height="215" rx="12" fill="#0b0b0e" stroke="#e8e8ee" strokeWidth="2.5" />
          <rect x="494" y="574" width="322" height="187" rx="4" fill="#15151b" />
          <text x="510" y="600" fill="#ff3d7f" fontFamily="monospace" fontSize="14">LIVE LEADERBOARD</text>
          {[
            ["1", "Lane 3", "312.4"],
            ["2", "Lane 1", "309.8"],
            ["3", "Lane 6", "307.1"],
            ["4", "Lane 2", "305.5"],
            ["5", "Lane 5", "301.9"],
          ].map(([pos, lane, score], k) => (
            <g key={lane}>
              <rect x="506" y={612 + k * 29} width="298" height="24" rx="3" fill={k === 0 ? "#a80038" : "#1f1f27"} />
              <text x="518" y={629 + k * 29} fill="#fff" fontFamily="monospace" fontSize="14">{pos}</text>
              <text x="548" y={629 + k * 29} fill="#e8e8ee" fontFamily="sans-serif" fontSize="14">{lane}</text>
              <text x="792" y={629 + k * 29} textAnchor="end" fill="#fff" fontFamily="monospace" fontSize="14">{score}</text>
            </g>
          ))}
          <rect x="630" y="775" width="50" height="22" fill="#1c1c22" />
          <rect x="595" y="797" width="120" height="8" rx="4" fill="#3a3a44" />
          <text x="655" y="840" textAnchor="middle" fill="#ffffff" fontFamily="sans-serif" fontWeight="700" fontSize="24">Supporter screen</text>
          <text x="655" y="868" textAnchor="middle" fill="#bdbdc7" fontFamily="sans-serif" fontSize="17">everyone sees the scores</text>
        </g>

        <text x="430" y="912" textAnchor="middle" fill="#7a7a86" fontFamily="monospace" fontSize="14">Illustration · scores are examples</text>
      </svg>
    </figure>
  );
}
