# 에이전트 핸드오프 가이드 — 포트폴리오 리뉴얼

## 읽는 순서
1. `INTERVIEW.md` — 원천 데이터(본인 발언)
   - `DESIGN_GUIDE.md` — 본인의 디자인 원칙 10가지·완료 검증표 (모든 작업의 기준)
2. `ANALYSIS.md` — 인물 분석, 관계도, 히어로 카피 후보, 서사 아웃라인
3. `RESUME.md` — 경력 전체(★ = 부각)
4. `DESIGN_DIRECTION.md` — 레퍼런스와 페이지 구조
5. 루트 `README.md`, `ADDING_PROJECT.md`, `data/projects.js`

## 원칙
- ⚠️ **사이트의 중점은 이력서가 아니라 사람과 프로젝트 소개.** 경력 섹션은 보조적·컴팩트하게(모든 이력 표시는 OK).
- 목표는 "작업물 나열"이 아니라 **사람과 철학을 보여주는 포트폴리오**. 대상: 업계 실무자·디자이너·HR.
- 본인 표현을 우선. 사실을 만들어내지 말 것(추정은 표시하고 확인 요청).

## Do
- 정적 GitHub Pages 유지(빌드 없음, `.github/workflows/deploy.yml`이 레포 루트 전체를 배포).
- `data/projects.js` 데이터 주도 구조와 `ADDING_PROJECT.md` 흐름 유지(필드 추가 시 하위 호환 + 문서 갱신).
- 라이트/다크, 모바일 320px, `keep-all`, 접근성, `prefers-reduced-motion`.

## Don't
- 주소·전화번호·생년월일 **커밋 금지**. 이메일은 mailto 버튼(JS 조합)으로만, 평문 텍스트 금지. 경력기술서 원본 PDF/이미지 커밋 금지.
- 라임리를 성공작처럼 포장 금지 — "시작 → 방치 → 렛츠 캘린더의 출발점"으로.
- 히어로에 인물/초상 이미지 금지.
- `docs/`는 Pages로 함께 공개됨을 기억할 것.

## 결정된 사항 (2026-10-28)
- [x] 히어로 카피: "흩어진 기록을 / 데이터로 연결하여, / 인사이트를 비즈니스로" (원문 그대로)
- [x] 히어로 이미지: 인물 배제, 카피에 맞는 직접 생성 이미지 권장
- [x] 렛츠 캠핑·픽·헤어 제작 계기 → INTERVIEW.md §7, ANALYSIS.md 표
- [x] 라임리 서술 흐름 확정
- [x] 크레소티 포함 전체 이력 표시 OK (단, 컴팩트)

- [x] 이메일: 이메일 주소는 연락 버튼 JS에 분할 저장 (문자코드 난독화, 주소 원문은 저장소에 기록하지 않음) — **텍스트 노출 금지, '이메일 / Email' mailto 버튼만**, JS 조합으로 HTML 원문 노출 방지
- [x] 라임리: 서비스 종료, 라이브 링크 없음, 스크린샷 확보 시 사용 OK (비공개 레포 `limery` 링크 금지)
- [x] 이중 언어: 한국어 주 + 영어 보조(서브타이틀). 히어로 영문: "Connecting scattered records into data, and turning insight into business."
- [x] 도메인: 없음, github.io 유지(추후 CNAME 가능)

## 아직 미결정
- (없음)

## 다음 단계
- [ ] 히어로 이미지 생성(인물 없음, 흩어진 기록 → 연결 → 인사이트) 후 `assets/`에 최적화(WebP/AVIF) 저장
- [ ] `data/projects.js`에 `intent / why / benefit` 필드 추가(옵션, 기존 렌더 유지)
- [ ] 라임리 항목 추가(status 'archived', url/githubUrl null)
- [ ] 라임리 스크린샷: 추후 비공개 `pyw31337/limery`의 index.html을 로컬 서빙 + 샘플 데이터로 캡처
- [ ] 영문 병기 필드(`summaryEn` 등) 추가
- [ ] 이메일 버튼(JS 난독화) 구현
- [ ] Hero → Narrative → Career → Projects 섹션 구현
- [ ] 온톨로지 연결 시각화 인터랙션
- [ ] Lighthouse·모바일 점검 후 main 푸시, Actions 배포 확인


