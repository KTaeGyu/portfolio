import { roles, type RoleId } from '../data/roles'

type Props = { onPick: (id: RoleId) => void }

/** 비밀번호를 통과한 사람에게만 보인다. 링크로 온 사람은 여기를 거치지 않는다 */
export function RolePicker({ onPick }: Props) {
  return (
    <section className="picker">
      <div className="picker__kicker">어느 자리로 보시겠습니까?</div>
      <div className="picker__grid">
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            className="picker__card"
            onClick={() => onPick(role.id)}
          >
            <strong>{role.label}</strong>
            <small>{role.blurb}</small>
          </button>
        ))}
      </div>
    </section>
  )
}
