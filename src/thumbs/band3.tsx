import { ACCENT, ACCENT_SOFT, Axes, FILL_SOFT, GRID, INK, INK_SOFT, f, wave01, type ThumbRenderer } from './shared'

export const band3Thumbs: Record<string, ThumbRenderer> = {
// ==================== 80～100 分 ====================

  // 指数对数比大小（0 与 1 分界线）：三柱随参数 t 升降并依次跨过虚线分界 1
  expBridge: (sec) => {
    const p = wave01(sec, 4.6, 0.55)
    const ys = [46 - p * 32, 50 - p * 26, 54 - p * 38]
    return (
      <>
        <line x1="12" y1="34" x2="76" y2="34" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="3.5 2" />
        {ys.map((y, i) => {
          const x = 22 + i * 20
          const above = y < 34
          return (
            <g key={i}>
              <rect
                x={x - 6}
                y={f(Math.min(y, 34))}
                width="12"
                height={f(Math.max(3, Math.abs(34 - y)))}
                rx="2.5"
                fill={above ? FILL_SOFT : ACCENT_SOFT}
                stroke={above ? INK : ACCENT}
                strokeWidth="1.3"
              />
              <circle cx={x} cy={f(y)} r="2.6" fill={above ? INK : ACCENT} />
            </g>
          )
        })}
      </>
    )
  },

  // 空间向量法向量：平面内两相交基向量稳固，琥珀法向量 n 垂直平面上下呼吸伸展
  vecNormal: (sec) => {
    const h = sec < 0 ? 27 : 19 + 12 * wave01(sec, 4.4)
    const ox = 44, oy = 42
    return (
      <>
        <polygon points="14,48 56,54 76,38 34,32" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.4" strokeLinejoin="round" />
        <line x1={ox} y1={oy} x2="62" y2="44" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2="31" y2="36" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={ox} y2={f(oy - h)} stroke={ACCENT} strokeWidth="2.3" strokeLinecap="round" />
        <polyline points={`${ox - 3},${f(oy - h + 4)} ${ox},${f(oy - h)} ${ox + 3},${f(oy - h + 4)}`} stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${ox},${oy - 6} ${ox + 6},${oy - 6} ${ox + 6},${oy}`} stroke={INK_SOFT} strokeWidth="1.3" />
      </>
    )
  },

  // 空间距离（作垂线找射影）：空间点 D 向平面作垂线 DH 与斜线 DE，45° 线面角高亮呼吸
  distance: (sec) => {
    const p = wave01(sec, 4.4, 0.7)
    const dx = 32, dy = 16
    const hx = 32, hy = 42
    const ex = 62, ey = 46
    return (
      <>
        <polygon points="14,46 60,54 76,38 30,30" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={`${dx},${dy} ${hx},${hy} ${ex},${ey}`} fill={ACCENT_SOFT} fillOpacity={f(0.35 + 0.45 * p)} />
        <line x1={dx} y1={dy} x2={ex} y2={ey} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <line x1={hx} y1={hy} x2={ex} y2={ey} stroke={INK_SOFT} strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1={dx} y1={dy} x2={hx} y2={hy} stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
        <polyline points={`${hx},${hy - 6} ${hx + 6},${hy - 5} ${hx + 6},${hy + 1}`} stroke={ACCENT} strokeWidth="1.3" />
        <circle cx={dx} cy={dy} r="2.8" fill={ACCENT} />
      </>
    )
  },

  // 韦达定理弦长与中点：动弦 AB 沿椭圆平行滑移，琥珀中点 M 轨迹连成中点弦
  vietaChord: (sec) => {
    const rx = 27, ry = 16, ox = 44, oy = 34, m = -0.38
    const bVal = sec < 0 ? -4 : -10 + 20 * wave01(sec, 4.6)
    const A = 1 / (rx * rx) + (m * m) / (ry * ry)
    const B = (2 * m * bVal) / (ry * ry)
    const C = (bVal * bVal) / (ry * ry) - 1
    const sq = Math.sqrt(Math.max(0.01, B * B - 4 * A * C))
    const x1 = ox + (-B - sq) / (2 * A), y1 = oy + m * (x1 - ox) + bVal
    const x2 = ox + (-B + sq) / (2 * A), y2 = oy + m * (x2 - ox) + bVal
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <ellipse cx={ox} cy={oy} rx={rx} ry={ry} stroke={INK} strokeWidth="1.8" />
        <line x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx={f(x1)} cy={f(y1)} r="2.4" fill={INK} />
        <circle cx={f(x2)} cy={f(y2)} r="2.4" fill={INK} />
        <circle cx={f(mx)} cy={f(my)} r="3.2" fill={ACCENT} />
      </>
    )
  },

  // 和差角公式：单位圆固定 α 射线，琥珀 β 射线关于横轴上下镜像翻转成 −β
  addition: (sec) => {
    const ox = 44, oy = 34, r = 19
    const a = 0.78
    const b = sec < 0 ? -0.52 : Math.sin((sec * Math.PI * 2) / 4.4) * 0.65
    const ax = ox + r * Math.cos(a), ay = oy - r * Math.sin(a)
    const bx = ox + r * Math.cos(b), by = oy - r * Math.sin(b)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <circle cx={ox} cy={oy} r={r} stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1={ox} y1={oy} x2={f(ax)} y2={f(ay)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={f(bx)} y2={f(by)} stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(ax)} cy={f(ay)} r="2.6" fill={INK} />
        <circle cx={f(bx)} cy={f(by)} r="2.8" fill={ACCENT} />
      </>
    )
  },

  // 正弦定理与面积：外接圆半径 R 缩放，内接三角形保持三内角不变同步缩放
  area: (sec) => {
    const r = sec < 0 ? 19 : 13 + 9 * wave01(sec, 4.6)
    const ox = 44, oy = 34
    const pt = (ang: number): [number, number] => [ox + r * Math.cos(ang), oy - r * Math.sin(ang)]
    const A = pt(1.72), B = pt(3.65), C = pt(-0.32)
    return (
      <>
        <circle cx={ox} cy={oy} r={f(r)} stroke={INK_SOFT} strokeWidth="1.3" strokeDasharray="3 2" />
        <polygon
          points={`${f(A[0])},${f(A[1])} ${f(B[0])},${f(B[1])} ${f(C[0])},${f(C[1])}`}
          fill={FILL_SOFT}
          fillOpacity="0.85"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <line x1={ox} y1={oy} x2={f(A[0])} y2={f(A[1])} stroke={ACCENT} strokeWidth="1.6" />
        <circle cx={ox} cy={oy} r="2.4" fill={ACCENT} />
      </>
    )
  },

  // 正弦图像对称性筛相位：波形平移，左右对称两点等高瞬间琥珀点亮
  even: (sec) => {
    const phi = sec < 0 ? -Math.PI / 2 : -Math.PI / 2 + Math.sin((sec * Math.PI * 2) / 4.8) * 1.15
    const yAt = (dx: number) => 34 - 14 * Math.sin(dx * 0.11 + phi)
    const pts = Array.from({ length: 28 }, (_, i) => {
      const x = 12 + (i / 27) * 64
      return `${f(x)},${f(yAt(x - 44))}`
    }).join(' ')
    const ly = yAt(-16), ry = yAt(16)
    const sym = Math.abs(ly - ry) < 2.2
    return (
      <>
        <Axes ox={44} oy={34} />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1={f(ly)} x2="60" y2={f(ry)} stroke={sym ? ACCENT : GRID} strokeWidth="1.3" strokeDasharray="3 2" />
        <circle cx="28" cy={f(ly)} r="2.9" fill={sym ? ACCENT : INK} />
        <circle cx="60" cy={f(ry)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 尾概率“还没停” P(X>k)：递减生存条，琥珀门限线向右切出剩余尾部
  tail: (sec) => {
    const cut = sec < 0 ? 2 : Math.floor((sec * 1.1) % 4)
    const ws = [58, 39, 26, 17]
    return (
      <>
        {ws.map((w, i) => (
          <rect
            key={i}
            x="16"
            y={12 + i * 11.5}
            width={w}
            height="7.5"
            rx="2.5"
            fill={i === cut ? ACCENT : i < cut ? FILL_SOFT : '#e7efe9'}
            stroke={i === cut ? ACCENT : INK_SOFT}
            strokeWidth="1.1"
          />
        ))}
      </>
    )
  },

  // 复合函数同增异减：左内层上升、右外层联动追踪，琥珀水平传值线连接两图
  compFunc: (sec) => {
    const t = sec < 0 ? 0.65 : 0.15 + 0.72 * wave01(sec, 4.6)
    const lx = 14 + t * 24, ly = 48 - t * 28
    const rx = 50 + t * 24, ry = 18 + t * 28
    return (
      <>
        <line x1="12" y1="50" x2="40" y2="50" stroke={GRID} strokeWidth="1.1" />
        <line x1="48" y1="50" x2="76" y2="50" stroke={GRID} strokeWidth="1.1" />
        <line x1="14" y1="48" x2="38" y2="20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="50" y1="18" x2="74" y2="46" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(lx)} y1={f(ly)} x2={f(rx)} y2={f(ry)} stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
        <circle cx={f(lx)} cy={f(ly)} r="2.9" fill={INK} />
        <circle cx={f(rx)} cy={f(ry)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 两曲线公切线：双曲线（指数 + 对数）间的琥珀公切线轻微校准贴合两切点
  commonTan: (sec) => {
    const tilt = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.6) * 4.5
    return (
      <>
        <Axes ox={24} oy={48} />
        <path d="M16 44 C26 42, 34 32, 42 12" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <path d="M40 54 C46 38, 56 30, 74 26" stroke={INK_SOFT} strokeWidth="1.9" strokeLinecap="round" />
        <line x1="18" y1={f(48 - tilt)} x2="72" y2={f(18 + tilt)} stroke={ACCENT} strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="34" cy="31" r="2.7" fill={ACCENT} />
        <circle cx="56" cy="31" r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 分段函数单调性：左支在 x=0 处上下微移，观察接缝是否向下跳变
  piece: (sec) => {
    const gap = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.6) * 9
    const ly = 34 + gap
    const ok = ly >= 33.5
    return (
      <>
        <Axes ox={44} oy={50} />
        <line x1="44" y1="10" x2="44" y2="54" stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <path d={`M14 ${f(ly + 14)} Q30 ${f(ly + 2)} 44 ${f(ly)}`} stroke={ok ? INK : ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M44 34 Q58 24 74 14" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="44" cy={f(ly)} r="2.8" fill="#ffffff" stroke={ok ? INK : ACCENT} strokeWidth="1.8" />
        <circle cx="44" cy="34" r="2.8" fill={INK} />
      </>
    )
  },

  // 导数极值转折：动点沿三次曲线越过峰顶与谷底，切线在转折点变水平
  turn: (sec) => {
    const t = sec < 0 ? 0.25 : (sec % 4.8) / 4.8
    const u = -1.35 + t * 2.7
    const x = 44 + u * 20
    const y = 33 - (u * u * u - 2.1 * u) * 7.5
    const dyDx = (-(3 * u * u - 2.1) * 7.5) / 20
    const flat = Math.abs(dyDx) < 0.18
    const pts = Array.from({ length: 30 }, (_, i) => {
      const uu = -1.35 + (i / 29) * 2.7
      return `${f(44 + uu * 20)},${f(33 - (uu * uu * uu - 2.1 * uu) * 7.5)}`
    }).join(' ')
    return (
      <>
        <Axes ox={16} oy={50} />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(x - 11)} y1={f(y - dyDx * 11)} x2={f(x + 11)} y2={f(y + dyDx * 11)} stroke={ACCENT} strokeWidth={flat ? '2.2' : '1.6'} />
        <circle cx={f(x)} cy={f(y)} r="3.1" fill={ACCENT} />
      </>
    )
  },

  // 换元法图像对照：y=2^x 的高度映射为二次函数横坐标 t
  graphs: (sec) => {
    const p = sec < 0 ? 0.6 : 0.2 + 0.65 * wave01(sec, 4.6)
    const lx = 14 + p * 22, ly = 48 - 28 * p * p
    const rx = 50 + p * 24, ry = 46 - 24 * Math.pow(p - 0.5, 2) * 3.2
    return (
      <>
        <line x1="12" y1="50" x2="39" y2="50" stroke={GRID} strokeWidth="1.1" />
        <line x1="48" y1="50" x2="76" y2="50" stroke={GRID} strokeWidth="1.1" />
        <path d="M14 48 Q26 46 36 16" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <path d="M50 18 Q62 56 74 18" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <circle cx={f(lx)} cy={f(ly)} r="2.8" fill={ACCENT} />
        <circle cx={f(rx)} cy={f(ry)} r="2.8" fill={ACCENT} />
      </>
    )
  },
}
