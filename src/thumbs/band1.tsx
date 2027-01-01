import { ACCENT, ACCENT_SOFT, Axes, FILL_SOFT, GRID, INK, INK_SOFT, f, wave01, type ThumbRenderer } from './shared'

export const band1Thumbs: Record<string, ThumbRenderer> = {
// ==================== 40～60 分 ====================

  // 线面平行：空间中位线在斜平面上方平稳上下微移，始终平行于平面内基准线
  parallel: (sec) => {
    const dy = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.4) * 5
    return (
      <>
        <polygon points="14,50 60,55 76,40 30,35" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="25" y1="43" x2="63" y2="47" stroke={INK_SOFT} strokeWidth="1.6" strokeDasharray="3.5 2.5" />
        <line x1="25" y1={f(21 + dy)} x2="63" y2={f(25 + dy)} stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="25" cy={f(21 + dy)} r="2.4" fill={ACCENT} />
        <circle cx="63" cy={f(25 + dy)} r="2.4" fill={ACCENT} />
      </>
    )
  },

  // 线面垂直：竖直旗杆不动，底面内任意直线绕脚点旋转，始终保持直角符号
  normal: (sec) => {
    const ang = sec < 0 ? 0.25 : (sec * Math.PI * 2) / 4.8
    const ox = 45, oy = 42
    const dx = Math.cos(ang) * 18
    const dy = Math.sin(ang) * 5.5
    const rx = ox + (dx >= 0 ? 7 : -7)
    return (
      <>
        <polygon points="14,47 56,54 76,38 34,31" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.4" strokeLinejoin="round" />
        <line x1={f(ox - dx)} y1={f(oy - dy)} x2={f(ox + dx)} y2={f(oy + dy)} stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" />
        <line x1={ox} y1="11" x2={ox} y2={oy} stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
        <polyline points={`${ox},35 ${rx},35 ${rx},${oy}`} stroke={ACCENT} strokeWidth="1.4" />
        <circle cx={ox} cy={oy} r="2.4" fill={INK} />
      </>
    )
  },

  // 四棱锥：实时 15fps 伪 3D 水平微幅透视旋转
  pyramid: (sec) => {
    const a = sec < 0 ? 0.45 : (sec * Math.PI * 2) / 6.0
    const proj = (x: number, y: number, z: number): [number, number] => {
      const rx = x * Math.cos(a) - z * Math.sin(a)
      const rz = x * Math.sin(a) + z * Math.cos(a)
      return [44 + rx * 20, 44 - y * 24 + rz * 7]
    }
    const S = proj(0, 1.35, 0)
    const A = proj(-1, 0, -1), B = proj(1, 0, -1), C = proj(1, 0, 1), D = proj(-1, 0, 1)
    return (
      <>
        <polygon points={`${f(A[0])},${f(A[1])} ${f(B[0])},${f(B[1])} ${f(C[0])},${f(C[1])} ${f(D[0])},${f(D[1])}`} fill={FILL_SOFT} fillOpacity="0.55" stroke={INK_SOFT} strokeWidth="1.3" />
        {[A, B, C, D].map((P, i) => (
          <line key={i} x1={f(S[0])} y1={f(S[1])} x2={f(P[0])} y2={f(P[1])} stroke={INK} strokeWidth="1.7" />
        ))}
        <circle cx={f(S[0])} cy={f(S[1])} r="2.8" fill={ACCENT} />
      </>
    )
  },

  // 圆锥：母线沿底面圆周平滑扫过，高线虚线清晰定位
  cone: (sec) => {
    const th = sec < 0 ? 0.5 : (sec * Math.PI * 2) / 4.6
    const bx = 44 + 22 * Math.cos(th), by = 47 + 7.5 * Math.sin(th)
    return (
      <>
        <ellipse cx="44" cy="47" rx="22" ry="7.5" fill={FILL_SOFT} stroke={INK} strokeWidth="1.6" />
        <path d="M22 47 L44 11 L66 47" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <line x1="44" y1="11" x2="44" y2="47" stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="44" y1="11" x2={f(bx)} y2={f(by)} stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(bx)} cy={f(by)} r="2.6" fill={ACCENT} />
      </>
    )
  },

  // 空间向量建系：空间向量终点微幅移动 + 坐标轴稳固投影
  vecCoord: (sec) => {
    const ox = 38, oy = 42
    const p = sec < 0 ? 0.5 : (sec * Math.PI * 2) / 4.6
    const vx = sec < 0 ? 63 : 58 + Math.cos(p) * 9
    const vy = sec < 0 ? 19 : 21 + Math.sin(p) * 6
    return (
      <>
        <line x1={ox} y1={oy} x2={ox} y2="11" stroke={INK} strokeWidth="1.7" />
        <line x1={ox} y1={oy} x2="73" y2={oy} stroke={INK} strokeWidth="1.7" />
        <line x1={ox} y1={oy} x2="18" y2="56" stroke={INK} strokeWidth="1.7" />
        <line x1={f(vx)} y1={f(vy)} x2={f(vx)} y2={oy} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <line x1={ox} y1={oy} x2={f(vx)} y2={f(vy)} stroke={ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={f(vx)} cy={f(vy)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 投篮概率树：路径从起点逐级点亮命中分支
  chance: (sec) => {
    const step = sec < 0 ? 2 : Math.floor((sec * 1.4) % 3)
    return (
      <>
        <line x1="16" y1="33" x2="42" y2="20" stroke={step >= 1 ? ACCENT : INK_SOFT} strokeWidth="1.9" />
        <line x1="16" y1="33" x2="42" y2="46" stroke={INK_SOFT} strokeWidth="1.5" />
        <line x1="42" y1="20" x2="70" y2="14" stroke={step >= 2 ? ACCENT : INK_SOFT} strokeWidth="1.9" />
        <line x1="42" y1="20" x2="70" y2="28" stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1="42" y1="46" x2="70" y2="40" stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1="42" y1="46" x2="70" y2="53" stroke={INK_SOFT} strokeWidth="1.4" />
        <circle cx="16" cy="33" r="3" fill={INK} />
        <circle cx="42" cy="20" r="2.8" fill={step >= 1 ? ACCENT : INK} />
        <circle cx="70" cy="14" r="3" fill={step >= 2 ? ACCENT : INK_SOFT} />
      </>
    )
  },

  // 投篮分布列：4 根概率条依次高亮，末条强调第 4 球即停
  stop: (sec) => {
    const active = sec < 0 ? 3 : Math.floor((sec * 1.3) % 4)
    const hs = [34, 24, 16, 28]
    return (
      <>
        <line x1="12" y1="53" x2="76" y2="53" stroke={GRID} strokeWidth="1.2" />
        {hs.map((h, i) => (
          <rect
            key={i}
            x={16 + i * 15}
            y={53 - h}
            width="10"
            height={h}
            rx="2.5"
            fill={i === active ? ACCENT : FILL_SOFT}
            stroke={i === active ? ACCENT : INK}
            strokeWidth="1.3"
          />
        ))}
      </>
    )
  },

  // 等比数列公比：4 根柱条按公比 q 平滑同步升降
  ratio: (sec) => {
    const q = sec < 0 ? 1.55 : 1.25 + 0.45 * wave01(sec, 4.4)
    const base = 7.5
    return (
      <>
        <line x1="12" y1="53" x2="76" y2="53" stroke={GRID} strokeWidth="1.2" />
        {[0, 1, 2, 3].map((i) => {
          const h = Math.min(42, base * Math.pow(q, i))
          return (
            <rect
              key={i}
              x={16 + i * 15}
              y={f(53 - h)}
              width="10"
              height={f(h)}
              rx="2.5"
              fill={i === 3 ? ACCENT : FILL_SOFT}
              stroke={i === 3 ? ACCENT : INK}
              strokeWidth="1.3"
            />
          )
        })}
      </>
    )
  },

  // 特殊角单位圆：终边在 30°~60° 间摆动 + 直角投影三角形
  special: (sec) => {
    const ang = sec < 0 ? Math.PI / 4 : Math.PI / 6 + (Math.PI / 3) * wave01(sec, 4.4)
    const ox = 44, oy = 35, r = 20
    const px = ox + r * Math.cos(ang), py = oy - r * Math.sin(ang)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <circle cx={ox} cy={oy} r={r} stroke={INK_SOFT} strokeWidth="1.5" />
        <polygon points={`${ox},${oy} ${f(px)},${oy} ${f(px)},${f(py)}`} fill={FILL_SOFT} fillOpacity="0.65" />
        <line x1={ox} y1={oy} x2={f(px)} y2={f(py)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(px)} y1={f(py)} x2={f(px)} y2={oy} stroke={ACCENT} strokeWidth="1.6" />
        <circle cx={f(px)} cy={f(py)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 任意角三角函数：终边绕四象限平滑旋转
  trig: (sec) => {
    const ang = sec < 0 ? (Math.PI * 7) / 6 : (sec * Math.PI * 2) / 5.4
    const ox = 44, oy = 34, r = 19
    const px = ox + r * Math.cos(ang), py = oy - r * Math.sin(ang)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <circle cx={ox} cy={oy} r={r} stroke={INK_SOFT} strokeWidth="1.4" />
        <line x1={ox} y1={oy} x2={f(px)} y2={f(py)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(px)} y1={f(py)} x2={f(px)} y2={oy} stroke={ACCENT} strokeWidth="1.7" />
        <circle cx={f(px)} cy={f(py)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 作高拆直角三角形：顶点水平微动，高线与垂足直角标记实时跟随
  hinge: (sec) => {
    const ax = sec < 0 ? 48 : 34 + 24 * wave01(sec, 4.6)
    return (
      <>
        <polygon points={`16,50 72,50 ${f(ax)},16`} fill={FILL_SOFT} fillOpacity="0.6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <line x1={f(ax)} y1="16" x2={f(ax)} y2="50" stroke={ACCENT} strokeWidth="1.8" strokeDasharray="3 2" />
        <polyline points={`${f(ax)},44 ${f(ax + 6)},44 ${f(ax + 6)},50`} stroke={ACCENT} strokeWidth="1.3" />
        <circle cx={f(ax)} cy="16" r="2.8" fill={ACCENT} />
      </>
    )
  },

  // 二次函数的图像：抛物线顶点水平滑动 + 开口随参数微变
  quad: (sec) => {
    const phase = sec < 0 ? 0 : (sec * Math.PI * 2) / 4.8
    const hx = sec < 0 ? 44 : 44 + Math.sin(phase) * 11
    const vy = sec < 0 ? 41 : 41 + Math.sin(phase * 2) * 3.5
    const halfSpan = sec < 0 ? 22 : 22 - Math.cos(phase) * 4.5
    const topY = 13
    const ctrlY = 2 * vy - topY
    return (
      <>
        <Axes ox={44} oy={48} />
        <line x1={f(hx)} y1="10" x2={f(hx)} y2="54" stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="3 2.5" />
        <path
          d={`M${f(hx - halfSpan)} ${topY} Q${f(hx)} ${f(ctrlY)} ${f(hx + halfSpan)} ${topY}`}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx={f(hx)} cy={f(vy)} r="3.2" fill={ACCENT} />
      </>
    )
  },

  // 周期与偶函数：正弦波稳定周期平移，琥珀点随波上下
  period: (sec) => {
    const shift = sec < 0 ? 0 : (sec * 18) % 24
    const pts = Array.from({ length: 28 }, (_, i) => {
      const x = 12 + i * 2.4
      const y = 34 - 13 * Math.sin(((x + shift) / 24) * Math.PI * 2)
      return `${f(x)},${f(y)}`
    }).join(' ')
    const py = 34 - 13 * Math.sin(((44 + shift) / 24) * Math.PI * 2)
    return (
      <>
        <Axes ox={16} oy={34} />
        <polyline points={pts} stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="44" y1="14" x2="44" y2="52" stroke={INK_SOFT} strokeWidth="1.1" strokeDasharray="2.5 2" />
        <circle cx="44" cy={f(py)} r="3" fill={ACCENT} />
      </>
    )
  },

  // 直线斜率与截距：直线绕定点轻柔摆动，展示斜率变化
  line: (sec) => {
    const k = sec < 0 ? -0.65 : -0.25 - 0.8 * wave01(sec, 4.4)
    const px = 44, py = 34
    return (
      <>
        <Axes ox={30} oy={44} />
        <line x1={f(px - 28)} y1={f(py - k * 28)} x2={f(px + 28)} y2={f(py + k * 28)} stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={px} cy={py} r="3" fill={ACCENT} />
      </>
    )
  },

  // 导数切线与单调性：切点沿曲线平滑滑动，切线实时贴合
  diff: (sec) => {
    const u = sec < 0 ? 0.58 : 0.28 + 0.56 * wave01(sec, 4.6)
    const px = 18 + 52 * u
    const py = 48 - 34 * u * u
    const slopePix = (-68 * u) / 52
    const dx = 18
    return (
      <>
        <Axes ox={22} oy={50} />
        <path d="M18 48 Q44 48 70 14" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line
          x1={f(px - dx)}
          y1={f(py - slopePix * dx)}
          x2={f(px + dx)}
          y2={f(py + slopePix * dx)}
          stroke={ACCENT}
          strokeWidth="1.7"
          strokeDasharray="3.5 2"
        />
        <circle cx={f(px)} cy={f(py)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 两条割线趋近切线：左右两个割点向中心切点对称收拢
  slope: (sec) => {
    const h = sec < 0 ? 0.16 : 0.04 + 0.34 * wave01(sec, 4.6)
    const pt = (u: number): [number, number] => [18 + 52 * u, 48 - 34 * u * u]
    const [x0, y0] = pt(0.55)
    const [xl, yl] = pt(0.55 - h)
    const [xr, yr] = pt(0.55 + h)
    return (
      <>
        <Axes ox={20} oy={50} />
        <path d="M18 48 Q44 48 70 14" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(xl)} y1={f(yl)} x2={f(x0)} y2={f(y0)} stroke={INK_SOFT} strokeWidth="1.5" strokeDasharray="2.5 2" />
        <line x1={f(x0)} y1={f(y0)} x2={f(xr)} y2={f(yr)} stroke={ACCENT} strokeWidth="1.7" />
        <circle cx={f(xl)} cy={f(yl)} r="2.3" fill={INK_SOFT} />
        <circle cx={f(xr)} cy={f(yr)} r="2.3" fill={ACCENT} />
        <circle cx={f(x0)} cy={f(y0)} r="3.1" fill={ACCENT} />
      </>
    )
  },

  // 二次不等式：抛物线上下平移，x 轴下方解集区间实时伸缩
  quadIneq: (sec) => {
    const depth = sec < 0 ? 11 : 4 + 12 * wave01(sec, 4.6)
    const vy = 40 + depth
    const halfRoot = Math.sqrt(depth * 22)
    return (
      <>
        <Axes ox={44} oy={40} />
        <rect x={f(44 - halfRoot)} y="40" width={f(halfRoot * 2)} height="11" rx="2" fill={FILL_SOFT} />
        <path d={`M20 ${f(12 + depth * 0.5)} Q44 ${f(2 * vy - (12 + depth * 0.5))} 68 ${f(12 + depth * 0.5)}`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(44 - halfRoot)} cy="40" r="2.6" fill={ACCENT} />
        <circle cx={f(44 + halfRoot)} cy="40" r="2.6" fill={ACCENT} />
      </>
    )
  },

  // 对数曲线：动点沿对数曲线平滑移动并投影坐标
  log: (sec) => {
    const u = sec < 0 ? 0.55 : 0.14 + 0.78 * wave01(sec, 4.6)
    const x = 26 + u * 48
    const y = 42 - 13 * Math.log(u * 4.5 + 0.35)
    return (
      <>
        <Axes ox={24} oy={42} />
        <path d="M27 56 C30 34, 46 22, 74 16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(x)} y1="42" x2={f(x)} y2={f(y)} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <circle cx={f(x)} cy={f(y)} r="3" fill={ACCENT} />
      </>
    )
  },

  // 定义域：数轴上合法区间带向右延展，标出空心端点
  domain: (sec) => {
    const w = sec < 0 ? 36 : 14 + 34 * wave01(sec, 4.2)
    return (
      <>
        <line x1="12" y1="36" x2="76" y2="36" stroke={GRID} strokeWidth="1.6" strokeLinecap="round" />
        <rect x="30" y="29" width={f(w)} height="14" rx="4" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.2" />
        <line x1="30" y1="36" x2={f(30 + w)} y2="36" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="30" cy="36" r="3.4" fill="#ffffff" stroke={ACCENT} strokeWidth="2" />
      </>
    )
  },

  // 风向量合成：两向量动态按平行四边形法则合成对角合向量
  wind: (sec) => {
    const ang = sec < 0 ? 0.55 : 0.25 + 0.65 * wave01(sec, 4.6)
    const ox = 20, oy = 48
    const ax = ox + 30, ay = oy - 6
    const bx = ox + 24 * Math.cos(ang), by = oy - 24 * Math.sin(ang)
    const cx = ax + (bx - ox), cy = ay + (by - oy)
    return (
      <>
        <line x1={ox} y1={oy} x2={ax} y2={ay} stroke={INK_SOFT} strokeWidth="1.8" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={f(bx)} y2={f(by)} stroke={INK_SOFT} strokeWidth="1.8" strokeLinecap="round" />
        <line x1={ax} y1={ay} x2={f(cx)} y2={f(cy)} stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1={f(bx)} y1={f(by)} x2={f(cx)} y2={f(cy)} stroke={GRID} strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1={ox} y1={oy} x2={f(cx)} y2={f(cy)} stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx={f(cx)} cy={f(cy)} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 平面向量垂直：两向量夹角摆动经过 90° 时点亮直角标记
  vector: (sec) => {
    const ang = sec < 0 ? Math.PI / 2 : Math.PI / 3 + (Math.PI / 3) * wave01(sec, 4.4)
    const ox = 26, oy = 48, len = 30
    const px = ox + len * Math.cos(ang), py = oy - len * Math.sin(ang)
    const perp = Math.abs(ang - Math.PI / 2) < 0.14
    return (
      <>
        <line x1={ox} y1={oy} x2={ox + 36} y2={oy} stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <line x1={ox} y1={oy} x2={f(px)} y2={f(py)} stroke={ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        {perp && <polyline points={`${ox},${oy - 8} ${ox + 8},${oy - 8} ${ox + 8},${oy}`} stroke={INK} strokeWidth="1.6" />}
        <circle cx={f(px)} cy={f(py)} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 椭圆双焦点：笔尖 P 沿椭圆持续绕行，两焦半径长短交替
  ellipse: (sec) => {
    const rx = 28, ry = 17, ox = 44, oy = 34
    const theta = sec < 0 ? -Math.PI / 2 : -Math.PI / 2 + (sec * Math.PI * 2) / 5.2
    const px = ox + rx * Math.cos(theta)
    const py = oy + ry * Math.sin(theta)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <ellipse cx={ox} cy={oy} rx={rx} ry={ry} stroke={INK} strokeWidth="2" />
        <polyline points={`26,34 ${f(px)},${f(py)} 62,34`} stroke={INK_SOFT} strokeWidth="1.45" strokeLinejoin="round" />
        <circle cx="26" cy="34" r="2.6" fill={INK} />
        <circle cx="62" cy="34" r="2.6" fill={INK} />
        <circle cx={f(px)} cy={f(py)} r="3.1" fill={ACCENT} />
        <text x={f(px + (px > 60 ? -9 : 5))} y={f(py + (py < 22 ? -2 : 9))} fontSize="8" fontWeight="700" fill={ACCENT}>
          P
        </text>
      </>
    )
  },

  // 椭圆焦点与离心率：焦点外移椭圆变扁 + b-c-a 三角形 + 底部 e 进度条
  focus26: (sec) => {
    const a = 28, ox = 44, oy = 30
    const e = sec < 0 ? 0.62 : 0.28 + 0.56 * wave01(sec, 4.8)
    const c = a * e
    const b = Math.sqrt(Math.max(64, a * a - c * c)) * 0.78
    const barW = 46 * e
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <ellipse cx={ox} cy={oy} rx={a} ry={f(b)} stroke={INK} strokeWidth="1.95" />
        <polygon
          points={`${ox},${oy} ${f(ox - c)},${oy} ${ox},${f(oy - b)}`}
          fill={FILL_SOFT}
          fillOpacity="0.65"
          stroke={INK}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <circle cx={f(ox - c)} cy={oy} r="2.8" fill={ACCENT} />
        <circle cx={f(ox + c)} cy={oy} r="2.8" fill={ACCENT} />
        <text x="14" y="59" fontSize="8" fontWeight="600" fill={INK_SOFT}>
          e
        </text>
        <rect x="22" y="54" width="46" height="4" rx="2" fill="#dce6e0" />
        <rect x="22" y="54" width={f(barW)} height="4" rx="2" fill={ACCENT} />
      </>
    )
  },

  // 椭圆代点求方程：琥珀点落到虚线椭圆上 → 落定实线化 + 坐标投影
  point24: (sec) => {
    const cycle = sec < 0 ? 0.75 : (sec % 4.2) / 4.2
    const targetX = 60, targetY = 21.4
    const falling = cycle < 0.32
    const tFall = Math.min(1, cycle / 0.32)
    const py = falling ? 9 + (targetY - 9) * (1 - Math.pow(1 - tFall, 2.5)) : targetY
    const locked = cycle >= 0.32
    const showProj = cycle >= 0.45
    const ripple = cycle >= 0.32 && cycle < 0.55 ? 3.5 + ((cycle - 0.32) / 0.23) * 4.5 : 0
    return (
      <>
        <Axes ox={44} oy={34} />
        <ellipse
          cx="44"
          cy="34"
          rx="26"
          ry="16"
          stroke={locked ? INK : INK_SOFT}
          strokeWidth={locked ? '2' : '1.7'}
          strokeDasharray={locked ? undefined : '4 3'}
        />
        {showProj && (
          <>
            <line x1={targetX} y1={targetY} x2={targetX} y2="34" stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
            <line x1="44" y1={targetY} x2={targetX} y2={targetY} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
          </>
        )}
        {ripple > 0 && (
          <circle cx={targetX} cy={targetY} r={f(ripple)} stroke={ACCENT} strokeWidth="1.2" opacity={f(1 - (cycle - 0.32) / 0.23)} />
        )}
        <circle cx={targetX} cy={f(py)} r="3.2" fill={ACCENT} />
      </>
    )
  },

  // 椭圆两顶点斜线：上顶点到右顶点逐步连出斜线 + 直角符号
  corner25: (sec) => {
    const cycle = sec < 0 ? 0.85 : (sec % 4.2) / 4.2
    const p = Math.min(1, cycle / 0.48)
    const x2 = 44 + (72 - 44) * p
    const y2 = 18 + (36 - 18) * p
    const showRightAngle = cycle >= 0.48
    const raOp = showRightAngle ? Math.min(1, (cycle - 0.48) / 0.16) : 0
    return (
      <>
        <Axes ox={44} oy={36} />
        <ellipse cx="44" cy="36" rx="28" ry="18" stroke={INK} strokeWidth="1.8" />
        {showRightAngle && (
          <g opacity={f(raOp)}>
            <polyline points="44,18 44,36 72,36" stroke={INK} strokeWidth="1.4" />
            <polyline points="44,30 50,30 50,36" stroke={INK} strokeWidth="1.3" />
          </g>
        )}
        <line x1="44" y1="18" x2={f(x2)} y2={f(y2)} stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="44" cy="18" r="2.8" fill={ACCENT} />
        <circle cx="72" cy="36" r="2.8" fill={p >= 0.98 ? ACCENT : INK} />
      </>
    )
  },

  // 直线与椭圆联立：直线扫描椭圆，解析求解 0 → 1 → 2 交点
  lineConic: (sec) => {
    const rx = 25, ry = 15, ox = 44, oy = 36, m = -0.45
    const bTangent = Math.sqrt(rx * rx * m * m + ry * ry)
    const bVal = sec < 0 ? -4 : -bTangent * 1.32 + bTangent * 2.0 * wave01(sec, 4.8)
    const A = 1 / (rx * rx) + (m * m) / (ry * ry)
    const B = (2 * m * bVal) / (ry * ry)
    const C = (bVal * bVal) / (ry * ry) - 1
    const disc = B * B - 4 * A * C
    const hits: [number, number][] = []
    if (disc >= -0.0008) {
      const sq = Math.sqrt(Math.max(0, disc))
      const x1 = (-B - sq) / (2 * A)
      const x2 = (-B + sq) / (2 * A)
      hits.push([ox + x1, oy + m * x1 + bVal])
      if (sq > 0.01) hits.push([ox + x2, oy + m * x2 + bVal])
    }
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <ellipse cx={ox} cy={oy} rx={rx} ry={ry} stroke={INK} strokeWidth="1.9" />
        <line x1={f(ox - 30)} y1={f(oy - 30 * m + bVal)} x2={f(ox + 30)} y2={f(oy + 30 * m + bVal)} stroke={ACCENT} strokeWidth="1.85" strokeLinecap="round" />
        {hits.map(([hx, hy], idx) => (
          <circle key={idx} cx={f(hx)} cy={f(hy)} r="3" fill={ACCENT} />
        ))}
      </>
    )
  },

  // 双曲线离心率：渐近线开合，双曲线两支与两焦点同步伸缩
  hyper: (sec) => {
    const p = wave01(sec, 4.8, 0.5)
    const s = 14 + p * 9
    const a = 11 - p * 3
    return (
      <>
        <Axes ox={44} oy={34} />
        <line x1="16" y1={f(34 - s)} x2="72" y2={f(34 + s)} stroke={GRID} strokeWidth="1.15" strokeDasharray="3 2" />
        <line x1="16" y1={f(34 + s)} x2="72" y2={f(34 - s)} stroke={GRID} strokeWidth="1.15" strokeDasharray="3 2" />
        <path d={`M18 ${f(34 - s + 2)} Q${f(44 - a)} 34 18 ${f(34 + s - 2)}`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d={`M70 ${f(34 - s + 2)} Q${f(44 + a)} 34 70 ${f(34 + s - 2)}`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(44 - a - 8)} cy="34" r="2.7" fill={ACCENT} />
        <circle cx={f(44 + a + 8)} cy="34" r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 双曲线标准方程：顶点 ±a 与焦点 ±c 交替呼吸强调
  standard: (sec) => {
    const p = wave01(sec, 4.0, 0.6)
    return (
      <>
        <Axes ox={44} oy={34} />
        <path d="M18 14 Q34 34 18 54" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M70 14 Q54 34 70 54" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="34" x2="54" y2="34" stroke={ACCENT} strokeWidth="2" />
        <circle cx="34" cy="34" r={f(2.4 + 0.9 * p)} fill={ACCENT} />
        <circle cx="54" cy="34" r={f(2.4 + 0.9 * p)} fill={ACCENT} />
        <circle cx="22" cy="34" r="2.3" fill={INK} />
        <circle cx="66" cy="34" r="2.3" fill={INK} />
      </>
    )
  },

  // 抛物线焦点与准线：动点 P 沿抛物线滑动，P 到焦点与到准线垂线段等长同步跟随
  parabola: (sec) => {
    const dy = sec < 0 ? -15 : Math.sin((sec * Math.PI * 2) / 4.8) * 19
    const py = 34 + dy
    const px = 30 + (dy * dy) / 22
    return (
      <>
        <Axes ox={30} oy={34} />
        <line x1="18" y1="10" x2="18" y2="56" stroke={INK_SOFT} strokeWidth="1.4" strokeDasharray="3 2" />
        <path d="M68 12 Q14 34 68 56" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1={f(py)} x2={f(px)} y2={f(py)} stroke={ACCENT} strokeWidth="1.6" strokeDasharray="3 2" />
        <line x1="42" y1="34" x2={f(px)} y2={f(py)} stroke={ACCENT} strokeWidth="1.6" />
        <circle cx="42" cy="34" r="2.6" fill={INK} />
        <circle cx={f(px)} cy={f(py)} r="3.1" fill={ACCENT} />
      </>
    )
  },
}
