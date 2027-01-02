import { useState } from 'react'
import { storage } from './storage'
import { sample } from './sample'
import { Normal } from './Normal'
import { Enlarge } from './Visual'
import { ExamWalkthrough } from './ExamWalkthrough'
import { ReadPrompt } from './ReadPrompt'
import { PaperCheck } from './PaperCheck'
import { spawnCompletionStar } from './motion'

export function NormalChapter({ link }: { link: (id: string) => void }) {
  const [i, go] = useState(() => {
    try {
      return Math.min(10, Math.max(0, Number(storage.getItem('normal-step')) || 0))
    } catch {
      return 0
    }
  })
  const [dir, setDir] = useState<'' | 'next' | 'prev'>('')
  const step = sample.steps[i]
  const move = (k: number) => {
    setDir(k >= i ? 'next' : 'prev')
    go(k)
    try {
      storage.setItem('normal-step', String(k))
    } catch {}
    window.scrollTo(0, 0)
  }
  return (
    <article className="leaf focus">
      <div className="lesson-hero-bar" data-lesson-hero="true">
        <h1>{sample.name}</h1>
        <small>{i === 6 ? sample.exam : sample.book} · {i + 1}/11</small>
      </div>
      <div className="pathway pathway-multi">
        {['旗杆', '反例', '折纸', '判定', '找线', '辅助线', '真题', '推理', '证明', '迁移', '独立写'].map((s, j) => (
          <button key={s} aria-pressed={j === i} onClick={() => move(j)}>
            {s}
          </button>
        ))}
      </div>
      <div className={'step-pane' + (dir ? ' step-pane-' + dir : '')} key={i}>
        <h2>{step?.[0] || '不看图试想 · 可视化核对'}</h2>
        <p>{step?.[1] || sample.ask}</p>
        {step ? (
          <div className="hero-model-box" data-hero-model="true">
            <Enlarge>
              <Normal i={i} />
            </Enlarge>
          </div>
        ) : (
          <ExamWalkthrough
            id="normal"
            exam={sample.exam}
            ask={sample.ask}
            steps={[
              '① PA⊥底面 ABCD，AB 在底面内 ⇒ PA⊥AB。',
              '② 已知 AD⊥AB，且 PA 与 AD 在平面 PAD 内交于点 A ⇒ AB⊥平面 PAD。',
              '③ AB 在平面 PAB 内 ⇒ 平面 PAB⊥平面 PAD。',
            ]}
            result={sample.answer}
            visual={<Normal i={6} />}
            summaryText="核对证明的三个环节（含可视化原题图解）"
          />
        )}
        {i === 10 && <ReadPrompt id="normal" />}
        {i === 10 && <PaperCheck id="normal" link={link} />}
        {i === 0 && (
          <details>
            <summary>为什么也能说它垂直于不过杆脚的线？</summary>
            <p>在地面上过 B 画一条与那条线平行的直线。平移没有改变方向，比较方向时仍然是直角。线面垂直说的是平面内所有方向。</p>
          </details>
        )}
        {i === 3 && (
          <details>
            <summary>为什么两个方向足够？</summary>
            <p>把两条相交线看成地面上的两条坐标轴，可以斜着交。地面上任意位移都能分成沿这两条轴走的两段。每一段沿杆方向的投影都是零，加在一起仍为零。如果两轴平行，就不能拼出另一个方向。</p>
          </details>
        )}
        {i === 9 && (
          <details>
            <summary>核对迁移思路</summary>
            <p>BD 在平面 A₁BD 内，而前面已证明 BD⊥平面 ACC₁A₁，所以两面垂直。</p>
          </details>
        )}
      </div>
      <div className="turns">
        <button onClick={() => move(Math.max(0, i - 1))} disabled={!i}>
          上一步
        </button>
        <button
          onClick={(e) => {
            if (i === 5) spawnCompletionStar(e.currentTarget, 'normal')
            move(i === 10 ? 0 : i + 1)
          }}
        >
          {i === 10 ? '重新观察' : '下一步'}
        </button>
      </div>
    </article>
  )
}
