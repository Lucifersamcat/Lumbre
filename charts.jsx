// Charts — sparkline, area, bar

function Sparkline({ points, width = 100, height = 28, color = 'var(--ember)', fill = true, smooth = true }) {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points), max = Math.max(...points);
  const span = max - min || 1;
  const pad = 1.5;
  const stepX = (width - pad * 2) / (points.length - 1);
  const coords = points.map((v, i) => [pad + i * stepX, pad + (1 - (v - min) / span) * (height - pad * 2)]);

  let d = '';
  if (smooth) {
    d = coords.reduce((acc, [x, y], i, arr) => {
      if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      const [px, py] = arr[i - 1];
      const cx = (px + x) / 2;
      return `${acc} Q ${cx.toFixed(1)} ${py.toFixed(1)} ${cx.toFixed(1)} ${((py + y) / 2).toFixed(1)} T ${x.toFixed(1)} ${y.toFixed(1)}`;
    }, '');
  } else {
    d = coords.map(([x, y], i) => (i ? `L ${x.toFixed(1)} ${y.toFixed(1)}` : `M ${x.toFixed(1)} ${y.toFixed(1)}`)).join(' ');
  }

  const gid = React.useId();
  return (
    <svg className="spark" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: '100%', height }}>
      {fill && (
        <>
          <defs>
            <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.2"/>
              <stop offset="100%" stopColor={color} stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={`${d} L ${(width - pad).toFixed(1)} ${(height - pad).toFixed(1)} L ${pad.toFixed(1)} ${(height - pad).toFixed(1)} Z`} fill={`url(#${gid})`} />
        </>
      )}
      <path d={d} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Bar/area chart — daily flow: ingresos vs egresos
function FlowChart({ data, height = 220 }) {
  // data: [{ day, in, out }]
  const w = 760;
  const h = height;
  const padL = 36, padR = 12, padT = 12, padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const maxIn = Math.max(...data.map(d => d.in));
  const maxOut = Math.max(...data.map(d => d.out));
  const max = Math.max(maxIn, maxOut) * 1.2 || 1;

  const stepX = innerW / data.length;
  const barW = Math.min(18, stepX * 0.4);

  // gridlines
  const yTicks = 4;
  const gridY = Array.from({ length: yTicks + 1 }, (_, i) => i / yTicks);

  // net area path
  const netPoints = data.map((d, i) => {
    const x = padL + i * stepX + stepX / 2;
    const net = d.in - d.out;
    const y = padT + innerH * (1 - net / max);
    return [x, y];
  });
  const netPath = netPoints.map(([x, y], i) => (i ? `L ${x} ${y}` : `M ${x} ${y}`)).join(' ');

  const baselineY = padT + innerH; // (in - out can be negative, but we'll keep simple)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height }} preserveAspectRatio="none">
      {/* gridlines */}
      <g className="chart-grid">
        {gridY.map((t, i) => {
          const y = padT + innerH * t;
          return <line key={i} x1={padL} x2={w - padR} y1={y} y2={y} />;
        })}
      </g>
      {/* y labels */}
      <g className="chart-axis">
        {gridY.map((t, i) => {
          const y = padT + innerH * t;
          const val = Math.round(max * (1 - t) / 1000);
          return <text key={i} x={padL - 6} y={y + 3} textAnchor="end">{val}k</text>;
        })}
      </g>
      {/* bars */}
      {data.map((d, i) => {
        const xCenter = padL + i * stepX + stepX / 2;
        const inH = (d.in / max) * innerH;
        const outH = (d.out / max) * innerH;
        return (
          <g key={i}>
            <rect
              x={xCenter - barW - 1.5}
              y={padT + innerH - inH}
              width={barW}
              height={inH}
              rx="2"
              fill="var(--good)"
              opacity="0.85"
            />
            <rect
              x={xCenter + 1.5}
              y={padT + innerH - outH}
              width={barW}
              height={outH}
              rx="2"
              fill="var(--bad)"
              opacity="0.6"
            />
          </g>
        );
      })}
      {/* x labels (every 3rd) */}
      <g className="chart-axis">
        {data.map((d, i) => {
          if (i % 3 !== 0 && i !== data.length - 1) return null;
          const xCenter = padL + i * stepX + stepX / 2;
          return <text key={i} x={xCenter} y={h - 10} textAnchor="middle">{d.day}</text>;
        })}
      </g>
      {/* net line on top */}
      <path d={netPath} fill="none" stroke="var(--ember)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {netPoints.map(([x, y], i) => (
        i === netPoints.length - 1 ? (
          <g key={i}>
            <circle cx={x} cy={y} r="3.5" fill="var(--ember)" />
            <circle cx={x} cy={y} r="6" fill="var(--ember)" opacity="0.2" />
          </g>
        ) : null
      ))}
    </svg>
  );
}

// generate 30-day mock data
function genFlowData() {
  const out = [];
  const start = new Date(2026, 3, 16); // 16 abr
  for (let i = 0; i < 30; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const dayLabel = `${d.getDate()}/${d.getMonth() + 1}`;
    const seed = (i * 9301 + 49297) % 233280 / 233280;
    const seed2 = (i * 13373 + 7919) % 233280 / 233280;
    const baseIn = i % 7 === 1 ? 4500 + seed * 3000 : 200 + seed * 1500;
    const baseOut = i % 7 === 5 ? 1200 + seed2 * 1500 : 200 + seed2 * 900;
    out.push({ day: dayLabel, in: Math.round(baseIn), out: Math.round(baseOut) });
  }
  return out;
}

Object.assign(window, { Sparkline, FlowChart, genFlowData });
