import { ACCENT, ACCENT_SOFT, Axes, FILL_SOFT, GRID, INK, INK_SOFT, f, wave01, type ThumbRenderer } from './shared'

export const band0Thumbs: Record<string, ThumbRenderer> = {
// ==================== 0～40 分 ====================

  // 集合：元素圆片在两圆与交集区间滑入滑出
  sets: (sec) => {
    const x = sec < 0 ? 44 : 44 + Math.sin((sec * Math.PI * 2) / 4.2) * 14
    return (
      <>
        <circle cx="34" cy="33" r="18" fill={FILL_SOFT} fillOpacity="0.65" stroke={INK} strokeWidth="1.8" />
        <circle cx="54" cy="33" r="18" fill={ACCENT_SOFT} fillOpacity="0.65" stroke={ACCENT} strokeWidth="1.8" />
        <circle cx={f(x)} cy="33" r="3.4" fill={Math.abs(x - 44) < 7 ? INK : ACCENT} />
      </>
    )
  },

  // 补集：全集框内集合 A 圈出，外侧补集区域柔和呼吸点亮
  complement: (sec) => {
    const p = wave01(sec, 4.2, 0.7)
    const op = 0.25 + 0.55 * p
    return (
      <>
        <rect x="14" y="13" width="60" height="40" rx="6" fill={FILL_SOFT} fillOpacity={f(op)} stroke={INK} strokeWidth="1.5" />
        <circle cx="44" cy="33" r="13" fill="#ffffff" stroke={ACCENT} strokeWidth="1.8" />
        <circle cx="24" cy="23" r="2.4" fill={INK} opacity={f(0.45 + 0.55 * p)} />
        <circle cx="64" cy="43" r="2.4" fill={INK} opacity={f(0.45 + 0.55 * p)} />
      </>
    )
  },

  // 子集：小范围子集在内平滑缩放，始终被父集包含
  subset: (sec) => {
    const r = sec < 0 ? 11 : 8.5 + 4 * wave01(sec, 4.4)
    return (
      <>
        <circle cx="44" cy="33" r="21" fill={FILL_SOFT} fillOpacity="0.65" stroke={INK_SOFT} strokeWidth="1.6" />
        <circle cx="44" cy="35" r={f(r)} fill="#ffffff" stroke={ACCENT} strokeWidth="1.9" />
      </>
    )
  },

  // 常用逻辑（充分必要）：小范围圆向右推出大范围圆，脉冲点沿箭头滑行
  logicUse: (sec) => {
    const t = sec < 0 ? 0.65 : (sec % 3.6) / 3.6
    const dotX = 33 + t * 20
    return (
      <>
        <circle cx="24" cy="33" r="11" fill={FILL_SOFT} stroke={INK} strokeWidth="1.7" />
        <circle cx="64" cy="33" r="14" fill="#ffffff" stroke={INK_SOFT} strokeWidth="1.6" />
        <line x1="36" y1="33" x2="48" y2="33" stroke={ACCENT} strokeWidth="1.9" strokeLinecap="round" />
        <polyline points="45,29 49,33 45,37" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={f(dotX)} cy="33" r="2.4" fill={ACCENT} />
      </>
    )
  },

  // 读表：列联表先标整列分母，再点亮交叉格分子
  dataTable: (sec) => {
    const cyc = sec < 0 ? 0.65 : (sec % 4.0) / 4.0
    const colOn = cyc >= 0.12
    const cellOn = cyc >= 0.45
    return (
      <>
        <rect x="16" y="13" width="56" height="40" rx="5" fill="#ffffff" stroke={INK_SOFT} strokeWidth="1.5" />
        {colOn && <rect x="37" y="14" width="17" height="38" fill={FILL_SOFT} fillOpacity="0.85" />}
        {cellOn && <rect x="38" y="27" width="15" height="12" rx="2" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.4" />}
        <line x1="16" y1="26" x2="72" y2="26" stroke={GRID} strokeWidth="1.2" />
        <line x1="16" y1="39" x2="72" y2="39" stroke={GRID} strokeWidth="1.2" />
        <line x1="37" y1="13" x2="37" y2="53" stroke={GRID} strokeWidth="1.2" />
        <line x1="54" y1="13" x2="54" y2="53" stroke={GRID} strokeWidth="1.2" />
      </>
    )
  },

  // 古典概型枚举：3×3 样本点格网依次扫描符合条件的有利结果
  classicProb: (sec) => {
    const active = sec < 0 ? 4 : Math.floor((sec * 2.2) % 9)
    const fav = new Set([0, 3, 4, 7])
    return (
      <>
        <rect x="18" y="11" width="52" height="44" rx="6" fill="#ffffff" stroke={INK_SOFT} strokeWidth="1.4" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const cx = 30 + (i % 3) * 14
          const cy = 21 + Math.floor(i / 3) * 12
          const isCur = i === active
          const isFav = fav.has(i)
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={isCur ? '3.6' : isFav ? '2.8' : '2.1'}
              fill={isCur ? ACCENT : isFav ? INK : GRID}
            />
          )
        })}
      </>
    )
  },

  // 中位数：5 根柱状数据由小到大排列，正中第 3 根琥珀高亮并轻抬
  median: (sec) => {
    const hs = [14, 21, 29, 36, 42]
    const p = wave01(sec, 4.0, 0.8)
    return (
      <>
        <line x1="12" y1="53" x2="76" y2="53" stroke={GRID} strokeWidth="1.2" />
        {hs.map((h, i) => {
          const mid = i === 2
          const curH = mid ? h + p * 4 : h
          return (
            <rect
              key={i}
              x={16 + i * 12}
              y={f(53 - curH)}
              width="8"
              height={f(curH)}
              rx="2.5"
              fill={mid ? ACCENT : FILL_SOFT}
              stroke={mid ? ACCENT : INK_SOFT}
              strokeWidth="1.2"
            />
          )
        })}
      </>
    )
  },

  // 天平解方程：杠杆轻轻摆动归于水平平衡
  balance: (sec) => {
    const ang = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.2) * 9
    const rad = (ang * Math.PI) / 180
    const lx = 44 - 24 * Math.cos(rad), ly = 32 - 24 * Math.sin(rad)
    const rx = 44 + 24 * Math.cos(rad), ry = 32 + 24 * Math.sin(rad)
    return (
      <>
        <polygon points="44,33 36,52 52,52" fill={FILL_SOFT} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <line x1={f(lx)} y1={f(ly)} x2={f(rx)} y2={f(ry)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <rect x={f(lx - 6)} y={f(ly - 8)} width="12" height="7" rx="2" fill={ACCENT} />
        <rect x={f(rx - 6)} y={f(ry - 8)} width="12" height="7" rx="2" fill={INK} />
      </>
    )
  },

  // 把式子看成正方形 (x-2)^2：正方形边长收缩，剩余内框随之缩放
  factor: (sec) => {
    const inner = sec < 0 ? 22 : 12 + 16 * wave01(sec, 4.4)
    return (
      <>
        <rect x="24" y="13" width="40" height="40" rx="3" fill={FILL_SOFT} stroke={INK_SOFT} strokeWidth="1.4" />
        <rect x="24" y="13" width={f(inner)} height={f(inner)} rx="2.5" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.9" />
        <line x1={f(24 + inner)} y1="13" x2={f(24 + inner)} y2="53" stroke={INK_SOFT} strokeWidth="1.1" strokeDasharray="2.5 2" />
        <line x1="24" y1={f(13 + inner)} x2="64" y2={f(13 + inner)} stroke={INK_SOFT} strokeWidth="1.1" strokeDasharray="2.5 2" />
      </>
    )
  },

  // 复数平面：复向量绕原点微幅摆动并投影实部、虚部
  complex: (sec) => {
    const a = sec < 0 ? 0.65 : 0.65 + Math.sin((sec * Math.PI * 2) / 4.6) * 0.42
    const ox = 28, oy = 46, r = 30
    const px = ox + r * Math.cos(a), py = oy - r * Math.sin(a)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <line x1={f(px)} y1={f(py)} x2={f(px)} y2={oy} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <line x1={ox} y1={oy} x2={f(px)} y2={f(py)} stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={f(px)} cy={f(py)} r="3" fill={ACCENT} />
      </>
    )
  },

  // 共轭复数翻折：点关于实轴上下镜像翻折
  mirror: (sec) => {
    const dy = sec < 0 ? 15 : 8 + 10 * wave01(sec, 4.2)
    return (
      <>
        <Axes ox={26} oy={33} />
        <line x1="56" y1={f(33 - dy)} x2="56" y2={f(33 + dy)} stroke={INK_SOFT} strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1="26" y1="33" x2="56" y2={f(33 - dy)} stroke={INK} strokeWidth="1.9" />
        <line x1="26" y1="33" x2="56" y2={f(33 + dy)} stroke={ACCENT} strokeWidth="1.9" />
        <circle cx="56" cy={f(33 - dy)} r="2.9" fill={INK} />
        <circle cx="56" cy={f(33 + dy)} r="2.9" fill={ACCENT} />
      </>
    )
  },

  // 平面坐标：动点 (x, y) 移动，横纵坐标投影线实时跟随
  coordinates: (sec) => {
    const p = sec < 0 ? 0.65 : (sec * Math.PI * 2) / 4.6
    const ox = 24, oy = 48
    const px = sec < 0 ? 60 : 54 + Math.cos(p) * 14
    const py = sec < 0 ? 20 : 24 + Math.sin(p) * 10
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <line x1={f(px)} y1={f(py)} x2={f(px)} y2={oy} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <line x1={ox} y1={f(py)} x2={f(px)} y2={f(py)} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <line x1={ox} y1={oy} x2={f(px)} y2={f(py)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(px)} cy={f(py)} r="3.1" fill={ACCENT} />
      </>
    )
  },

  // 基底分解：合向量沿横纵双基底实时伸缩分解
  basis: (sec) => {
    const ox = 22, oy = 48
    const dx = sec < 0 ? 38 : 26 + 20 * wave01(sec, 4.4)
    const dy = sec < 0 ? 26 : 16 + 16 * wave01(sec + 1.1, 4.4)
    return (
      <>
        <Axes ox={ox} oy={oy} />
        <line x1={ox} y1={oy} x2={f(ox + dx)} y2={oy} stroke={ACCENT} strokeWidth="2.1" strokeLinecap="round" />
        <line x1={f(ox + dx)} y1={oy} x2={f(ox + dx)} y2={f(oy - dy)} stroke={ACCENT} strokeWidth="1.8" strokeDasharray="3 2" />
        <line x1={ox} y1={oy} x2={f(ox + dx)} y2={f(oy - dy)} stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        <circle cx={f(ox + dx)} cy={f(oy - dy)} r="2.9" fill={INK} />
      </>
    )
  },

  // 函数输入与输出：输入 x 沿横轴滑动，输出 f(x) 实时投影到纵轴
  input: (sec) => {
    const u = sec < 0 ? 0.62 : 0.18 + 0.68 * wave01(sec, 4.6)
    const px = 22 + u * 50
    const py = 48 - (10 + 28 * Math.sin(u * Math.PI * 0.85))
    return (
      <>
        <Axes ox={22} oy={48} />
        <path d="M22 40 Q47 8 72 26" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(px)} y1="48" x2={f(px)} y2={f(py)} stroke={ACCENT} strokeWidth="1.4" strokeDasharray="2.5 2" />
        <line x1="22" y1={f(py)} x2={f(px)} y2={f(py)} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <circle cx={f(px)} cy="48" r="2.4" fill={INK} />
        <circle cx={f(px)} cy={f(py)} r="3.1" fill={ACCENT} />
      </>
    )
  },

  // 函数单调性：动点沿起伏曲线爬升/下降，切线方向同步变化
  rise: (sec) => {
    const t = sec < 0 ? 0.68 : 0.15 + 0.72 * wave01(sec, 4.8)
    const x = 16 + t * 58
    const y = 36 - 13 * Math.sin(t * Math.PI * 1.9) - 10 * (t - 0.5)
    const dyDx = (-13 * Math.PI * 1.9 * Math.cos(t * Math.PI * 1.9) - 10) / 58
    const dx = 11
    return (
      <>
        <Axes ox={20} oy={50} />
        <path d="M16 40 C28 14, 40 54, 52 40 C60 30, 66 18, 74 14" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(x - dx)} y1={f(y - dyDx * dx)} x2={f(x + dx)} y2={f(y + dyDx * dx)} stroke={ACCENT} strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx={f(x)} cy={f(y)} r="3" fill={ACCENT} />
      </>
    )
  },

  // 函数值正负：动点跨过 x 轴零点，上方墨绿、下方琥珀交替切换
  sign: (sec) => {
    const u = sec < 0 ? 0.65 : wave01(sec, 4.2)
    const x = 18 + u * 52
    const y = 48 - u * 30
    const above = y < 34
    return (
      <>
        <Axes ox={24} oy={34} />
        <line x1="16" y1="50" x2="72" y2="16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="42" cy="34" r="2.5" fill={INK_SOFT} />
        <line x1={f(x)} y1="34" x2={f(x)} y2={f(y)} stroke={above ? INK : ACCENT} strokeWidth="1.8" />
        <circle cx={f(x)} cy={f(y)} r="3.2" fill={above ? INK : ACCENT} />
      </>
    )
  },

  // 数列通项：5 个离散阶梯点依次脉冲点亮
  sequence: (sec) => {
    const active = sec < 0 ? 3 : Math.floor((sec * 1.4) % 5)
    return (
      <>
        <Axes ox={16} oy={52} />
        {[0, 1, 2, 3, 4].map((i) => {
          const cx = 24 + i * 12
          const cy = 44 - i * 7.5
          const on = i === active
          return (
            <g key={i}>
              <line x1={cx} y1="52" x2={cx} y2={f(cy)} stroke={on ? ACCENT : GRID} strokeWidth="1.3" strokeDasharray="2 2" />
              <circle cx={cx} cy={f(cy)} r={on ? '3.4' : '2.4'} fill={on ? ACCENT : INK} />
            </g>
          )
        })}
      </>
    )
  },

  // 幂与指数起步：指数点沿曲线加速攀升
  power: (sec) => {
    const u = sec < 0 ? 0.72 : 0.12 + 0.78 * wave01(sec, 4.4)
    const x = 16 + u * 54
    const y = 50 - 3.5 * Math.pow(2.4, u * 2.7)
    return (
      <>
        <Axes ox={22} oy={50} />
        <path d="M16 48 C34 46, 52 40, 70 12" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1={f(x)} y1="50" x2={f(x)} y2={f(y)} stroke={INK_SOFT} strokeWidth="1.2" strokeDasharray="2.5 2" />
        <circle cx={f(x)} cy={f(y)} r="3.1" fill={ACCENT} />
      </>
    )
  },

  // 弧度制：琥珀圆弧随角度张开，直观展示弧长与半径之比
  radian: (sec) => {
    const ang = sec < 0 ? 1.0 : 0.35 + 1.45 * wave01(sec, 4.4)
    const ox = 44, oy = 34, r = 19
    const ex = ox + r * Math.cos(-ang), ey = oy + r * Math.sin(-ang)
    return (
      <>
        <circle cx={ox} cy={oy} r={r} stroke={INK_SOFT} strokeWidth="1.5" />
        <line x1={ox} y1={oy} x2={ox + r} y2={oy} stroke={INK} strokeWidth="1.7" />
        <line x1={ox} y1={oy} x2={f(ex)} y2={f(ey)} stroke={INK} strokeWidth="1.7" />
        <path d={`M ${ox + r} ${oy} A ${r} ${r} 0 0 0 ${f(ex)} ${f(ey)}`} stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx={f(ex)} cy={f(ey)} r="2.7" fill={ACCENT} />
      </>
    )
  },

  // 中点公式：两端点反向微移，中点琥珀圆点精准锁定中心
  midpoint: (sec) => {
    const shift = sec < 0 ? 0 : Math.sin((sec * Math.PI * 2) / 4.4) * 8
    const ax = 22 + shift, ay = 46 - shift * 0.4
    const bx = 68 - shift * 0.4, by = 18 + shift * 0.6
    const mx = (ax + bx) / 2, my = (ay + by) / 2
    return (
      <>
        <Axes ox={18} oy={50} />
        <line x1={f(ax)} y1={f(ay)} x2={f(bx)} y2={f(by)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx={f(ax)} cy={f(ay)} r="2.6" fill={INK} />
        <circle cx={f(bx)} cy={f(by)} r="2.6" fill={INK} />
        <circle cx={f(mx)} cy={f(my)} r="3.3" fill={ACCENT} />
      </>
    )
  },

  // 坐标轴关键点：横轴与竖轴截距点轮流聚焦标出
  axes: (sec) => {
    const p = wave01(sec, 3.8, 0.5)
    return (
      <>
        <Axes ox={44} oy={34} />
        <ellipse cx="44" cy="34" rx="26" ry="15" stroke={INK} strokeWidth="1.8" />
        <circle cx="18" cy="34" r={f(2.4 + 1.1 * p)} fill={ACCENT} />
        <circle cx="70" cy="34" r={f(2.4 + 1.1 * p)} fill={ACCENT} />
        <circle cx="44" cy="19" r={f(2.4 + 1.1 * (1 - p))} fill={INK} />
        <circle cx="44" cy="49" r={f(2.4 + 1.1 * (1 - p))} fill={INK} />
      </>
    )
  },
}
