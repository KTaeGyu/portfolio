import type { Project } from '../data/types'
import { Section } from './Section'

type Props = { items: Project[] }

/**
 * 「전체 프로젝트」. 앞의 셋에 못 든 것이 사라지지 않게 두는 자리다.
 * 한 건에 한 줄씩만 준다 — 여기서 길어지면 앞의 셋을 고른 뜻이 없어진다.
 */
export function AllProjects({ items }: Props) {
  return (
    <Section id="all" title="전체 프로젝트">
      <ol className="all">
        {items.map((project) => (
          <li key={project.id} className="all__row">
            <div className="all__head">
              <h3>{project.title}</h3>
              <span className="all__kind">{project.kind}</span>
            </div>
            <p className="all__summary">{project.summary}</p>
            <div className="all__meta">
              <span>{project.period}</span>
              <span>{project.role}</span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
