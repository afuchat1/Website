import styles from './ConceptDiagram.module.css';

function wrapLabel(label: string, maxLineLength = 18) {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxLineLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

export default function ConceptDiagram({ title, steps }: { title: string; steps: string[] }) {
  const nodes = steps.slice(0, 5);
  if (nodes.length < 2) return null;

  const nodeWidth = 150;
  const nodeHeight = 76;
  const gap = 24;
  const totalWidth = nodes.length * nodeWidth + (nodes.length - 1) * gap;
  const startX = (860 - totalWidth) / 2;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <span>{title}</span>
        <span>CONCEPTUAL FLOW</span>
      </figcaption>
      <div className={styles.canvas}>
        <svg
          viewBox="0 0 860 150"
          role="img"
          aria-label={`${title}: ${nodes.join(' then ')}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <marker id="docs-flow-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M1 1 L6 4 L1 7" fill="none" stroke="#1f95ff" strokeWidth="1.4" />
            </marker>
          </defs>
          {nodes.slice(0, -1).map((_, index) => {
            const x = startX + index * (nodeWidth + gap);
            return (
              <line
                key={`connector-${index}`}
                x1={x + nodeWidth + 3}
                y1="78"
                x2={x + nodeWidth + gap - 5}
                y2="78"
                stroke="#1f95ff"
                strokeOpacity=".68"
                strokeWidth="1.5"
                markerEnd="url(#docs-flow-arrow)"
              />
            );
          })}
          {nodes.map((label, index) => {
            const x = startX + index * (nodeWidth + gap);
            const lines = wrapLabel(label);
            const firstLineY = 76 - ((lines.length - 1) * 10) / 2;
            return (
              <g key={`${label}-${index}`}>
                <rect
                  x={x}
                  y="40"
                  width={nodeWidth}
                  height={nodeHeight}
                  fill="#0b1932"
                  stroke={index === 0 ? '#1f95ff' : '#31435f'}
                  strokeOpacity={index === 0 ? '.62' : '.9'}
                  rx="3"
                />
                <circle cx={x + 14} cy="52" r="3" fill={index === 0 ? '#1f95ff' : '#6c63ff'} />
                <text
                  x={x + nodeWidth / 2}
                  y={firstLineY}
                  textAnchor="middle"
                  fill="#d9e4f2"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {lines.map((line, lineIndex) => (
                    <tspan key={lineIndex} x={x + nodeWidth / 2} dy={lineIndex === 0 ? 0 : 15}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
          <text x="18" y="18" fill="#7487a2" fontSize="8" fontFamily="ui-monospace, monospace" letterSpacing="1.2">
            ILLUSTRATIVE SYSTEM RELATIONSHIPS · NOT A DEPLOYED TOPOLOGY
          </text>
        </svg>
      </div>
      <p className={styles.note}>Conceptual only. Service boundaries and integrations are not confirmed.</p>
    </figure>
  );
}
