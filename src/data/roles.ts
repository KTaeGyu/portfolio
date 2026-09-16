/**
 * 자리마다 앞에 오는 것이 다르다.
 *
 * 🔴 규칙 하나 — «사실은 같고 순서만 바뀐다».
 * 자리에 따라 다른 프로젝트를 꺼내고 다른 문장으로 요약하되,
 * 없던 일을 만들거나 같은 일을 다르게 말하지 않는다. 그 선을 넘으면
 * 면접에서 두 판이 맞부딪힌다.
 *
 * 프로젝트 본문은 projects.ts 가 정본이다. 여기 있는 것은
 * 「어느 셋을 앞에 둘 것인가」와 「그 자리에서 어떻게 부를 것인가」뿐이다.
 */

export type RoleId = 'backend' | 'platform'

export type RoleView = {
  id: RoleId
  /** 고르는 화면과 배지에 나오는 이름 */
  label: string
  /** 고르는 화면에서 이름 밑 한 줄 */
  blurb: string
  /**
   * 첫 화면 큰 글씨. 줄바꿈은 \n 으로 둔다.
   * 백엔드는 2026-09-16 에 본인이 골랐다. 🔴 플랫폼은 아직 초안이다 — 본인 말로 받아야 한다.
   */
  headline: string
  /** 큰 글씨 아래 한 문단 */
  lede: string
  /** 앞에 세울 프로젝트 셋. projects.ts 의 id 를 쓴다 */
  featured: string[]
  /** 이 자리에서 먼저 보일 기술. skills.ts 에 있는 이름 그대로 적는다. 적은 순서대로 나온다 */
  highlightSkills: string[]
}

export const roles: RoleView[] = [
  {
    id: 'backend',
    label: '백엔드',
    blurb: '표준 계약 · 데이터 연계 · 통합 인증',
    headline: '붙일 때마다 새로 만들지 않게,\n표준부터 세웁니다.',
    lede: '한국외국어대학교 행정 시스템의 데이터 연계와 통합 인증을 맡았습니다. 시스템마다 따로 붙던 방식을 표준 계약 하나로 정해, 뒤쪽이 바뀌어도 앞쪽은 그대로 두는 일을 주로 했습니다.',
    featured: ['api-gateway', 'sso-oidc', 'legacy-consolidation'],
    // 키워드는 「표준 계약」이다 — 계약을 세우는 기술을 앞에, 그것을 구현한 기술을 뒤에 둔다
    highlightSkills: [
      'REST API 설계',
      'OIDC',
      'OAuth 2.0',
      'Spring Boot',
      'Spring Security',
      'Java',
      'JPA / Hibernate',
      'Oracle',
    ],
  },
  {
    id: 'platform',
    label: '플랫폼 · DevOps',
    blurb: '무중단 배포 · 서버 구성 · 이관',
    headline: '배포할 때마다 끊기던 것을,\n안 끊기게.',
    lede: '배포 구조와 서버 구성을 맡았습니다. 사람이 지켜보며 올리던 배포를 슬롯 전환으로 옮기고, 되돌릴 자리를 먼저 만든 뒤에 넘겼습니다.',
    featured: ['zero-downtime-deploy', 'sso-oidc', 'api-gateway'],
    highlightSkills: [
      'Linux',
      'nginx',
      'systemd',
      'Jenkins',
      'Docker',
      '무중단 배포',
    ],
  },
]

/**
 * 프로젝트를 그림 한 칸으로 줄인 것. 「무엇이 무엇으로 바뀌었나」만 적는다.
 * 값은 projects.ts 의 summary 에서 왔다 — 새로 지어낸 것이 아니다.
 * 여기 없는 프로젝트는 그림 없이 나온다.
 */
export const projectGlyphs: Record<
  string,
  { category: string; before: string; center: string; after: string }
> = {
  'api-gateway': {
    category: 'API CONTRACT',
    before: '여러 시스템',
    center: 'API',
    after: '하나의 창구',
  },
  'sso-oidc': {
    category: 'IDENTITY',
    before: '자체 방식',
    center: 'OIDC',
    after: '표준 프로토콜',
  },
  'legacy-consolidation': {
    category: 'CONSOLIDATION',
    before: '따로 놀던 시스템',
    center: '통합',
    after: '하나의 행정 시스템',
  },
  'zero-downtime-deploy': {
    category: 'DELIVERY',
    before: '내리고 올리기',
    center: '⇄',
    after: '바꿔 끼우기',
  },
}