## 진행 현황 (2026-10-28 KST)
- [x] 1차 리뉴얼 구현: `index.html` + `css/portfolio.css` + `js/portfolio.js` (구 `css/style.css`, `js/app.js`는 제거 — git 히스토리에 있음)
- [x] 히어로 이미지 생성(인물 없음): `assets/hero.webp`(데스크톱), `assets/hero-mobile.webp`(모바일 세로 크롭), `assets/hero.jpg`(폴백·OG)
- [x] `data/projects.js`에 `summaryEn/intent/why/benefit` 추가, 라임리(`status: 'archived'`, 링크 없음) 추가, featured = 렛츠 캘린더·컬처플로우·렛츠 뷰
- [x] 온톨로지 SVG 시각화(호버/포커스 인터랙션), 서비스 관계도, 경력 컴팩트(하이라이트 6 + 타임라인 + 접이식 상세)
- [x] 이메일 버튼(아이디/도메인 분할 data 속성, 클릭 시 JS 조합)
- [x] 라이트/다크, `prefers-reduced-motion`, 모바일 390px 확인, 콘솔 에러 0
- [ ] 라임리 스크린샷(로컬 서빙 + 샘플 데이터) → `screenshot` 필드에 연결
- [ ] 관계도 모바일: 현재 가로 스크롤(min-width 640px) → 세로 레이아웃 개선 여지
- [ ] 히어로 이미지 고해상도(현재 1280px 원본) 재생성 검토
- [ ] 렛츠 캘린더 스크린샷이 외부(raw.githubusercontent) URL → 로컬 `assets/screenshots/`로 교체 권장


## v2 원칙 (2026-10-28, 4차 피드백)
- **뿌리는 디자이너.** 기술·비즈니스는 '관심과 이해'로만 표현. 개발 스택(PHP/MySQL/HTML/CSS/jQuery/WordPress, AI·Firebase·정적웹·데이터파이프라인 등) 및 개발자 프레이밍은 사이트에 노출하지 않는다. 스킬은 디자인 툴(Photoshop·Illustrator·Figma·After Effects·Premiere)만.
- **라이트 기본.** 시스템 설정과 무관하게 흰 라이트 테마가 기본, 다크는 토글로만.
- 히어로 카피 3줄: 흩어진 **기록**을 / **데이터**로 연결하여, / **인사이트**를 **비즈니스**로 — 키워드만 굵고 크게(그라디언트), 조사는 가늘게.
- 히어로 이미지: 사람 없는 밝은 디자이너 책상 매크로 정물(노트 장부·필름 사진·핀 꽂힌 지도·포스트잇 탭).
- 수상은 2002년 2건만(대덕대 21c 웹콘테스트 장려상, 기장군 청년회의소 홈페이지 경진대회 금상). 고교/1997 수상 언급 금지.
- 라임리 스크린샷 반영 완료(로컬 실행, 빈 데이터, 지역 블러).

