import type { Course, Check } from '../course'
const slope: Check = {
  prompt: '向右走 2 格，升高 6 格。平均每向右 1 格升高多少？',
  options: ['3 格', '6 格', '12 格'],
  right: 0,
  explain: '把升高的 6 格平均分给横向的 2 格，6 除以 2 得 3。',
  review: 'rise',
}
const rule: Check = {
  prompt: '平方函数在横坐标 4 处的斜率，用哪一个算式？',
  options: ['4 × 4', '2 × 4'],
  right: 1,
  explain: '函数值是横坐标的平方，斜率是横坐标的两倍。',
  review: 'rules',
}
const line: Check = {
  prompt: '直线 $y=3x+1$ 经过横坐标为 1 的点。这个点的纵坐标是多少？',
  options: ['3', '4', '1'],
  right: 1,
  explain: '把 1 放在 x 的位置，先算 3 × 1，再加 1。切线也要经过指定的点。',
  review: 'line',
}
export const diffCourse: Course =   {
    id: 'diff',
    title: '导数与切线',
    steps: [
      {
        id: 'rise',
        title: '从坡道到斜率',
        body: '走同样的水平距离，升得越高，坡就越陡。斜率表示向右每走 1 格，高度平均改变几格。下降时斜率是负的。用 k 表示斜率，÷ 表示除以。',
        task: '拖动橙点，观察横着走了多远、竖着升了多高。≈ 表示约等于。',
        lab: 'slope',
        initial: [3, 2],
        quiz: {
          kind: 'number',
          prompt: '一段直坡向右走 3 米，升高 6 米。斜率是多少？',
          answer: 2,
          hints: ['算平均每米升高多少。', '用升高的距离除以向右的距离。'],
          why: '$6÷3=2$，每向右 1 米就升高 2 米。',
          check: slope,
        },
      },
      {
        id: 'secant',
        title: '两点连成割线',
        body: '弯坡各处的陡峭程度不同。用 $y=x^2$ 模拟弯坡，横坐标 x 乘自己得到高度 y。曲线上不同的两点 P 和 Q 连成的直线叫割线，它的斜率表示这段路的平均变化率。',
        lab: 'secant',
        initial: [1, 2],
        task: '拖动两点，或把横向间隔慢慢调到 0。橙色割线会靠近经过 P 的绿色切线，切线表示这一点的方向。',
        quiz: {
          kind: 'number',
          prompt: '固定 P 在 (1,1)，让 Q 逐渐靠近 P。斜率接近几？',
          answer: 2,
          hints: ['先重置图形。', '看看间隔为 0.1 和 0.01 时的数值。'],
          why: '2.1、2.01 越来越接近 2。这个瞬时变化率就是该点的导数。',
          check: slope,
        },
      },
      {
        id: 'limit',
        title: '从平均到瞬时',
        body: '把函数记作 f，$f(x)$ 读作“输入 x 时的函数值”。用 h 表示从 1 出发横坐标的改变量。先让 h 不等于 0。分数线表示用上面的数除以下面的数。',
        derivation: [
          ['把高度变化除以横向变化，得到割线斜率。', '\\dfrac{(1+h)^2-1}{h}'],
          ['把两个 (1+h) 相乘，展开后减去 1。', '\\dfrac{2h+h^2}{h}'],
          ['每项都有 h。因为 h 不为 0，可以约掉它。', '2+h'],
          [
            '当 h 越来越接近 0，结果越来越接近 2。右上角一撇表示求导，读作“f 在 1 处的导数”。',
            "f'(1)=2",
          ],
        ],
      },
      {
        id: 'rules',
        title: '学会基础求导',
        body: '把刚才的起点 1 换成任意横坐标 x，就能得到各处的斜率。把横坐标变成该处斜率的函数，叫导函数。',
        derivation: [
          ['平方项展开并约掉非零的 h。', '\\dfrac{(x+h)^2-x^2}{h}=2x+h'],
          ['让 h 趋近 0，平方的导数就是横坐标的两倍。', "(x^2)'=2x"],
          ['常数的高度不变，导数为 0。直线的斜率不变。', "(5)'=0,\\quad (3x)'=3"],
          ['相加的各项可以分别求导，再相加。', "(x^2+3x+5)'=2x+3"],
        ],
        quiz: {
          kind: 'number',
          prompt: "$f(x)=x^2$，那么 $f'(3)$ 是多少？",
          answer: 6,
          hints: ['这是在问斜率，不是高度。', '用 2 乘横坐标。'],
          why: '$2×3=6$，高度才是 9。',
          check: rule,
        },
      },
      {
        id: 'line',
        title: '写出切线方程',
        body: '求 $y=x^2$ 在横坐标 1 处的切线。一条直线可以写成 $y=kx+d$，k 表示斜率，d 是它穿过竖轴时的高度。',
        derivation: [
          ['先求高度，确定切点。', '1^2=1,\\quad P=(1,1)'],
          ['求导，确定方向。', "k=f'(1)=2×1=2"],
          ['切线也要经过这个点。把 x 和 y 都换成 1。', '1=2×1+d'],
          ['两边都减 2，得到 d。', 'd=1-2=-1'],
        ],
        quiz: {
          kind: 'math',
          prompt: '把 k 和 d 填回直线式。请输入等号右边的一次式。',
          answer: '2x-1',
          hints: ['用 2 替换 k。', '加上 −1 也就是减去 1。'],
          why: '切线是 $y=2x-1$，代入 1 得到 1，斜率也是 2。',
          check: line,
        },
      },
      {
        id: 'test-rate',
        title: '独立练习 · 求导',
        body: '已知 $f(x)=x^2+3x+1$。',
        independent: true,
        quiz: {
          kind: 'number',
          prompt: "求 $f'(2)$。",
          answer: 7,
          why: '导函数为 $2x+3$，代入 2 得 7。',
          check: rule,
        },
      },
      {
        id: 'test-line',
        title: '独立练习 · 切线',
        body: '已知 $y=x^2$。',
        independent: true,
        quiz: {
          kind: 'math',
          prompt: '求曲线在横坐标 2 处的切线方程。请输入等号右边的一次式。',
          answer: '4x-4',
          why: '切点是 (2,4)，斜率是 4。$4=4×2+d$，所以 $d=-4$，得到 $y=4x-4$。',
          check: line,
        },
      },
    ],
  }
