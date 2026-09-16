import { useState } from 'react'
import type { Project } from '../data/types'
import { projectGlyphs } from '../data/roles'
import { Section } from './Section'

/** 접었을 때 보이는 개수. 줄이 아니라 개수로 잡는다 — 폭이 좁아져도 예측대로 움직인다 */
const FOLDED = 3

type Props = {
  items: Project[]
  /** 전문은 모달에서 편다 — 모달은 App 이 하나만 들고 있다 */
  onOpen: (project: Project) => void
}

/**
 * 「전체 프로젝트」. 앞의 셋에 못 든 것이 사라지지 않게 두는 자리다.
 *
 * 앨범처럼 표지를 깔아 한눈에 개수와 갈래가 보이게 한다. 겉면은 표지 · 제목 · 기간까지고,
 * 본문은 누르면 모달에서 편다 — 여기서 길어지면 앞의 셋을 고른 뜻이 없어진다.
 * 백엔드는 스크린샷이 안 나오니 표지는 「무엇이 무엇으로 바뀌었나」 그림으로 대신한다.
 */
export function AllProjects({ items, onOpen }: Props) {
  const [open, setOpen] = useState(false)
  const shown = open ? items : items.slice(0, FOLDED)
  const rest = items.length - shown.length

  return (
    <Section id="all" title="전체 프로젝트">
      <ul className="album">
        {shown.map((project) => {
          const glyph = projectGlyphs[project.id]

          return (
            <li key={project.id}>
              <button
                type="button"
                className="album__tile"
                onClick={() => onOpen(project)}
              >
                {/*
                  TODO — 표지 이미지. 팀·개인 프로젝트는 캡처나 컨셉 이미지를 넣을 수 있다.
                  업무 넷은 사내 화면이라 못 넣는다 — 도형 그림이 그대로 간다.
                */}
                <span className="album__cover" aria-hidden="true">
                  <span className="album__category">
                    {glyph?.category ?? project.kind}
                  </span>
                  {glyph ? (
                    <span className="album__glyph">
                      <small>{glyph.before}</small>
                      <b>{glyph.center}</b>
                      <small>{glyph.after}</small>
                    </span>
                  ) : (
                    <span className="album__glyph album__glyph--plain">
                      <b>{project.title.slice(0, 1)}</b>
                    </span>
                  )}
                </span>

                <span className="album__body">
                  <strong>{project.title}</strong>
                  <span className="album__summary">{project.summary}</span>
                  <span className="album__meta">
                    <span>{project.period}</span>
                    <span>{project.kind}</span>
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* 접혀 있어도 전체 규모가 전달되게 남은 개수를 적는다 */}
      {rest > 0 && (
        <button type="button" className="album__more" onClick={() => setOpen(true)}>
          나머지 {rest}건 더보기 →
        </button>
      )}
    </Section>
  )
}
