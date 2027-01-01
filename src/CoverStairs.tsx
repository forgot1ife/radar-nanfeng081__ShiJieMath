export function CoverStairs({ litSteps, allDone }: { litSteps: number; allDone: boolean }) {
  const steps = [
    { riser: 'M18,95 L50,95 L50,104 L18,104 Z', tread: 'M18,95 L27,88 L59,88 L50,95 Z', edge: 'M18,95 L50,95 L59,88' },
    { riser: 'M48,84 L79,84 L79,104 L48,104 Z', tread: 'M48,84 L57,77 L88,77 L79,84 Z', edge: 'M48,84 L79,84 L88,77' },
    { riser: 'M77,73 L107,73 L107,104 L77,104 Z', tread: 'M77,73 L86,66 L116,66 L107,73 Z', edge: 'M77,73 L107,73 L116,66' },
    { riser: 'M105,62 L134,62 L134,104 L105,104 Z', tread: 'M105,62 L114,55 L143,55 L134,62 Z', edge: 'M105,62 L134,62 L143,55' },
    { riser: 'M132,51 L172,51 L172,104 L132,104 Z', tread: 'M132,51 L141,44 L181,44 L172,51 Z', edge: 'M132,51 L172,51 L181,44' },
  ]
  const starOpacity = allDone ? 0.98 : 0.46 + litSteps * 0.1
  return (
    <svg className="cover-stairs" viewBox="0 0 196 104" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="shijie-star-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f7df94" stopOpacity={allDone ? '0.52' : '0.26'} />
          <stop offset="100%" stopColor="#f7df94" stopOpacity="0" />
        </radialGradient>
      </defs>
      {steps.map((s, idx) => {
        const lit = idx < litSteps
        return (
          <g key={idx} className={'cover-step' + (lit ? ' is-lit' : '')} data-step={idx + 1}>
            <path d={s.riser} fill={lit ? 'rgba(246,220,141,0.18)' : 'rgba(150,210,190,0.08)'} />
            <path d={s.tread} fill={lit ? 'rgba(246,220,141,0.38)' : 'rgba(196,234,220,0.15)'} />
            <path
              d={s.edge}
              fill="none"
              stroke={lit ? 'rgba(255,245,210,0.68)' : 'rgba(210,242,230,0.24)'}
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )
      })}
      <path d="M172,51 L181,44 L181,104 L172,104 Z" fill="rgba(8,40,32,0.18)" />
      <circle cx="158" cy="24" r={allDone ? '17' : '13'} fill="url(#shijie-star-halo)" />
      <path
        className={'cover-star' + (allDone ? ' is-lit' : '')}
        d="M158 14.5 L160.5 20.1 L166.6 20.8 L162.0 24.9 L163.3 30.9 L158 27.9 L152.7 30.9 L154.0 24.9 L149.4 20.8 L155.5 20.1 Z"
        fill="#f7df94"
        fillOpacity={starOpacity.toFixed(2)}
        stroke="rgba(255,246,214,0.82)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}
