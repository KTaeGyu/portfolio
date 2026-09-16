import { useEffect, useRef } from 'react'
import type { Project } from '../data/types'

type Props = {
  /** null 이면 닫힌 상태다 */
  project: Project | null
  onClose: () => void
}

/**
 * 프로젝트 한 건의 전문. 카드 골격 다섯 칸(문제 → 판단 → 한 일 → 결과 → 배운 점)이
 * 여기서 펴진다. 겉면은 30초 스캔용이고 이 안은 관심이 생긴 사람용이다.
 *
 * 브라우저 기본 `<dialog>` 를 쓴다 — ESC 닫기·배경 어둡게·포커스 가두기가 따라온다.
 * 직접 만들면 그것들을 손으로 짜야 하고 빠뜨리기 쉽다.
 */
export function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (project && !el.open) el.showModal()
    if (!project && el.open) el.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      // 배경(::backdrop)을 누르면 닫는다 — 눌린 것이 dialog 자신일 때가 그 경우다
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      {project && (
        <article className="sheet__body">
          <div className="sheet__caption">
            <span>
              {project.kind} · {project.period}
            </span>
            <button type="button" className="sheet__close" onClick={onClose}>
              닫기 ✕
            </button>
          </div>

          <h2 id="sheet-title" className="sheet__title">
            {project.title}
          </h2>
          <p className="sheet__summary">{project.summary}</p>

          <div className="sheet__fields">
            <div className="field">
              <div className="field__label">무엇이 문제였나</div>
              <p className="field__body">{project.problem}</p>
            </div>

            {/* 판단이 이 사이트에서 제일 값이 나가는 칸이다 — 문제 바로 다음에 둔다 */}
            {project.decision && (
              <div className="field">
                <div className="field__label">갈림길에서 무엇을 골랐나</div>
                <p className="field__body">{project.decision}</p>
              </div>
            )}

            <div className="field">
              <div className="field__label">내가 맡은 일</div>
              <p className="field__body case__role">{project.role}</p>
              <ul className="case__approach">
                {project.approach.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            {/* 못 잰 값으로 칸을 채우지 않는다 — 없으면 줄째로 사라진다 */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="field">
                <div className="field__label">결과</div>
                <div className="case__figs">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <b>{metric.value}</b>
                      <small>{metric.label}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.learned && (
              <div className="field">
                <div className="field__label">배운 점</div>
                <p className="field__body">{project.learned}</p>
              </div>
            )}
          </div>

          <div className="chips case__stack">
            {project.stack.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>

          {project.links && project.links.length > 0 && (
            <div className="case__links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </article>
      )}
    </dialog>
  )
}
