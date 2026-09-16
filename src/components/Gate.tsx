import { useState } from 'react'
import { gatePassword } from '../data/site'

type Props = { onPass: () => void }

/**
 * 링크(`?role=…`)도 없고 이 창에서 통과한 적도 없을 때 나오는 화면.
 *
 * ⚠️ 이 검사는 클라이언트에서 일어난다. 막는 것은 «우연히 흘러든 사람»뿐이고,
 * 소스를 여는 사람은 못 막는다. 자세한 것은 data/site.ts 주석에 있다.
 */
export function Gate({ onPass }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (value === gatePassword) {
      setError('')
      onPass()
    } else {
      setError('비밀번호가 다릅니다.')
      setValue('')
    }
  }

  return (
    <section className="gate">
      <div className="gate__kicker">PRIVATE</div>
      <h1 className="gate__title">받으신 링크로 들어와 주세요.</h1>
      <p className="gate__lead">
        링크가 없으시면 비밀번호를 넣어 주세요. 이 창에서는 한 번만 넣으면 됩니다.
      </p>
      <form className="gate__form" onSubmit={submit}>
        <label className="sr-only" htmlFor="gate-pw">
          비밀번호
        </label>
        <input
          id="gate-pw"
          className="gate__input"
          type="password"
          autoComplete="off"
          placeholder="비밀번호"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="button button--primary" type="submit">
          들어가기
        </button>
      </form>
      <p className="gate__error" role="alert">
        {error}
      </p>
    </section>
  )
}
