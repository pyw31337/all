/**
 * pyw31337 Hub - Projects & Services Registry
 */

export const CATEGORIES = [
  { id: 'all', label: '전체 보기', icon: 'grid' },
  { id: 'travel', label: '여행 & 아웃도어', icon: 'tent' },
  { id: 'culture', label: '문화 & 라이프', icon: 'ticket' },
  { id: 'mobility', label: '모빌리티 & 인프라', icon: 'video' },
  { id: 'tools', label: '생산성 & 도구', icon: 'tool' },
  { id: 'lifestyle', label: '가족 & 라이프', icon: 'heart' },
  { id: 'insight', label: '뉴스 & 인사이트', icon: 'chart' },
  { id: 'finance', label: '경제 & 생활비', icon: 'target' }
];

export const PROJECTS = [
  {
    id: 'camp',
    slug: 'camp',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠 캠핑',
    titleEn: "Let's Camp",
    summaryEn: "Compare campsites by spec — like a price-comparison site.",
    intent: '캠핑장을 \'다나와처럼\' 표준 스펙으로 비교하는 플랫폼',
    why: '수만 개 캠핑장 정보가 서비스마다 제각각이라 비교하기 어려웠습니다.',
    benefit: '사양·예약 오픈·날씨를 같은 기준으로 비교하고, 예약 타이밍을 놓치지 않습니다.',
    releaseDate: '26.10.22(목)',
    category: 'travel',
    categoryLabel: '여행 & 아웃도어',
    status: 'live',
    statusLabel: '운영 중',
    badge: '전국 캠핑장 통합',
    accentColor: '#10b981', // emerald
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(16, 185, 129, 0.22) 0%, transparent 65%)',
    summary: '전국 캠핑장의 공식 접수 상태, 데크 규격·전기 용량·위생시설과 방문자 후기 신호를 한눈에 비교하는 캠핑장 탐색 서비스',
    description: `전국 각지에 흩어져 있는 고캠핑 공공데이터와 지자체/민간 예약 채널을 체계적으로 수집·정규화하여, 캠퍼들이 예약 실패 없이 최적의 사이트를 발견할 수 있도록 돕는 서비스입니다.
복잡한 예약 오픈 일정을 캘린더 피드로 제공하고, 시설 사양부터 주변 날씨까지 한 화면에서 직관적으로 파악할 수 있습니다.`,
    highlights: [
      {
        icon: 'database',
        title: '표준화된 캠핑 데이터 파이프라인',
        desc: '고캠핑 및 공공데이터를 정기 수집·정규화하여 정확한 부대시설, 반려동물 동반 여부, 전기/온수 정보를 제공합니다.'
      },
      {
        icon: 'calendarIcon',
        title: '예약 오픈 캘린더 & .ics 구독',
        desc: '매달 치열한 예약 오픈일을 놓치지 않도록 일정 캘린더 계산 및 모바일 캘린더 앱 연동(.ics 피드)을 지원합니다.'
      },
      {
        icon: 'compass',
        title: '무학습 직관적 탐색 UX',
        desc: '불필요한 단계 없이 원하는 지역, 글램핑/카라반/오토캠핑 등 형태별 필터링과 지도 기반 위치 탐색을 지원합니다.'
      }
    ],
    techStack: ['Vanilla JS', 'TypeScript', 'PostgreSQL', 'GitHub Actions', 'GitHub Pages'],
    stats: '전국 7,800곳+',
    story: {
      problem: '캠핑장을 고르려면 시설 사양, 예약 채널, 오픈일, 날씨를 서로 다른 화면에서 반복해서 대조해야 했습니다.',
      solution: '흩어진 정보를 정규화하고, 탐색부터 예약 계획까지 한 흐름으로 연결했습니다.',
      metrics: [
        { value: '3,500+', label: '비교 가능한 캠핑장', detail: '전국 공영·민간 캠핑장 정보' },
        { value: '1', label: '탐색 화면', detail: '사양·예약·날씨를 함께 확인' },
        { value: '.ics', label: '일정 구독', detail: '예약 오픈일을 개인 캘린더로' }
      ],
      flow: [
        { icon: 'search', title: '분산된 정보', desc: '시설·예약·날씨를 따로 찾음' },
        { icon: 'layers', title: '데이터 정리', desc: '같은 기준으로 비교 가능' },
        { icon: 'calendarIcon', title: '예약 계획', desc: '오픈일을 놓치지 않음' }
      ]
    },
    url: 'https://pyw31337.github.io/camp/',
    githubUrl: 'https://github.com/pyw31337/camp',
    screenshot: 'assets/screenshots/camp.webp',
    iconPath: 'assets/icons/camp.svg',
    featured: false
  },
  {
    id: 'culture',
    slug: 'culture',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '컬처플로우',
    titleEn: 'Culture Flow',
    summaryEn: "A cultural events hub that now powers my other services.",
    intent: '공연·전시·지역 행사를 한곳에 모은 문화 캘린더',
    why: '흩어진 공연·행사 정보를 한 화면에서 보고 싶었습니다.',
    benefit: '여러 예매처를 오가지 않고 일정을 비교합니다. 다른 서비스의 행사 정보로도 쓰입니다.',
    releaseDate: '26.01.30',
    category: 'culture',
    categoryLabel: '문화 & 라이프',
    status: 'live',
    statusLabel: '운영 중',
    badge: '문화 캘린더 허브',
    accentColor: '#8b5cf6', // violet
    accentGlow: 'rgba(139, 92, 246, 0.35)',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(139, 92, 246, 0.22) 0%, transparent 65%)',
    summary: '공연·전시·행사까지 전국의 문화 정보를 한곳에서 찾아보는 통합 문화 캘린더',
    description: `인터파크, YES24, 국가유산청, 영화관 실시간 상영시간표 등 파편화된 문화 예술 일정을 하나의 타임라인과 지도로 통합한 정적 웹 서비스입니다.
지역 및 공연장 딕셔너리를 기반으로 검색 정확도를 극대화했으며, 설치형 PWA를 지원해 언제든 편리하게 문화 생활을 즐길 수 있습니다.`,
    highlights: [
      {
        icon: 'sparkles',
        title: '멀티 소스 자동 수집 엔진',
        desc: '인터파크, YES24, 메가박스/CGV 상영시간표, 국가유산청 공공데이터를 스케줄러가 매일 수집 및 검증합니다.'
      },
      {
        icon: 'refresh',
        title: '하이브리드 데이터 갱신 구조',
        desc: '로컬 스케줄러와 GitHub Actions 폴백 파이프라인을 연계해 IP 차단 없이 신선하고 신뢰성 높은 데이터를 유지합니다.'
      },
      {
        icon: 'zap',
        title: '초고속 정적 배포 & PWA',
        desc: 'Next.js App Router 정적 익스포트(SSG)와 Tailwind CSS 4를 적용하여 번개처럼 빠른 속도와 오프라인 앱 경험을 제공합니다.'
      }
    ],
    techStack: ['Next.js 19', 'React', 'Tailwind CSS 4', 'TypeScript', 'Playwright', 'PWA'],
    stats: '5+ 주요 예매처 통합',
    story: {
      problem: '공연, 전시, 영화, 스포츠 일정은 예매처와 기관마다 흩어져 있어 한 번의 외출 계획에도 여러 검색이 필요했습니다.',
      solution: '서로 다른 문화 일정을 한 타임라인과 지도로 모아, 탐색의 시작점을 하나로 만들었습니다.',
      metrics: [
        { value: '5+', label: '주요 소스 통합', detail: '예매처·공공 문화 데이터' },
        { value: '매일', label: '수집·검증 주기', detail: '새 일정의 신선도 관리' },
        { value: 'PWA', label: '설치형 경험', detail: '필요할 때 빠르게 다시 열기' }
      ],
      flow: [
        { icon: 'search', title: '여러 예매처', desc: '각각의 검색 경험' },
        { icon: 'refresh', title: '수집·검증', desc: '일정을 같은 포맷으로 정리' },
        { icon: 'mapPin', title: '한 번에 탐색', desc: '시간과 장소를 함께 판단' }
      ]
    },
    url: 'https://pyw31337.github.io/culture/',
    githubUrl: 'https://github.com/pyw31337/culture',
    screenshot: 'assets/screenshots/culture.webp',
    iconPath: 'assets/icons/framed/culture.png',
    featured: true
  },
  {
    id: 'cctv',
    slug: 'cctv',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠 뷰',
    titleEn: "Let's View",
    summaryEn: "See every camera along a road or around a spot — at once.",
    intent: '길 하나, 지점 하나 주변의 CCTV를 한 화면에 모은 뷰어',
    why: '지도에서 지점을 하나씩 눌러 영상을 여는 것이 불편했습니다.',
    benefit: '경로 전체의 교통과 날씨를 한 번에 확인합니다.',
    releaseDate: '26.01.15',
    category: 'mobility',
    categoryLabel: '모빌리티 & 인프라',
    status: 'live',
    statusLabel: '운영 중',
    badge: '전국 실시간 CCTV',
    accentColor: '#3b82f6', // blue
    accentGlow: 'rgba(59, 130, 246, 0.35)',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(59, 130, 246, 0.22) 0%, transparent 65%)',
    summary: '전국 고속도로, 국도, 도심 실시간 도로 상황과 재난 CCTV를 지도 위에서 즉시 감상하는 라이브 뷰어',
    description: `한국도로공사 ITS, 경찰청 UTIC, 제주교통정보센터, 서울 GITS, KBS 재난망 등 전국 각지의 CCTV 피드를 수집, 정규화, 검증하여 지도와 목록에서 실시간으로 스트리밍하는 플랫폼입니다.
FFmpeg 기반 저지연 HLS 변환 프록시와 적응형 수집(Adaptive Collection) 주기를 통해 안정적인 가용성을 보장합니다.`,
    highlights: [
      {
        icon: 'mapPin',
        title: '전국 교통 & 재난 CCTV 통합',
        desc: '고속도로, 주요 국도, 도심 교차로부터 제주 해안도로까지 분산된 CCTV를 표준 좌표계로 단일 지도에 매핑했습니다.'
      },
      {
        icon: 'film',
        title: '자체 HLS 프록시 & 캐시 아키텍처',
        desc: 'RTSP/비표준 스트림을 고효율 FFmpeg 파이프라인과 Z3 캐시로 웹 표준 HLS로 실시간 변환하여 부드럽게 재생합니다.'
      },
      {
        icon: 'globe',
        title: '월드 투어 & 대용량 렌더링 최적화',
        desc: '수천 개의 마커를 클러스터링과 가상화 기법으로 쾌적하게 렌더링하며, 주요 경관을 둘러보는 World Tour 모드를 제공합니다.'
      }
    ],
    techStack: ['Python', 'FastAPI/Flask', 'FFmpeg', 'Vanilla JS', 'Kakao Maps', 'HLS.js'],
    stats: '전국 실시간 교통망',
    story: {
      problem: '도로·재난 CCTV는 기관별 사이트와 서로 다른 스트리밍 형식에 나뉘어 있어, 필요한 장면을 바로 확인하기 어려웠습니다.',
      solution: '분산된 피드를 지도와 웹 표준 재생 환경으로 모아, 위치를 고르고 바로 보는 흐름으로 단순화했습니다.',
      metrics: [
        { value: '1', label: '통합 지도', detail: '교통·재난 CCTV 탐색 창구' },
        { value: 'HLS', label: '웹 표준 재생', detail: '비표준 스트림을 재생 가능한 형태로' },
        { value: '실시간', label: '도로 상황 확인', detail: '필요한 시점의 라이브 화면' }
      ],
      flow: [
        { icon: 'globe', title: '기관별 피드', desc: '찾는 경로와 형식이 제각각' },
        { icon: 'film', title: '표준화', desc: 'HLS 프록시·캐시로 변환' },
        { icon: 'mapPin', title: '지도에서 즉시 보기', desc: '위치 선택 후 바로 재생' }
      ]
    },
    url: 'https://pyw31337.github.io/cctv/',
    githubUrl: 'https://github.com/pyw31337/cctv',
    screenshot: 'assets/screenshots/cctv.png',
    iconPath: 'assets/icons/framed/cctv.png',
    featured: true
  },
  {
    id: 'pick',
    slug: 'pick',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠 픽',
    titleEn: "Let's Pick",
    summaryEn: "Extract original media, SVG and CSS tokens in one click.",
    intent: '원본 이미지·SVG·CSS 토큰을 바로 꺼내는 디자이너용 확장 프로그램',
    why: '원본 이미지 하나를 받으려고 매번 개발자 도구를 여는 것이 번거로웠습니다.',
    benefit: '레퍼런스 수집 시간을 줄이고, 코드 없이 디자인 토큰을 가져옵니다.',
    releaseDate: '26.10.08',
    category: 'tools',
    categoryLabel: '생산성 & 도구',
    status: 'live',
    statusLabel: '배포 완료',
    badge: 'Chrome Extension · v1.4.9',
    accentColor: '#f59e0b', // amber
    accentGlow: 'rgba(245, 158, 11, 0.35)',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(245, 158, 11, 0.22) 0%, transparent 65%)',
    summary: '웹페이지의 이미지·영상·SVG 원본을 찾아 메타데이터를 확인하고 원하는 형식으로 저장하는 Chromium 확장 프로그램',
    description: `웹 서핑 중 마음에 드는 고화질 원본 이미지, 백그라운드 영상, 인라인 SVG 아이콘, 글꼴, 색상 팔레트와 CSS 디자인 토큰을 복잡한 개발자 도구 없이 마우스 Alt+클릭 단 한 번으로 찾아내고 다운로드할 수 있는 강력한 생산성 도구입니다.`,
    highlights: [
      {
        icon: 'mousePointer',
        title: '단 한 번의 Alt+클릭 인스펙트',
        desc: '요소 위에 마우스를 올리고 Alt를 누르면 가려진 원본 자산(CSS 배경, 미디어, SVG)을 오버레이로 즉시 확인합니다.'
      },
      {
        icon: 'palette',
        title: '완벽한 디자인 시스템 토큰 추출',
        desc: '선택한 요소의 폰트 패밀리, 크기, 행간, 색상 코드(HEX/RGB), 테두리 및 그림자 값을 클립보드로 원클릭 복사합니다.'
      },
      {
        icon: 'code',
        title: 'Shadow DOM & 복합 미디어 지원',
        desc: '일반적인 저장 방식으로는 다운로드하기 힘든 복잡한 중첩 구조와 인라인 SVG 코드까지 깨끗한 코드로 추출합니다.'
      }
    ],
    techStack: ['Chrome Extension (MV3)', 'TypeScript', 'Tailwind CSS', 'DOM API'],
    stats: 'v1.5.0',
    story: {
      problem: '페이지의 원본 이미지, SVG, 글꼴과 디자인 토큰을 확인하려면 개발자 도구를 여러 번 열고 요소를 추적해야 했습니다.',
      solution: '보는 화면 위에서 Alt+클릭 한 번으로 자산과 스타일 정보를 읽을 수 있게 만들었습니다.',
      metrics: [
        { value: 'Alt+클릭', label: '시작 동작', detail: '보는 위치에서 바로 인스펙트' },
        { value: '4+', label: '추출 대상', detail: '미디어·SVG·폰트·디자인 토큰' },
        { value: 'v1.4.9', label: '현재 안정 버전', detail: 'Chromium 확장 프로그램' }
      ],
      flow: [
        { icon: 'mousePointer', title: '화면에서 선택', desc: '궁금한 요소를 가리킴' },
        { icon: 'search', title: '원본 추적', desc: 'DOM·배경·Shadow DOM 탐색' },
        { icon: 'code', title: '정보를 가져오기', desc: '원본·토큰을 즉시 활용' }
      ]
    },
    url: 'https://pyw31337.github.io/pick/',
    githubUrl: 'https://github.com/pyw31337/pick',
    screenshot: 'assets/screenshots/pick.webp',
    iconPath: 'assets/icons/framed/pick.png',
    featured: false
  },
  {
    id: 'calendar',
    slug: 'calendar',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠 캘린더',
    titleEn: "Let's Calendar",
    summaryEn: "One timeline for who, where, what and how much — per gathering.",
    intent: '모임의 하루를 사람·장소·사진·일정·지출로 잇는 시간축 온톨로지',
    why: '사진·글·일정은 플랫폼마다 따로 관리될 뿐, 하나로 잇는 도구가 없었습니다.',
    benefit: '누구와 어디서 무엇을 했는지 한눈에 보고, 지출은 투명하게 정산합니다.',
    releaseDate: '26.08.12',
    category: 'culture',
    categoryLabel: '문화 & 라이프',
    status: 'live',
    statusLabel: '운영 중',
    badge: '실시간 공유 캘린더',
    accentColor: '#ec4899', // pink
    accentGlow: 'rgba(236, 72, 153, 0.35)',
    gradient: 'linear-gradient(135deg, #db2777 0%, #f472b6 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(236, 72, 153, 0.22) 0%, transparent 65%)',
    summary: '만남의 처음부터 끝까지 — 약속 일정 조율, 정산, 추억 공유까지 한 번에',
    description: `로그인이나 회원가입 없이 링크 하나로 가족과 소규모 모임 구성원이 일정과 가능한 날짜를 같은 화면에서 실시간으로 조율하는 공유 캘린더 서비스입니다.
모임 전용 링크를 열면 바로 참여할 수 있고, 각 구성원의 가능 날짜와 일정 변화가 같은 화면에 실시간 반영됩니다.`,
    highlights: [
      {
        icon: 'link',
        title: '캘린더 링크 기반 참여',
        desc: '회원가입이나 앱 설치 없이 캘린더 전용 링크를 열어 일정, 장소, 기록을 함께 확인합니다.'
      },
      {
        icon: 'sync',
        title: 'Firebase 실시간 양방향 동기화',
        desc: '동시에 여러 멤버가 접속해 날짜를 체크해도 Firestore 스냅샷 구독을 통해 화면 새로고침 없이 즉각 동기화됩니다.'
      },
      {
        icon: 'share',
        title: '공유용 전용 미리보기',
        desc: '캘린더 전용 공유 URL은 모임 이름과 현황을 담은 미리보기 카드를 메신저에서 보여줍니다.'
      }
    ],
    techStack: ['Vanilla JS', 'Firebase Firestore', 'CSS Grid', 'GitHub Pages'],
    stats: '실시간 일정 조율',
    story: {
      problem: '날짜를 잡을 때 대화방에서 후보일을 다시 묻고, 답을 취합하고, 바뀐 내용을 다시 알리는 일이 반복됐습니다.',
      solution: '캘린더 전용 링크 하나에서 각자의 가능 날짜와 모임 정보를 같은 화면으로 모았습니다.',
      metrics: [
        { value: '0', label: '가입·설치 단계', detail: '링크를 열면 바로 참여' },
        { value: '1', label: '전용 공유 링크', detail: '같은 캘린더로 연결' },
        { value: '0', label: '새로고침 필요', detail: '날짜 선택이 실시간으로 반영' }
      ],
      metricNote: '수치는 사용자 흐름에서 없앤 단계와 동기화 방식에 따른 마찰 감소 지표입니다.',
      flow: [
        { icon: 'users', title: '대화방에서 조율', desc: '후보일과 답을 반복해서 취합' },
        { icon: 'link', title: '캘린더 링크 공유', desc: '같은 캘린더로 바로 입장' },
        { icon: 'sync', title: '실시간으로 합의', desc: '가능 날짜가 즉시 함께 보임' }
      ]
    },
    previewContext: {
      eyebrow: 'LETS CALENDAR · LIVE REFERENCE',
      title: '한 링크로 모이는 우리 일정',
      desc: '일정, 장소, 기록을 같은 캘린더에서 함께 확인',
      pills: ['로그인 없이 참여', '가능 날짜 실시간 반영']
    },
    screenStory: {
      title: '모아엘가 화면으로 보는 조율의 흐름',
      caption: '모아엘가 운영 UI의 공유 캘린더 구조',
      detail: '실제 캘린더 화면의 세 영역을 따라, 구성원이 같은 정보를 보고 약속을 정하는 흐름을 설명합니다.',
      callouts: [
        {
          label: '01',
          title: '함께 확인하는 월간 일정',
          desc: '중앙의 월간 화면에서 구성원의 일정과 모임 확정일을 한 기준으로 확인합니다.',
          pin: { x: 61, y: 66 }
        },
        {
          label: '02',
          title: '가까운 모임을 먼저 보여주는 상단 영역',
          desc: '다가오는 확정 일정과 D-day를 먼저 보여줘, 대화방을 다시 열지 않아도 다음 약속을 확인할 수 있습니다.',
          pin: { x: 65, y: 28 }
        },
        {
          label: '03',
          title: '일정과 이어지는 공동 기록',
          desc: '왼쪽 메뉴에서 채팅·장소·메모·갤러리로 이어져, 일정의 맥락을 같은 공간에서 계속 확인합니다.',
          pin: { x: 10, y: 48 }
        }
      ]
    },
    url: 'https://pyw31337.github.io/calendar/?id=cw',
    githubUrl: 'https://github.com/pyw31337/calendar',
    screenshot: 'assets/screenshots/calendar.webp',
    iconPath: 'assets/icons/framed/calendar.png',
    featured: true
  },
  {
    id: 'hair',
    slug: 'hair',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠 헤어',
    titleEn: "Let's Hair",
    summaryEn: "Sign-up-free booking, plus a 360° style catalog for consultations.",
    intent: '링크 하나로 끝나는 예약에, 함께 보는 스타일 카탈로그를 더한 미용실 서비스',
    why: '어머니의 미용실에서 시술 중 걸려 오는 예약 전화와 말로만 하는 상담을 보았습니다.',
    benefit: '미용사와 고객이 기장·앞머리·컬러를 단계별로 맞추며 같은 지향점을 봅니다.',
    releaseDate: '24.03.28',
    category: 'tools',
    categoryLabel: '생산성 & 도구',
    status: 'live',
    statusLabel: '운영 중',
    badge: '예약 + 360° 스타일 카탈로그',
    accentColor: '#f43f5e', // rose
    accentGlow: 'rgba(244, 63, 94, 0.35)',
    gradient: 'linear-gradient(135deg, #e11d48 0%, #fb7185 100%)',
    bgGlow: 'radial-gradient(ellipse at 85% 25%, rgba(244, 63, 94, 0.22) 0%, transparent 65%)',
    summary: '1인 미용실과 뷰티숍을 위해 링크 하나로 로그인 없이 예약하고, 아이디 발급만으로 누구나 무료 매장 예약 시스템을 개설하는 실시간 예약 솔루션',
    description: `시술 중 끊임없이 걸려오는 예약 문의 전화와 대화방 조율의 불편함을 해소하기 위해 탄생한 미용실 전용 실시간 예약 시스템입니다.
고객은 회원가입이나 앱 설치 없이 링크 하나로 원하는 날짜와 시술 항목을 선택하여 10초 만에 예약할 수 있으며, 휴대폰 뒷번호로 간편하게 취소할 수 있습니다.
또한 아이디 발급만으로 어떤 매장이든 자신만의 예약 캘린더와 관리자 대시보드를 즉시 개설할 수 있는 멀티 테넌트 SaaS 구조로 확장되었습니다.`,
    highlights: [
      {
        icon: 'link',
        title: '링크 기반 10초 무가입 예약',
        desc: '회원가입과 앱 설치 없이 매장 링크만 열어 1시간 단위 슬롯에서 원하는 시술을 즉시 예약합니다.'
      },
      {
        icon: 'sync',
        title: 'Firestore 실시간 중복 방지',
        desc: '동시 접속 환경에서도 실시간 스냅샷 동기화를 통해 예약 즉시 다른 화면에서 마감 처리되어 이중 예약을 차단합니다.'
      },
      {
        icon: 'share',
        title: '원클릭 멀티 테넌트 숍 개설',
        desc: '아이디 하나만 발급받으면 독립된 매장명, 영업시간, 휴무일, 시술 메뉴, 관리자 모드를 가진 예약 시스템이 즉시 생성됩니다.'
      }
    ],
    techStack: ['Vanilla JS', 'Firebase Firestore', 'CSS 3D Flip', 'PWA', 'GitHub Pages'],
    stats: '무가입 예약 · 스타일 카탈로그 구축 중',
    story: {
      problem: '시술 중 걸려오는 예약 문의 전화로 작업 흐름이 끊기고, 문자 조율의 번거로움과 상용 솔루션의 고가 수수료 부담이 있었습니다.',
      solution: '로그인 없는 링크형 예약과 실시간 Firestore 동기화, 뒷번호 간편 취소, 멀티 숍 무료 개설 시스템을 구축했습니다.',
      metrics: [
        { value: '0단계', label: '가입·설치 과정', detail: '링크를 열면 10초 만에 예약 완료' },
        { value: '0원', label: '월 운영 수수료', detail: '서버리스 BaaS 구조로 무료 운영' },
        { value: '100%', label: '실시간 중복 차단', detail: 'Firestore 리스너로 즉시 마감 반영' }
      ],
      metricNote: '수치는 사용자 흐름 마찰 제거 및 Firestore 실시간 동기화로 검증된 개선 지표입니다.',
      flow: [
        { icon: 'phone', title: '전화·문자 조율', desc: '시술 중 전화 응대와 대화 반복' },
        { icon: 'link', title: '예약 링크 공유', desc: '날짜·시간대 실시간 선택' },
        { icon: 'sync', title: '10초 예약 완료', desc: '중복 차단 및 뒷번호 간편 취소' }
      ]
    },
    previewContext: {
      eyebrow: 'LETS HAIR · MULTI-TENANT SAAS',
      title: '전화 없는 편안한 시술 예약',
      desc: '로그인 없이 10초 예약, 아이디 발급으로 내 매장 즉시 개설',
      pills: ['무가입 10초 예약', '실시간 중복 방지', '멀티 숍 SaaS']
    },
    url: 'https://pyw31337.github.io/hair/?shop=jhair',
    githubUrl: 'https://github.com/pyw31337/hair',
    screenshot: 'assets/screenshots/hair.webp',
    iconPath: 'assets/icons/framed/jhair.png',
    featured: false
  },
  {
    id: 'news',
    slug: 'news',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠뉴스',
    titleEn: 'Let\'s News',
    summaryEn: 'Thousands of articles, grouped by story and followed to the end.',
    intent: '수천 건의 기사를 같은 사건끼리 묶고, 신문별 제목 차이와 끝나지 않은 사건을 추적하는 뉴스 서비스',
    why: '정치와 사건은 오늘 하루만 봐서는 맥락이 보이지 않았습니다.',
    benefit: '오늘 가장 많이 다뤄진 이슈와 언론사별 시각 차이를 한 화면에서 보고, 사건의 흐름을 끝까지 따라갑니다.',
    category: 'insight',
    categoryLabel: '뉴스 & 인사이트',
    status: 'live',
    statusLabel: '운영 중',
    badge: '만지는 뉴스',
    accentColor: '#ef4444',
    summary: '수천 건의 기사를 같은 사건끼리 묶어 보여주고, 신문별 제목 차이와 끝나지 않은 사건을 원문으로 추적합니다',
    description: `매일 쏟아지는 뉴스 중 화제성을 기준으로 꼭 봐야 할 이슈를 고르고, 인물·사건의 연속성을 타임라인으로 잇습니다.
퀴즈·스크래치·찬반처럼 손으로 만지는 모듈로 뉴스를 쉽게 읽도록 실험하고 있습니다.`,
    highlights: [
      { icon: 'chart', title: '화제성 기반 오늘의 이슈', desc: '관련 기사 수·언론사 수·댓글로 화제도를 매겨 꼭 알아야 할 10개를 고릅니다.' },
      { icon: 'refresh', title: '인물·사건 타임라인', desc: '과거와 오늘의 발언, 예상과 결과를 한 축에 놓아 일관성과 인과를 봅니다.' },
      { icon: 'sparkles', title: '만지는 뉴스', desc: '스크래치·찬반 투표·퀴즈 등 게임 요소로 뉴스를 어렵지 않게 만듭니다.' }
    ],
    techStack: [],
    stats: '이슈 TOP 10 · 사건 추적',
    url: 'https://pyw31337.github.io/news/',
    githubUrl: 'https://github.com/pyw31337/news',
    screenshot: 'assets/screenshots/news.webp',
    featured: false
  },
  {
    id: 'people',
    slug: 'people',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠피플',
    titleEn: "Let's People",
    summaryEn: "Who is in the news today, and why.",
    intent: '오늘 뉴스에 오른 인물과 그 이유, 인물·관계·지분을 잇는 인물 데이터 서비스',
    why: '렛츠뉴스에서 구상한 인물 타임라인을, 공인의 발언과 관계를 기록하는 독립 서비스로 넓혔습니다.',
    benefit: '누가 왜 화제인지 한 화면에서 보고, 사람에서 관계로, 관계에서 지분으로 따라갑니다.',
    category: 'insight',
    categoryLabel: '뉴스 & 인사이트',
    status: 'live',
    statusLabel: '운영 중',
    badge: '인물 · 관계 · 지분',
    accentColor: '#6366f1',
    summary: '오늘 보도에 오른 인물과 그 이유, 인물·관계·지분 데이터를 한 화면에서 봅니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '오늘의 화제 인물',
    url: 'https://pyw31337.github.io/people/',
    githubUrl: 'https://github.com/pyw31337/people',
    screenshot: 'assets/screenshots/people.webp',
    featured: false
  },
  {
    id: 'law',
    slug: 'law',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠로',
    titleEn: "Let's Law",
    summaryEn: "Your situation, through real cases.",
    intent: '전세사기·보증금·부당해고 같은 상황별로 근거 조문과 판례를 한 번에 보는 법률 정보 서비스',
    benefit: '내 상황을 고르면 근거 조문·판례·대응 순서를 한 화면에서 봅니다.',
    category: 'insight',
    categoryLabel: '뉴스 & 인사이트',
    status: 'live',
    statusLabel: '운영 중',
    badge: '상황별 판례',
    accentColor: '#0f766e',
    summary: '상황별로 근거 조문과 판례·헌재 결정·법령해석·행정심판을 한 번에 살펴봅니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '상황 탐색 · 오늘의 판례',
    url: 'https://pyw31337.github.io/law/',
    githubUrl: 'https://github.com/pyw31337/law',
    screenshot: 'assets/screenshots/law.webp',
    featured: false
  },
  {
    id: 'metro',
    slug: 'metro',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠메트로',
    titleEn: "Let's Metro",
    summaryEn: "Seoul transit and city infrastructure, live.",
    intent: '수도권 전철 실시간 위치부터 버스 환승·개찰구 안팎 화장실·따릉이까지 한 화면의 교통 관제',
    benefit: '역을 고르면 열차 도착·혼잡도·편의시설·주변 버스가 함께 보입니다.',
    category: 'mobility',
    categoryLabel: '모빌리티 & 인프라',
    status: 'live',
    statusLabel: '운영 중',
    badge: '실시간 교통 관제',
    accentColor: '#16a34a',
    summary: '수도권 전철 실시간 위치부터 연계 버스 환승, 공공화장실, 따릉이까지 한 화면에서 봅니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '수도권 전철 · 버스',
    url: 'https://pyw31337.github.io/metro/',
    githubUrl: 'https://github.com/pyw31337/metro',
    screenshot: 'assets/screenshots/metro.webp',
    featured: false
  },
  {
    id: 'art',
    slug: 'art',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠아트',
    titleEn: "Let's Art",
    summaryEn: "World museum collections, framed for your living room.",
    intent: '세계 미술관의 공개 소장품을 거실 액자로 거는 미술 감상 서비스',
    benefit: '미술관·작가·테마·시대로 고르고, 음성 도슨트로 한 점씩 깊게 봅니다.',
    category: 'culture',
    categoryLabel: '문화 & 라이프',
    status: 'live',
    statusLabel: '운영 중',
    badge: '거실 액자 미술관',
    accentColor: '#b45309',
    summary: '세계 미술관의 공개 소장품을 거실 액자로 — 음성 도슨트와 포커스 스크립트로 한 점씩 깊게',
    description: '',
    highlights: [],
    techStack: [],
    stats: '음성 도슨트 · 액자 모드',
    url: 'https://pyw31337.github.io/art/',
    githubUrl: 'https://github.com/pyw31337/art',
    screenshot: 'assets/screenshots/art.webp',
    featured: false
  },
  {
    id: 'music',
    slug: 'music',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠뮤직',
    titleEn: "Let's Music",
    summaryEn: "Free-to-play music, on a turntable.",
    intent: '퍼블릭 도메인과 크리에이티브 커먼즈 음원을 턴테이블 감성으로 바로 듣는 음악 라운지',
    benefit: '매일 새 추천 12곡과 LP·액자 모드로, 저작권 걱정 없이 바로 듣습니다.',
    category: 'culture',
    categoryLabel: '문화 & 라이프',
    status: 'live',
    statusLabel: '운영 중',
    badge: '턴테이블 라운지',
    accentColor: '#7c2d12',
    summary: '퍼블릭 도메인과 크리에이티브 커먼즈 음원을 한 자리에서 바로 듣는 음악 서비스',
    description: '',
    highlights: [],
    techStack: [],
    stats: '1만 곡+ · 즉시 재생',
    url: 'https://pyw31337.github.io/music/',
    githubUrl: 'https://github.com/pyw31337/music',
    screenshot: 'assets/screenshots/music.webp',
    featured: false
  },
  {
    id: 'asset',
    slug: 'asset',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠에셋',
    titleEn: "Let's Asset",
    summaryEn: "Stocks, ETFs and apartments on one screen.",
    intent: '국내·미국 주식과 ETF, 아파트 실거래, 공시를 한 화면에서 보는 자산 대시보드',
    benefit: '지금 시장이 어디쯤인지 고점 대비·이동평균·환율 효과를 문장과 차트로 바로 읽습니다.',
    category: 'finance',
    categoryLabel: '경제 & 생활비',
    status: 'live',
    statusLabel: '운영 중',
    badge: '시장 온도',
    accentColor: '#15803d',
    summary: '국내·미국 주식과 ETF, 아파트 실거래, 공시를 한 화면에서 보는 자산 대시보드',
    description: '',
    highlights: [],
    techStack: [],
    stats: '주식 · ETF · 부동산',
    url: 'https://pyw31337.github.io/asset/',
    githubUrl: 'https://github.com/pyw31337/asset',
    screenshot: 'assets/screenshots/asset.webp',
    featured: false
  },
  {
    id: 'insu',
    slug: 'insu',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠인슈',
    titleEn: "Let's Insu",
    summaryEn: "Check the specs before you buy insurance.",
    intent: '생·손보사 공시 원문으로 보험 상품을 찾고 스펙을 나란히 비교하는 보험 카탈로그',
    benefit: '가입 전에 판매기간별 약관과 상품요약서를 내려받고, 타사 유사 상품과 비교합니다.',
    category: 'finance',
    categoryLabel: '경제 & 생활비',
    status: 'live',
    statusLabel: '운영 중',
    badge: '공시 원문 비교',
    accentColor: '#1d4ed8',
    summary: '생·손보사 공시 원문으로 보종별 상품을 찾고, 약관·상품요약서와 스펙을 비교합니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '공시 상품 3,900개+',
    url: 'https://pyw31337.github.io/insu/',
    githubUrl: 'https://github.com/pyw31337/insu',
    screenshot: 'assets/screenshots/insu.webp',
    featured: false
  },
  {
    id: 'cart',
    slug: 'cart',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠카트',
    titleEn: "Let's Cart",
    summaryEn: "Compare what you buy by unit price.",
    intent: '자주 사는 생필품을 100g·1개 단가로 맞춰 비교하는 장보기 가격 비교',
    benefit: '내가 산 값과 지금 제일 싼 값을 나란히 보고, 핫딜과 중고 시세까지 한 곳에서 봅니다.',
    category: 'finance',
    categoryLabel: '경제 & 생활비',
    status: 'live',
    statusLabel: '운영 중',
    badge: '단가 비교',
    accentColor: '#65a30d',
    summary: '자주 사는 생필품을 100g·1개 단가로 비교하고, 핫딜·중고 시세를 한 곳에서 봅니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '상품 1,500개+',
    url: 'https://pyw31337.github.io/cart/',
    githubUrl: 'https://github.com/pyw31337/cart',
    screenshot: 'assets/screenshots/cart.webp',
    featured: false
  },
  {
    id: 'meat',
    slug: 'meat',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '렛츠미트',
    titleEn: "Let's Meat",
    summaryEn: "Price per 100g, recorded every day.",
    intent: '한우·삼겹살의 100g당 가격을 매일 기록해 추이를 보는 가격 기록',
    benefit: '등급별 최저·최고·평균가를 보고 살 때를 고릅니다.',
    category: 'finance',
    categoryLabel: '경제 & 생활비',
    status: 'live',
    statusLabel: '운영 중',
    badge: '100g 단가 기록',
    accentColor: '#be123c',
    summary: '한우 등심과 삼겹살의 100g당 가격 추이를 비교합니다',
    description: '',
    highlights: [],
    techStack: [],
    stats: '매일 가격 기록',
    url: 'https://pyw31337.github.io/meat/',
    githubUrl: 'https://github.com/pyw31337/meat',
    screenshot: 'assets/screenshots/meat.webp',
    featured: false
  },
  {
    id: 'yasu',
    slug: 'yasu',
    role: '기획·디자인·운영 단독 · 기여도 100%',
    title: '야수의 심장',
    titleEn: "Heart of the Beast",
    summaryEn: "46 years of the Korean stock market, as a game.",
    intent: '1980~2026년 대한민국 증시의 실제 흐름으로 해마다 투자 결정을 내리는 시뮬레이션 게임',
    benefit: '46년의 실제 시장을 직접 겪어 보며 장기 투자의 감각을 익힙니다.',
    category: 'finance',
    categoryLabel: '경제 & 생활비',
    status: 'live',
    statusLabel: '운영 중',
    badge: '증시 46년 시뮬레이션',
    accentColor: '#991b1b',
    summary: '1980년부터 2026년까지 대한민국 증시의 실제 흐름으로 투자 결정을 내리는 시뮬레이션 게임',
    description: '',
    highlights: [],
    techStack: [],
    stats: '1980–2026 · 46년',
    url: 'https://pyw31337.github.io/yasu/',
    githubUrl: 'https://github.com/pyw31337/yasu',
    screenshot: 'assets/screenshots/yasu.webp',
    featured: false
  },
  {
    id: 'limery',
    slug: 'limery',
    role: '기획·디자인 단독 · 기여도 100%',
    title: '라임리',
    titleEn: 'Limery',
    summaryEn: 'Where it started — and why it paused.',
    intent: '20년간의 사진·지도·일정을 하나로 잇는 가족 OS',
    why: '모든 기록을 한 번에 잇기에는 범위가 너무 넓었습니다.',
    benefit: '이 교훈으로 범위를 좁혀 렛츠 캘린더를 완성했습니다.',
    category: 'lifestyle',
    categoryLabel: '가족 & 라이프',
    status: 'archived',
    statusLabel: '아카이브',
    badge: '렛츠 캘린더의 출발점',
    accentColor: '#84cc16',
    summary: '렛츠 캘린더의 출발점이 된, 멈춘 실험',
    description: '',
    highlights: [],
    techStack: ['JavaScript', 'Supabase', 'Cloudflare'],
    stats: '아카이브',
    url: null,
    githubUrl: null,
    screenshot: 'assets/screenshots/limery.webp',
    featured: false
  }
];

export const PORTFOLIO_STATS = {
  totalProjects: PROJECTS.length,
  liveServices: PROJECTS.filter(p => p.status === 'live').length,
  publicRepos: PROJECTS.filter(p => Boolean(p.githubUrl)).length,
  techCategories: ['Frontend', 'Backend & Streaming', 'Browser Extensions', 'Data Pipeline']
};