## v7 handoff (2026-10-28)
- 메인 히어로 = `js/hero/hero.js` (lab/hero-11.js 이식). 엔진 사본: `js/hero/{mech,hud,emblem,icons}.js` — lab 원본과 분리됨(메인은 #hero-stage, host=.hero 기준 좌표, IntersectionObserver로 일시정지, ResizeObserver, RM 시 정적 프레임 재그리기). lab 수정이 메인에 자동 반영되지 않음.
- 캐시 버전 `20261028-10` (css, hero.js, portfolio.js). js/hero 하위 모듈은 쿼리 없음 → 수정 시 hero.js 버전 올리고 필요하면 import에 ?v 추가.
- 포스터/OG 재생성: /workspace/pw/assets.mjs (playwright, 로컬 서버 8123). 섹션 스크린샷: /workspace/pw/secs.mjs <url> <tag>.
- 이전 히어로 복구: `git checkout hero-v5 -- index.html css/portfolio.css js/portfolio.js` (이후 변경과 충돌 주의).
- 금지 유지: 주소·전화·생년월일·이메일 평문, 이력서 PDF/이미지 커밋, limery 비공개 레포 링크, 71782f0 히스토리 재작성(사용자 승인 필요), 근거 없는 수치.
- 알려진 이슈: hero-6 lab 겹침은 lab 전용(무시). 헤드라인의 '비즈니스'는 표준어 '비즈니스'와 다른 의도된 표기 — 사용자 확인 전 변경 금지.
- 특허는 "출원 2건"으로만 표기(등록 표현 금지). 소속명은 "코리아센터 디자인UX본부". 개발 스택은 퍼블리싱 보조 역량으로만.
- 이메일: data-m(문자코드+7, 역순)으로 저장, 신뢰된 클릭 시에만 조합. 평문/분할 표기 금지.

## v11 handoff (2026-11-05)
- 신규 섹션 `#principles`(03): `.pr-grid` 카드 6개(인라인 SVG 미니 그래픽, `.is-in` 시 애니메이션), `.flow6` 일하는 방식 6단계, `.duo` Designer × AI, 인용. CSS는 portfolio.css 하단 `v11 · Principles` 블록.
- 섹션 번호: 경력 04 / 프로젝트 05(js `05-${...}`) / 프로필 06. 캐시 버전 `20261105-1`.
- 프로젝트: `news`(status 'beta' → 카드에 `.badge--beta`), `hair`는 스타일 카탈로그 반영(screenshot `hair-studio.webp`). 카테고리 `insight` 추가.
- 뉴스보드 GitHub 링크: 공개 레포 확인 후 추가(2026-11-25).
- 원칙 문구는 DESIGN_GUIDE.md와 INTERVIEW §14 기준. 개발자 프레이밍 금지 원칙 유지('구현'은 AI 쪽에만 표기).

## v12 탈고 (2026-11-05, 사용자 피드백)
- 원칙: 글은 체크리스트가 아니라 **믿음 한 줄**. 세부 수치(320px·브라우저명·(i) 등)는 사이트에 쓰지 않는다(DESIGN_GUIDE.md에만).
- 영문은 보조: `--en` 색, 작은 크기. 통계·Intent/Why/Benefit 라벨의 영문 제거.
- 중복 제거 기준 — 섹션 역할: 01 성과(사실·수치의 정본) / 02 철학(서사, 수치 반복 금지) / 03 원칙(믿음·과정) / 04 경력(이력, 성과 재나열 금지) / 06 프로필(소개·연락·지향점).
  - 02의 참고 박스(수상·경력 목록), 기존 왜·누구·무엇·우선순위 카드(→03 과정 '정의'), 04 상세의 '주요 성과'·'디자인 툴'(→06 도구) 삭제. 06의 수치 박스 삭제, '함께하고 싶은 팀' 추가.
- 표기: 내비 'Works', '특허 출원'(경력 하이라이트), Designer × AI 라벨은 '디자이너'.

## v13 (2026-11-05)
- 히어로 허브 7개(`hud.js` PK에 news 추가, hero.js는 `K = U.PK.length` 사용). 관계도에 뉴스보드(렛츠 캘린더 → '시간축 설계', 점선).
- Designer × AI: "AI는 가능성을 넓히고, 디자이너는 방향을 정합니다." 마무리 인용: "완성은 출시하는 날이 아니라, 누군가의 불편이 사라지는 날입니다."
- 렛츠 헤어 썸네일 `hair-main.webp`(예약 화면 + 스타일 히어로).

## v14 (2026-11-05) — 히어로 아이콘 모프
- 아이콘(2026-11-05 확정): 컬처플로우 = 무대 커튼+별, 렛츠 픽 = 커서+선택 영역 (키 이름은 ticket·dropper 유지).
- `emblem.setIcon(key)`: 중앙 아이콘 조각(group 4·5)이 새 아이콘 경로로 재타깃되어 흐르듯 변형(order 기반 지연). 아이콘 경로는 `js/hero/icons.js`(PK 순서: calendar·tent·cctv·ticket·dropper·scissors·news).
- `hero.js`: 4초마다 자동 순환, 허브 노드 호버(모바일은 탭) 시 해당 서비스로 전환 후 6초 고정. 활성 허브는 오렌지, 아이콘 아래 `P-0n · 이름` 라벨. reduced-motion에서는 순환 없음.

## v17 (2026-11-25) — 모바일 히어로 정리
- 허브 라벨: 캔버스 안으로 클램프(모바일은 노드 위 중앙, 데스크톱은 넘치면 반대편으로). 호버 리드아웃도 동일.
- 모바일 히어로: `S.R.h = min(H*.36, W*.72)`, `.hero__inner{padding-top:calc(96px + 81vw)}` — 짧은 화면에서 헤드라인이 그래픽을 덮지 않음(히어로가 대신 길어짐).

## v19 (2026-12-11) — 프로덕트 디자인 강화 (SK일렉링크 공고 대응)
- `work/onnuri-pos.html` 단독 페이지(인라인 CSS, 라이트/다크, theme localStorage 공유). 01-1 카드(`.pf--case`)에서 링크.
- `.pf__role`(역할 배지 줄), `.caps`(역량 6개) — portfolio.css 하단 v19 블록. projects.js `role` 필드 → 카드 첫 행 "역할".
- 데이터 기반 개선·VOC는 근거 없음 → 주장 금지(INTERVIEW §15).

## v20 (2026-12-11) — 서비스 최신화
- 신규 10개(people·law·metro·art·music·asset·insu·cart·meat·yasu) 추가, 카테고리 `finance`(경제 & 생활비). 뉴스보드 → 렛츠뉴스(live).
- 스크린샷 재촬영(1280×800, 9초 대기): camp·culture·pick·hair·news + 신규. 캘린더(로그인 화면)·렛츠 뷰(헤드리스 영상 미재생)는 기존 이미지 유지.
- 렛츠허브(`lets`)는 비밀번호 화면이라 카드에서 제외. 히어로 허브(7개)·관계도는 기존 유지.
- 신규 서비스의 `why`는 제작 계기를 인터뷰하지 않아 비워 둠(people만 인터뷰 근거로 작성).

## v21 (2026-12-11) — 유사 서비스 비교
- `data/compare.js`(COMPARE[id] = { rivals: [[이름, 장점, 아쉬운 점]], edge: [차별점] }) → 카드마다 접이식 `.cmp` "유사 서비스와 비교". 17개 서비스(라임리 제외).
- 비교 내용은 공개된 일반 정보와 사용자 관점 기준. 경쟁 서비스 비방·근거 없는 수치 금지. 우리 서비스 차별점은 실제 페이지에서 확인한 기능만.
- 렛츠뉴스는 사용자 확인으로 다시 beta(제작 중).

## v22 (2026-12-14) — 코리아센터 아카이브와 케이스 2편
- `work/koreacenter.html`(아카이브), `work/taillist.html`, `work/edgebook.html`. 원본은 저장소 밖 로컬의 코리아센터 작업 폴더 151개. 메인 01-3 카드(`.pf--full`, `.kc`)에서 링크.
- 테일리스트·엣지북의 ‘디자인 리드 · 2인’과 시점은 당시 개요 문서의 담당자 표기 근거. 채택·지표 근거는 없음 → 주장 금지. 공개는 사용자 확인(2026-12-14).
- HongSee는 사용자 단독 디자인이지만 “내세울 만한 프로젝트는 아니다”라는 사용자 판단에 따라 케이스 페이지를 삭제하고 아카이브의 작은 카드로만 남김. 다시 앞세우지 않는다.
- 공개 제외: 인물 사진 중심 화면, 전화번호·대표자 정보가 보이는 영역, 동료 이름이 있는 문서 이미지(내용만 요약).
- 케이스 페이지 `.wrap.hero` 좌우 여백 누락을 수정(카라반테일·온누리 포함).
- 확인: 라이트·다크, 320px 가로 넘침, 이미지 로딩.
- 렛츠 캘린더 화면 이미지(`calendar.webp`·`.png`)의 사람 이름은 ‘OO’로 가림. 다시 촬영하면 같은 방식으로 가린 뒤 올린다.
