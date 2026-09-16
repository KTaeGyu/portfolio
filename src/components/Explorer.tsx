import { useState } from 'react'
import type { Project } from '../data/types'
import { projectGlyphs, type RoleView } from '../data/roles'

type Props = {
  role: RoleView
  /** 고를 수 있는 전부. featured 는 여기서 id 로 찾는다 */
  pool: Project[]
}

/**
 * 왼쪽에 대표 셋, 오른쪽에 고른 하나의 상세.
 *
 * 프로젝트가 늘어도 화면이 길어지지 않는 것이 이 구조를 고른 이유다 —
 * 늘어나는 것은 「전체 프로젝트」 쪽이고 여기는 언제나 셋이다.
 */
export function Explorer({ role, pool }: Props) {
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

        <details className="case__more">
          <summary>내가 맡은 일 보기 ↗</summary>
          <p className="case__role">{current.role}</p>
          <ul className="case__approach">
            {current.approach.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>

        {current.decision && (
          <details className="case__more">
            <summary>갈림길에서 무엇을 골랐나 ↗</summary>
            <p>{current.decision}</p>
          </details>
        )}

        <div className="chips case__stack">
          {current.stack.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>

        {current.links && current.links.length > 0 && (
          <div className="case__links">
            {current.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </article>
    </section>
  )
}
