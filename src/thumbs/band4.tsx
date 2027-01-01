import { ACCENT, ACCENT_SOFT, Axes, FILL_SOFT, GRID, INK, INK_SOFT, f, wave01, type ThumbRenderer } from './shared'

export const band4Thumbs: Record<string, ThumbRenderer> = {
// ==================== 100～120 分 ====================

  // 三量比较 · 化直：三条斜率递增直线，琥珀竖线 t 从左向右扫过切换高低顺序
  order: (sec) => {
    const x = sec < 0 ? 48 : 20 + 50 * wave01(sec, 4.8)
    const y1 = 44 - (x - 18) * 0.34
    const y2 = 52 - (x - 24) * 0.55
    const y3 = 60 - (x - 36) * 0.85
    return (
      <>
        <Axes ox={16} oy={52} />
        <line x1="16" y1="45" x2="74" y2="25" stroke={INK_SOFT} strokeWidth="1.7" strokeLinecap="round" />
        <line x1="18" y1="55" x2="72" y2="25" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="30" y1="65" x2="70" y2="31" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" strokeLinecap="round" />
        <line x1={f(x)} y1="10" x2={f(x)} y2="54" stroke={ACCENT} strokeWidth="1.6" />
        <circle cx={f(x)} cy={f(Math.max(12, Math.min(54, y1)))} r="2.5" fill={INK_SOFT} />
        <circle cx={f(x)} cy={f(Math.max(12, Math.min(54, y2)))} r="2.6" fill={INK} />
        <circle cx={f(x)} cy={f(Math.max(12, Math.min(54, y3)))} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 指对临界点：两条曲线交于临界点，琥珀标记在临界点两侧穿越
  expCross: (sec) => {
    const x = sec < 0 ? 46 : 22 + 46 * wave01(sec, 4.6)
    const yA = 46 - (x - 16) * 0.42
    const yB = 54 - (x - 22) * 0.72
    return (
      <>
        <Axes ox={16} oy={52} />
        <line x1="16" y1="46" x2="74" y2="21.6" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <line x1="22" y1="54" x2="70" y2="19.4" stroke={INK_SOFT} strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="46" cy="33.4" r="3.4" fill="#ffffff" stroke={ACCENT} strokeWidth="1.9" />
        <circle cx={f(x)} cy={f(yA)} r="2.5" fill={INK} />
        <circle cx={f(x)} cy={f(Math.max(12, Math.min(56, yB)))} r="2.5" fill={ACCENT} />
      </>
    )
  },

  // 裂项相消：4 节连环括号中间项呼吸淡出抵消，首尾两项琥珀高光留存
  seqSplit: (sec) => {
    const fade = sec < 0 ? 0.25 : 0.2 + 0.75 * wave01(sec, 4.2)
    return (
      <>
        <rect x="12" y="25" width="12" height="16" rx="3" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.7" />
        <g opacity={f(fade)}>
          <rect x="28" y="25" width="12" height="16" rx="3" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.3" />
          <rect x="44" y="25" width="12" height="16" rx="3" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.3" />
          <line x1="27" y1="42" x2="57" y2="24" stroke={INK_SOFT} strokeWidth="1.5" />
        </g>
        <rect x="60" y="25" width="16" height="16" rx="3" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.7" />
        <line x1="18" y1="47" x2="68" y2="47" stroke={INK} strokeWidth="1.4" strokeDasharray="3 2" />
      </>
    )
  },

  // 错位相减：下排数列相对上排周期性右移一格，实现错位对齐
  seqShift: (sec) => {
    const shift = sec < 0 ? 12 : 12 * wave01(sec, 4.4)
    return (
      <>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={14 + i * 13} y="16" width="9" height="11" rx="2.5" fill={FILL_SOFT} stroke={INK} strokeWidth="1.4" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={f(14 + i * 13 + shift)} y="37" width="9" height="11" rx="2.5" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.4" />
        ))}
      </>
    )
  },

  // 参变分离恒成立：水平线 y=a 在驼峰曲线峰值上下试探，高于峰值时整体绿亮
  derivParam: (sec) => {
    const ly = sec < 0 ? 19 : 13 + 18 * wave01(sec, 4.6)
    const ok = ly <= 22.5
    return (
      <>
        <Axes ox={16} oy={52} />
        <path d="M16 48 C28 16, 46 14, 74 42" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="38" cy="23" r="2.6" fill={INK} />
        <line x1="16" y1={f(ly)} x2="74" y2={f(ly)} stroke={ok ? INK : ACCENT} strokeWidth="2" strokeDasharray={ok ? undefined : '4 2.5'} />
        <circle cx="72" cy={f(ly)} r="2.7" fill={ok ? INK : ACCENT} />
      </>
    )
  },

  // 函数零点个数：水平截线 y=m 上下扫描三次曲线，交点实时 1→3→1 个变化
  funcZero: (sec) => {
    const yLine = sec < 0 ? 33 : 16 + 34 * wave01(sec, 4.8)
    const evalY = (u: number) => 33 - (u * u * u - 2.1 * u) * 7.5
    const pts = Array.from({ length: 34 }, (_, i) => {
      const uu = -1.42 + (i / 33) * 2.84
      return `${f(44 + uu * 20)},${f(evalY(uu))}`
    }).join(' ')
    const roots: number[] = []
    let prevU = -1.42
    let prevD = evalY(prevU) - yLine
    for (let i = 1; i <= 60; i++) {
      const u = -1.42 + (i / 60) * 2.84
      const d = evalY(u) - yLine
      if (prevD === 0 || (prevD < 0 && d > 0) || (prevD > 0 && d < 0)) {
        const ratio = Math.abs(prevD) / (Math.abs(prevD) + Math.abs(d) + 1e-6)
        roots.push(44 + (prevU + (u - prevU) * ratio) * 20)
      }
      prevU = u
      prevD = d
    }
    return (
      <>
        <Axes ox={16} oy={50} />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1={f(yLine)} x2="76" y2={f(yLine)} stroke={ACCENT} strokeWidth="1.5" strokeDasharray="3.5 2" />
        {roots.map((rx, i) => (
          <circle key={i} cx={f(rx)} cy={f(yLine)} r="2.9" fill={ACCENT} />
        ))}
      </>
    )
  },

  // 圆锥曲线定点定值：椭圆内动弦绕稳固的琥珀定点持续摆动旋转
  conicFixed: (sec) => {
    const ox = 44, oy = 34, rx = 27, ry = 17
    const fx = 52, fy = 34 // 稳固不变的定点
    const ang = sec < 0 ? 0.62 : (sec * Math.PI * 2) / 5.4
    const dx = Math.cos(ang), dy = Math.sin(ang)
    const A = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry)
    const B = (2 * (fx - ox) * dx) / (rx * rx) + (2 * (fy - oy) * dy) / (ry * ry)
    const C = ((fx - ox) * (fx - ox)) / (rx * rx) + ((fy - oy) * (fy - oy)) / (ry * ry) - 1
    const sq = Math.sqrt(Math.max(0.01, B * B - 4 * A * C))
    const t1 = (-B - sq) / (2 * A), t2 = (-B + sq) / (2 * A)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <ellipse cx={ox} cy={oy} rx={rx} ry={ry} stroke={INK} strokeWidth="1.8" />
        <line x1={f(fx + dx * t1)} y1={f(fy + dy * t1)} x2={f(fx + dx * t2)} y2={f(fy + dy * t2)} stroke={INK_SOFT} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx={f(fx + dx * t1)} cy={f(fy + dy * t1)} r="2.3" fill={INK} />
        <circle cx={f(fx + dx * t2)} cy={f(fy + dy * t2)} r="2.3" fill={INK} />
        <circle cx={fx} cy={fy} r="3.4" fill={ACCENT} />
      </>
    )
  },

  // 周期与单调性（转动速度 |a|）：[0, π/2] 阴影内，cos(ax) 随 |a| 压缩伸展
  speed: (sec) => {
    const a = sec < 0 ? 1.5 : 1 + 1.4 * wave01(sec, 4.6)
    const pts = Array.from({ length: 30 }, (_, i) => {
      const u = (i / 29) * Math.PI * 1.15
      return `${f(16 + (u / (Math.PI * 1.15)) * 58)},${f(34 + 14 * Math.cos(a * u))}`
    }).join(' ')
    return (
      <>
        <rect x="16" y="13" width="25" height="42" fill={ACCENT_SOFT} fillOpacity="0.7" />
        <Axes ox={16} oy={34} />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="41" y1="13" x2="41" y2="55" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
      </>
    )
  },

  // 解三角形 × 坐标延长线：BA 延长出 D，平行射线 DE 精准指向纵轴 E
  extend: (sec) => {
    const t = sec < 0 ? 0.65 : 0.25 + 0.65 * wave01(sec, 4.6)
    const ax = 44, ay = 24
    const dx = ax - t * 20, dy = ay + t * 20
    const ex = ax, ey = dy + 8
    return (
      <>
        <line x1="44" y1="10" x2="44" y2="56" stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <polygon points="44,24 54,12 68,24" fill={FILL_SOFT} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        <line x1={ax} y1={ay} x2={f(dx)} y2={f(dy)} stroke={INK_SOFT} strokeWidth="1.6" strokeDasharray="3 2" />
        <line x1={f(dx)} y1={f(dy)} x2={ex} y2={f(ey)} stroke={ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={f(dx)} cy={f(dy)} r="2.6" fill={INK} />
        <circle cx={ex} cy={f(ey)} r="3" fill={ACCENT} />
      </>
    )
  },

  // 条件概率 · 已经没中：已知样本绿条缩短，内部琥珀条按恒定比例 4/9 同步缩短
  conditional: (sec) => {
    const wBlue = sec < 0 ? 44 : 26 + 30 * wave01(sec, 4.4)
    const wOrange = wBlue * 0.45
    return (
      <>
        <rect x="14" y="14" width="60" height="9" rx="3" fill={FILL_SOFT} stroke={GRID} strokeWidth="1.2" />
        <rect x="14" y="29" width={f(wBlue)} height="9" rx="3" fill={FILL_SOFT} stroke={INK} strokeWidth="1.5" />
        <rect x="14" y="44" width={f(wOrange)} height="9" rx="3" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.6" />
      </>
    )
  },

  // 二面角（15fps 实时书页开合）：左页稳固，右页绕书脊棱开合摆动，两条垂直于棱的琥珀射线与二面角弧线实时张合
  angle: (sec) => {
    const t = wave01(sec, 4.6, 0.55)
    const rx = 20 + t * 14
    const ry = -12 + t * 10
    const spineX = 43
    const oY = 39
    const lx1 = spineX - 18, ly1 = oY - 5
    const rx1 = spineX + rx * 0.65, ry1 = oY + ry * 0.65
    return (
      <>
        <polygon
          points={`16,47 ${spineX},54 ${spineX},23 16,16`}
          fill={FILL_SOFT}
          fillOpacity="0.88"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon
          points={`${spineX},54 ${f(spineX + rx)},${f(54 + ry)} ${f(spineX + rx)},${f(23 + ry)} ${spineX},23`}
          fill="#eef6f2"
          fillOpacity="0.9"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1={spineX} y1="15" x2={spineX} y2="57" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
        <line x1={spineX} y1={oY} x2={lx1} y2={ly1} stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        <line x1={spineX} y1={oY} x2={f(rx1)} y2={f(ry1)} stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        <path
          d={`M ${f(spineX - 9)} ${f(oY - 2.5)} Q ${f(spineX + 2)} ${f(oY - 10)} ${f(spineX + rx * 0.34)} ${f(oY + ry * 0.34)}`}
          stroke={ACCENT}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx={spineX} cy={oY} r="2.6" fill={ACCENT} />
      </>
    )
  },

  // 外接球与球心定位：内接三棱锥在球体内缓慢 3D 旋转，琥珀球心 O 向顶点连出等距半径
  circumSphere: (sec) => {
    const a = sec < 0 ? 0.5 : (sec * Math.PI * 2) / 6.2
    const ox = 44, oy = 33, R = 22
    const proj = (x: number, y: number, z: number): [number, number] => {
      const rx = x * Math.cos(a) - z * Math.sin(a)
      const rz = x * Math.sin(a) + z * Math.cos(a)
      return [ox + rx * 18, oy - y * 19 + rz * 6]
    }
    const P = proj(0, 1.15, 0)
    const A = proj(-0.95, -0.55, -0.55)
    const B = proj(0.95, -0.55, -0.55)
    const C = proj(0, -0.55, 1.05)
    return (
      <>
        <circle cx={ox} cy={oy} r={R} stroke={INK_SOFT} strokeWidth="1.4" />
        <ellipse cx={ox} cy={oy} rx={R} ry="6.5" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2.5" />
        <polygon points={`${f(A[0])},${f(A[1])} ${f(B[0])},${f(B[1])} ${f(C[0])},${f(C[1])}`} fill={FILL_SOFT} fillOpacity="0.45" stroke={INK_SOFT} strokeWidth="1.3" />
        {[A, B, C].map((V, i) => (
          <line key={i} x1={f(P[0])} y1={f(P[1])} x2={f(V[0])} y2={f(V[1])} stroke={INK} strokeWidth="1.6" />
        ))}
        <line x1={ox} y1={oy} x2={f(P[0])} y2={f(P[1])} stroke={ACCENT} strokeWidth="1.5" strokeDasharray="2.5 2" />
        <circle cx={ox} cy={oy} r="2.8" fill={ACCENT} />
      </>
    )
  },
}
