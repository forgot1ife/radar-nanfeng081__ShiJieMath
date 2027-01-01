import { ACCENT, ACCENT_SOFT, Axes, FILL_SOFT, GRID, INK, INK_SOFT, f, wave01, type ThumbRenderer } from './shared'

export const band2Thumbs: Record<string, ThumbRenderer> = {
// ==================== 60～80 分 ====================

  // 指数与对数单调性：关于 y=x 对称的指数曲线与对数曲线随底数 a 同步起伏，锚定 (0,1) 与 (1,0)
  expMono: (sec) => {
    const p = wave01(sec, 4.8, 0.72)
    // p 在 0..1 切换：a>1 递增 ↔ 0<a<1 递减
    const topRightY = 12 + (1 - p) * 28
    const topLeftY = 42 - (1 - p) * 28
    return (
      <>
        <Axes ox={32} oy={42} />
        <line x1="14" y1="56" x2="66" y2="10" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
        <path d={`M14 ${f(topLeftY)} Q32 34 64 ${f(topRightY)}`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d={`M38 ${f(56 - (1 - p) * 34)} Q42 36 74 ${f(18 + (1 - p) * 30)}`} stroke={INK_SOFT} strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="32" cy="34" r="2.8" fill={ACCENT} />
        <circle cx="42" cy="42" r="2.6" fill={INK} />
      </>
    )
  },

  // 对数运算律：两段指数标尺合二为一，直观演示 log(M·N)=log M + log N
  logOps: (sec) => {
    const p = wave01(sec, 4.2, 0.6)
    const w1 = 20 + p * 8
    const w2 = 24 - p * 6
    return (
      <>
        <line x1="14" y1="26" x2="74" y2="26" stroke={GRID} strokeWidth="1.2" />
        <line x1="14" y1="45" x2="74" y2="45" stroke={GRID} strokeWidth="1.2" />
        <rect x="16" y="18" width={f(w1)} height="10" rx="3" fill={FILL_SOFT} stroke={INK} strokeWidth="1.4" />
        <rect x={f(20 + w1)} y="18" width={f(w2)} height="10" rx="3" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.4" />
        <rect x="16" y="37" width={f(w1 + w2)} height="10" rx="3" fill={INK} fillOpacity="0.18" stroke={INK} strokeWidth="1.6" />
        <line x1={f(16 + w1)} y1="37" x2={f(16 + w1)} y2="47" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="2 1.5" />
      </>
    )
  },

  // 基本不等式（对勾函数 x + 1/x）：琥珀动点滑过最低点 (1,2) 时，下界横线亮起
  amgm: (sec) => {
    const u = sec < 0 ? 1.0 : 0.45 + 1.55 * wave01(sec, 4.6)
    const x = 18 + u * 26
    const y = 52 - (u + 1 / u) * 11.5
    const atMin = Math.abs(u - 1) < 0.16
    const pts = Array.from({ length: 28 }, (_, i) => {
      const uu = 0.42 + (i / 27) * 1.75
      return `${f(18 + uu * 26)},${f(52 - (uu + 1 / uu) * 11.5)}`
    }).join(' ')
    return (
      <>
        <Axes ox={18} oy={52} />
        <line x1="18" y1="29" x2="74" y2="29" stroke={atMin ? ACCENT : GRID} strokeWidth={atMin ? '1.6' : '1.2'} strokeDasharray="3 2" />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="44" cy="29" r="2.3" fill={INK} />
        <circle cx={f(x)} cy={f(y)} r="3.2" fill={ACCENT} />
      </>
    )
  },

  // 排列组合计数原理：2×3 决策槽树逐条点亮完整组合路径
  counting: (sec) => {
    const active = sec < 0 ? 1 : Math.floor((sec * 1.5) % 6)
    const topBranch = active < 3 ? 0 : 1
    const subIdx = active % 3
    const mYs = [22, 44]
    const rYs = [13, 22, 31, 35, 44, 53]
    return (
      <>
        {mYs.map((my, mi) => (
          <line key={mi} x1="16" y1="33" x2="42" y2={my} stroke={mi === topBranch ? ACCENT : INK_SOFT} strokeWidth={mi === topBranch ? '2' : '1.4'} />
        ))}
        {rYs.map((ry, ri) => {
          const parent = ri < 3 ? 0 : 1
          const on = parent === topBranch && ri % 3 === subIdx
          return (
            <g key={ri}>
              <line x1="42" y1={mYs[parent]} x2="70" y2={ry} stroke={on ? ACCENT : GRID} strokeWidth={on ? '2' : '1.2'} />
              <circle cx="70" cy={ry} r={on ? '2.9' : '1.9'} fill={on ? ACCENT : INK_SOFT} />
            </g>
          )
        })}
        <circle cx="16" cy="33" r="2.9" fill={INK} />
        <circle cx="42" cy={mYs[topBranch]} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 分布列与数学期望 E(X)：4 根分布柱 + 底部平衡支点随右侧权重微摆
  expectVal: (sec) => {
    const shift = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.4) * 7
    const hs = [15 - shift * 0.4, 24, 27, 18 + shift * 0.6]
    const ex = 46 + shift
    return (
      <>
        <line x1="14" y1="45" x2="74" y2="45" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        {hs.map((h, i) => (
          <rect key={i} x={18 + i * 14} y={f(45 - h)} width="9" height={f(h)} rx="2" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.2" />
        ))}
        <polygon points={`${f(ex)},46 ${f(ex - 5)},56 ${f(ex + 5)},56`} fill={ACCENT} />
      </>
    )
  },

  // 正态分布钟形曲线：中心对称轴 μ 稳固，±σ 阴影带柔和呼吸展示面积规律
  normalDist: (sec) => {
    const w = sec < 0 ? 12 : 7 + 12 * wave01(sec, 4.6)
    const bell = (x: number) => 50 - 35 * Math.exp(-Math.pow((x - 44) / 13.5, 2))
    const shadePts: string[] = [`${f(44 - w)},50`]
    for (let i = 0; i <= 16; i++) {
      const x = 44 - w + (2 * w * i) / 16
      shadePts.push(`${f(x)},${f(bell(x))}`)
    }
    shadePts.push(`${f(44 + w)},50`)
    const curvePts = Array.from({ length: 34 }, (_, i) => {
      const x = 12 + (i / 33) * 64
      return `${f(x)},${f(bell(x))}`
    }).join(' ')
    return (
      <>
        <line x1="10" y1="50" x2="78" y2="50" stroke={GRID} strokeWidth="1.2" />
        <polygon points={shadePts.join(' ')} fill={ACCENT_SOFT} fillOpacity="0.9" />
        <polyline points={curvePts} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="14" x2="44" y2="50" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="3 2" />
      </>
    )
  },

  // 卡方独立性检验 χ²：偏尾曲线 + 右侧临界值阈值线与检验值动态越界
  chiSquare: (sec) => {
    const xVal = sec < 0 ? 60 : 38 + 30 * wave01(sec, 4.6)
    const over = xVal >= 56
    return (
      <>
        <line x1="12" y1="50" x2="76" y2="50" stroke={GRID} strokeWidth="1.2" />
        <path d="M56 39 C62 44, 68 48, 74 49 L74 50 L56 50 Z" fill={over ? ACCENT_SOFT : FILL_SOFT} />
        <path d="M14 50 C20 14, 34 16, 46 32 C54 42, 64 48, 74 49" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="56" y1="14" x2="56" y2="50" stroke={INK_SOFT} strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1={f(xVal)} y1="22" x2={f(xVal)} y2="50" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(xVal)} cy="22" r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 单位圆画正弦曲线：圆上红点旋转，水平虚线实时投影出右侧波形
  wave: (sec) => {
    const theta = sec < 0 ? Math.PI / 4 : (sec * Math.PI * 2) / 4.4
    const cx = 23, cy = 33, r = 13
    const px = cx + r * Math.cos(-theta), py = cy + r * Math.sin(-theta)
    const prog = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
    const wx = 43 + (prog / (Math.PI * 2)) * 34
    return (
      <>
        <circle cx={cx} cy={cy} r={r} stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1="41" y1={cy} x2="79" y2={cy} stroke={GRID} strokeWidth="1.1" />
        <path d="M43 33 Q51.5 15 60 33 T77 33" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <line x1={f(px)} y1={f(py)} x2={f(wx)} y2={f(py)} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <circle cx={f(px)} cy={f(py)} r="2.7" fill={ACCENT} />
        <circle cx={f(wx)} cy={f(py)} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 二倍角公式：单位圆上 α 射线与 2α 琥珀射线以 1:2 角速度同步旋转
  doubleAngle: (sec) => {
    const a = sec < 0 ? 0.55 : 0.25 + 1.0 * wave01(sec, 4.6)
    const ox = 44, oy = 35, r = 20
    const x1 = ox + r * Math.cos(a), y1 = oy - r * Math.sin(a)
    const x2 = ox + r * Math.cos(2 * a), y2 = oy - r * Math.sin(2 * a)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <circle cx={ox} cy={oy} r={r} stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1={ox} y1={oy} x2={f(x1)} y2={f(y1)} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={f(x2)} y2={f(y2)} stroke={ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={f(x1)} cy={f(y1)} r="2.4" fill={INK} />
        <circle cx={f(x2)} cy={f(y2)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 正切对称中心：多支正切曲线 + 渐近线随相位水平平移，实/空中心跟随移动
  tancenter: (sec) => {
    const shift = sec < 0 ? 6 : -6 + 16 * wave01(sec, 4.8)
    const centers = [26 + shift, 56 + shift]
    return (
      <>
        <Axes ox={44} oy={34} />
        {centers.map((cx, i) => (
          <g key={i}>
            <line x1={f(cx + 15)} y1="10" x2={f(cx + 15)} y2="56" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
            <path d={`M${f(cx - 11)} 54 C${f(cx - 5)} 38, ${f(cx + 5)} 30, ${f(cx + 11)} 14`} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
            <circle cx={f(cx)} cy="34" r="2.8" fill={ACCENT} />
            <circle cx={f(cx + 15)} cy="34" r="2.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
          </g>
        ))}
      </>
    )
  },

  // 余弦定理：两邻边固定，夹角 C 开合，对边 c（琥珀）随角伸长缩短
  cosine: (sec) => {
    const ang = sec < 0 ? 1.05 : 0.55 + 1.15 * wave01(sec, 4.6)
    const ox = 28, oy = 48, a = 38, b = 30
    const ax = ox + b * Math.cos(ang), ay = oy - b * Math.sin(ang)
    const bx = ox + a, by = oy
    return (
      <>
        <polygon points={`${ox},${oy} ${bx},${by} ${f(ax)},${f(ay)}`} fill={FILL_SOFT} fillOpacity="0.6" />
        <line x1={ox} y1={oy} x2={bx} y2={by} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={f(ax)} y2={f(ay)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(ax)} y1={f(ay)} x2={bx} y2={by} stroke={ACCENT} strokeWidth="2.3" strokeLinecap="round" />
        <circle cx={ox} cy={oy} r="2.5" fill={INK} />
        <circle cx={f(ax)} cy={f(ay)} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 两次余弦定理（先补边 AC，再换角 A）：琥珀焦点在角 B→AC 与角 A→BC 间交替切换
  twice: (sec) => {
    const phase = sec < 0 ? 0.65 : (sec % 4.4) / 4.4
    const step2 = phase >= 0.5
    return (
      <>
        <polygon points="20,48 68,48 42,16" fill={FILL_SOFT} fillOpacity="0.55" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {!step2 ? (
          <>
            <line x1="42" y1="16" x2="68" y2="48" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="20" cy="48" r="3.4" fill={ACCENT} />
          </>
        ) : (
          <>
            <line x1="20" y1="48" x2="68" y2="48" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="42" cy="16" r="3.4" fill={ACCENT} />
          </>
        )}
      </>
    )
  },

  // 切线方程（点 + 斜率唯一锁定）：切点锚定，直线校准贴合曲线并高亮纵轴截距
  tangent: (sec) => {
    const err = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.2) * 0.35
    const px = 42, py = 30
    const k = -0.68 + err
    return (
      <>
        <Axes ox={22} oy={48} />
        <path d="M24 50 C30 36, 44 26, 72 16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1={f(py - k * (px - 16))} x2="72" y2={f(py + k * (72 - px))} stroke={ACCENT} strokeWidth="1.85" strokeLinecap="round" />
        <circle cx={px} cy={py} r="3.1" fill={ACCENT} />
        <circle cx="22" cy={f(py - k * (px - 22))} r="2.4" fill={INK} />
      </>
    )
  },

  // 导数极值与闭区间最值：三次曲线标出区间竖线，琥珀点在极值与端点间巡检找最值
  derivExt: (sec) => {
    const spots: [number, number][] = [[22, 42], [36, 20], [56, 46], [68, 16]]
    const idx = sec < 0 ? 3 : Math.floor((sec * 1.4) % 4)
    const [ax, ay] = spots[idx]
    return (
      <>
        <Axes ox={16} oy={52} />
        <line x1="22" y1="12" x2="22" y2="52" stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="68" y1="12" x2="68" y2="52" stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M22 42 C28 16, 40 16, 46 33 C52 50, 60 50, 68 16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        {spots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === idx ? '3.5' : '2.2'} fill={i === idx ? ACCENT : INK_SOFT} />
        ))}
        <line x1="16" y1={ay} x2={ax} y2={ay} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="2.5 2" />
      </>
    )
  },

  // 直线与圆的位置关系：直线平移扫向圆，垂线段 d 实时伸缩对比半径 r，交点 0→1→2 切换
  circle: (sec) => {
    const ox = 44, oy = 36, r = 17
    const ly = sec < 0 ? 22 : 11 + 20 * wave01(sec, 4.6)
    const d = Math.abs(oy - ly)
    const hits: [number, number][] = []
    if (d <= r + 0.2) {
      const dx = Math.sqrt(Math.max(0, r * r - d * d))
      hits.push([ox - dx, ly])
      if (dx > 1) hits.push([ox + dx, ly])
    }
    return (
      <>
        <circle cx={ox} cy={oy} r={r} fill={FILL_SOFT} fillOpacity="0.45" stroke={INK} strokeWidth="1.9" />
        <line x1={ox} y1={oy} x2={ox} y2={f(ly)} stroke={INK_SOFT} strokeWidth="1.3" strokeDasharray="2.5 2" />
        <line x1="14" y1={f(ly)} x2="74" y2={f(ly)} stroke={ACCENT} strokeWidth="1.9" strokeLinecap="round" />
        <circle cx={ox} cy={oy} r="2.3" fill={INK} />
        {hits.map(([hx, hy], i) => (
          <circle key={i} cx={f(hx)} cy={f(hy)} r="2.9" fill={ACCENT} />
        ))}
      </>
    )
  },
}
