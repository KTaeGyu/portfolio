import { profile } from '../data/profile'
import type { RoleView } from '../data/roles'

type Props = {
  role: RoleView
  /** 통과한 창에서만 「다른 자리로 보기」가 뜻이 있다 */
  onChangeRole: () => void
}

export function Hero({ role, onChangeRole }: Props) {
  return (
    <header className="hero" id="top">
      <div className="hero__kicker">DESIGN. BUILD. OPERATE.</div>
      {/* 자리마다 다른 문장이 온다. 사실은 같고 앞에 오는 것만 다르다 */}
      <h1 className="hero__headline">
        {role.headline.split('\n').map((line, i) => (
          <span key={line} className={i > 0 ? 'hero__headline-accent' : undefined}>
            {line}
          </span>
        ))}
      </h1>
      <p className="hero__lede">{role.lede}</p>

      <div className="rolebar">
        <b className="rolebar__badge">{role.label}</b>
        <span className="rolebar__note">자리에 맞춰 앞에 오는 것이 다릅니다.</span>
        <button type="button" className="rolebar__change" onClick={onChangeRole}>
          다른 자리로 보기
        </button>
      </div>

      <p className="sr-only">
        {profile.name} · {profile.headline}
      </p>
    </header>
  )
}
