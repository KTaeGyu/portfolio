import { useCallback, useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Gate } from './components/Gate'
import { RolePicker } from './components/RolePicker'
import { Explorer } from './components/Explorer'
import { AllProjects } from './components/AllProjects'
import { ProjectDialog } from './components/ProjectDialog'
import { Career } from './components/Career'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { workProjects, sideProjects } from './data/projects'
import type { Project } from './data/types'
import { profile } from './data/profile'
import { roles, type RoleId } from './data/roles'
import { resumeUrl, gateStorageKey } from './data/site'

const allProjects = [...workProjects, ...sideProjects]

function readRoleFromUrl(): RoleId | null {
  const value = new URLSearchParams(window.location.search).get('role')
  return roles.some((role) => role.id === value) ? (value as RoleId) : null
}

/** 창을 닫으면 지워지는 것이 의도다. 사생활 모드에서는 던지므로 감싼다 */
function readPassed(): boolean {
  try {
    return sessionStorage.getItem(gateStorageKey) === '1'
  } catch {
    return false
  }
}

export default function App() {
  /**
   * 들어오는 문이 둘이다.
   *  · 링크에 자리가 박혀 있으면 — 비밀번호 없이 바로 본문
   *  · 아니면 — 통과한 창인지 보고, 아니면 자물쇠
   *
   * 🔴 통과 사실은 «비밀번호를 넣은 순간에만» 적는다.
   *    링크로 들어온 것은 통과가 아니다 — 파라미터를 지우면 다시 자물쇠다.
   */
  const [roleId, setRoleId] = useState<RoleId | null>(readRoleFromUrl)
  const [passed, setPassed] = useState(readPassed)
  /** 모달에 펴 둔 프로젝트. null 이면 닫혀 있다 */
  const [detail, setDetail] = useState<Project | null>(null)

  const pickRole = useCallback((id: RoleId) => {
    setRoleId(id)
    // 지금 보고 있는 자리 그대로 주소를 복사해 보낼 수 있게 한다
    const url = new URL(window.location.href)
    url.searchParams.set('role', id)
    window.history.replaceState(null, '', url)
    window.scrollTo(0, 0)
  }, [])

  const changeRole = useCallback(() => {
    setRoleId(null)
    const url = new URL(window.location.href)
    url.searchParams.delete('role')
    window.history.replaceState(null, '', url)
    window.scrollTo(0, 0)
  }, [])

  const pass = useCallback(() => {
    try {
      sessionStorage.setItem(gateStorageKey, '1')
    } catch {
      // 저장을 못 해도 이번 화면은 열어 준다
    }
    setPassed(true)
  }, [])

  // 뒤로 가기로 주소가 바뀌면 화면도 따라간다
  useEffect(() => {
    function sync() {
      setRoleId(readRoleFromUrl())
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const role = roles.find((item) => item.id === roleId)

  const header = (
    <header className="topbar">
      <span className="topbar__name">
        {profile.name}
        <span className="topbar__role"> · Backend Developer</span>
      </span>
      {resumeUrl && (
        <a className="topbar__resume" href={resumeUrl} target="_blank" rel="noreferrer">
          이력서 (Notion) ↗
        </a>
      )}
    </header>
  )

  if (!role) {
    return (
      <div className="page page--narrow">
        {header}
        {passed ? <RolePicker onPick={pickRole} /> : <Gate onPass={pass} />}
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    )
  }

  return (
    <>
      <Nav />
      <div className="page">
        {header}
        {/*
          프로젝트가 경력보다 앞이다 — 채용 담당자가 먼저 보는 것이 그쪽이다.
          앞에는 자리에 맞는 셋만 두고, 나머지는 「전체 프로젝트」로 내린다.
        */}
        <Hero role={role} onChangeRole={changeRole} />
        <main>
          {/* key — 자리가 바뀌면 고른 프로젝트도 첫 칸으로 되돌린다 */}
          <Explorer key={role.id} role={role} pool={allProjects} onOpen={setDetail} />
          <Skills role={role} />
          <AllProjects items={allProjects} onOpen={setDetail} />
          <Career />
          <About />
          <Contact />
        </main>
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
      {/* 모달은 하나만 둔다 — 대표 프로젝트와 전체 프로젝트가 같이 쓴다 */}
      <ProjectDialog project={detail} onClose={() => setDetail(null)} />
    </>
  )
}
