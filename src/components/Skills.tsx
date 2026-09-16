import { skills } from '../data/skills'
import type { RoleView } from '../data/roles'
import { Section } from './Section'

type Props = { role: RoleView }

export function Skills({ role }: Props) {
  const known = new Set(skills.flatMap((group) => group.items))

  // 이 자리에서 먼저 보일 것부터, roles.ts 에 적은 순서대로. 나머지는 아래 분류에 그대로 남는다
  const front = role.highlightSkills.filter((item) => known.has(item))

  return (
    <Section id="skills" title="기술">
      {front.length > 0 && (
        <>
          <p className="skills__note">
            {role.label} 자리에서 먼저 보실 것을 앞에 두었습니다.
          </p>
          <div className="chips skills__front">
            {front.map((item) => (
              <span key={item} className="chip chip--accent">
                {item}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="skills">
        {skills.map((group) => (
          <div key={group.category} className="skills__row">
            <div className="skills__category">{group.category}</div>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
