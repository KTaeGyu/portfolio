import { useState } from 'react'
import type { Project } from '../data/types'
import { projectGlyphs, type RoleView } from '../data/roles'

type Props = {
  role: RoleView
  /** 고를 수 있는 전부. featured 는 여기서 id 로 찾는다 */
  pool: Project[]
  /** 전문은 모달에서 편다 — 모달은 App 이 하나만 들고 있다 */
  onOpen: (project: Project) => void
}

/** 겉면에는 판단의 첫 문장만 보인다. 나머지는 모달에서 읽는다 */
function firstSentence(text: string) {
  const end = text.indexOf('. ')
  return end === -1 ? text : text.slice(0, end + 1)
}

/**
 * 왼쪽에 대표 셋, 오른쪽에 고른 하나의 상세.
 *
 * 프로젝트가 늘어도 화면이 길어지지 않는 것이 이 구조를 고른 이유다 —
 * 늘어나는 것은 「전체 프로젝트」 쪽이고 여기는 언제나 셋이다.
 */
export function Explorer({ role, pool, onOpen }: Props) {
  const featured = role.featured
    .map((id) => pool.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  // 자리가 바뀌면 App 이 key 로 이 컴포넌트를 새로 띄운다 — 첫 칸부터 다시 시작한다
  const [index, setIndex] = useState(0)

  const current = featured[index]
  if (!current) return null

  const glyph = projectGlyphs[current.id]

  return (
    <section className="explorer" id="work">
      <div className="explorer__list">
        <div className="explorer__list-head">
          <span>SELECTED WORK</span>
          <span>
            {role.label} — {featured.length}
          </span>
        </div>
        {featured.map((project, i) => (
          <button
            key={project.id}
            type="button"
            className="explorer__item"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <small>
              {String(i + 1).padStart(2, '0')} / {project.kind}
            </small>
            <strong>{project.title}</strong>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
        <a className="explorer__more" href="#all">
          전체 프로젝트 {pool.length}건 →
        </a>
      </div>

      <article className="case" aria-live="polite">
        <div className="case__caption">
          <span>{glyph?.category ?? current.kind}</span>
          <span>{current.period}</span>
        </div>

        {glyph && (
          <div className="case__art" aria-hidden="true">
            <span>{glyph.before}</span>
            <div className="case__orbit">
              <span>{glyph.center}</span>
            </div>
            <span>{glyph.after}</span>
          </div>
        )}

        <h2 className="case__title">{current.summary}</h2>
        <p className="case__problem">{current.problem}</p>

        {/* 못 잰 값으로 칸을 채우지 않는다 — 없으면 줄째로 사라진다 */}
        {current.metrics && current.metrics.length > 0 && (
          <div className="case__figs">
            {current.metrics.map((metric) => (
              <div key={metric.label}>
                <b>{metric.value}</b>
                <small>{metric.label}</small>
              </div>
            ))}
          </div>
        )}

        {/* 안 눌러 보는 사람에게도 「판단을 적어 뒀다」까지는 남긴다 */}
        {current.decision && (
          <p className="case__peek">
            <b>갈림길</b> {firstSentence(current.decision)}
          </p>
        )}

        <button type="button" className="case__open" onClick={() => onOpen(current)}>
          상세 보기 →
        </button>

        <div className="chips case__stack">
          {current.stack.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </article>
    </section>
  )
}
