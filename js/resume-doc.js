/* v23 · 문서형 이력서 + 포트폴리오 (SK일렉링크 지원 당시 양식 기반, 2026.12 최신화)
   - 상단 '이력서' 버튼(#resume-toggle)으로 포트폴리오 ↔ 문서 화면 전환
   - PDF 뷰어가 아닌 일반 웹 문서처럼 위에서 아래로 이어지는 한 장의 문서
   - 공개 레포이므로 전화번호·이메일 평문·생년월일·주소·군번은 넣지 않는다.
     이메일은 기존 .js-email 버튼(클릭 시 조합)만 사용한다. */

const EMAIL_M = '116.118.106.53.121.108.125.104.117.71.58.56.57.126.128.119';
const emailBtn = (cls = 'doc-contact__link') =>
  `<button type="button" class="${cls} js-email" data-m="${EMAIL_M}" aria-label="이메일 보내기">이메일 보내기</button>`;

const DOC_HTML = `
  <div class="doc__bar">
    <nav class="doc__toc" aria-label="문서 목차">
      <a href="#doc-resume">이력서</a>
      <a href="#doc-portfolio">포트폴리오</a>
    </nav>
    <button type="button" class="doc__back" id="doc-back">← 포트폴리오 화면으로</button>
  </div>

  <section class="doc__part" id="doc-resume" aria-labelledby="doc-resume-t">
    <div class="doc__sheet">
      <header class="doc-head">
        <div class="doc-head__name">
          <p class="doc-eyebrow">이력서 · Product Designer</p>
          <h2 id="doc-resume-t">박영우 <small>Park Young Woo</small></h2>
        </div>
        <div class="doc-contact">
          ${emailBtn()}
          <a class="doc-contact__link" href="https://github.com/pyw31337" target="_blank" rel="noopener noreferrer">github.com/pyw31337</a>
          <a class="doc-contact__link" href="https://pyw31337.github.io/all/">pyw31337.github.io/all</a>
        </div>
      </header>

      <p class="doc-intro">서비스 UI/UX를 14년 넘게 설계해 온 프로덕트 디자이너입니다. 현장의 흐름이 끊기지 않는 화면을 목표로, 문제를 듣고 유사 서비스와 비교해 차별점을 정합니다. 최근에는 기획자의 화면 기획을 바탕으로 약국 터치 올인원 POS의 약사용·고객용 화면 UI 디자인을 맡아 납품했고, AI 도구로 개인 서비스를 기획부터 운영까지 직접 만들고 있습니다.</p>

      <section class="doc-sec">
        <h3 class="doc-h">핵심 역량</h3>
        <ul class="doc-caps">
          <li><b>복잡한 업무 화면 디자인</b><span>처방·일반 판매·결제를 한 흐름으로 묶은 약국 POS의 UI 디자인</span></li>
          <li><b>프로토타이핑</b><span>Figma 시안과 실제 화면 기반 인터랙션 시연으로 흐름을 합의</span></li>
          <li><b>디자인 시스템</b><span>몰테일·셀메드 등에서 유지보수용 디자인 시스템을 만들어 납품·배포</span></li>
          <li><b>구현까지 고려한 협업</b><span>퍼블리싱을 익혀 구현하기 쉬운 UI로 설계, 어려운 표현은 방법을 먼저 제안</span></li>
          <li><b>조율 · 디렉팅</b><span>기획·고객사와 근거로 합의, 팀 리딩, 에이전시·외주 작업물 검수</span></li>
          <li><b>AI 활용</b><span>AI 도구와 함께 디자인한 화면을 실제 작동하는 서비스로 구현·운영</span></li>
        </ul>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">경력</h3>
        <div class="doc-tbl-wrap">
          <table class="doc-tbl doc-tbl--career">
            <thead><tr><th>기간</th><th>회사</th><th>직위</th><th>주요 업무</th></tr></thead>
            <tbody>
              <tr><td data-l="기간">2022.12 – 재직 중 (2026.12 퇴직 예정)</td><th scope="row" data-l="회사">크레소티</th><td data-l="직위">개발기획부 · 책임매니저</td><td data-l="주요 업무">온누리 약국 POS UI 디자인·납품, 셀메드 쇼핑몰, 신규 그룹웨어 통합 설계</td></tr>
              <tr><td data-l="기간">2012.02 – 2022.11</td><th scope="row" data-l="회사">코리아센터</th><td data-l="직위">디자인UX본부 · 과장(팀장)</td><td data-l="주요 업무">몰테일 등 커머스 서비스 UI/UX, 신규 서비스 구축</td></tr>
              <tr><td data-l="기간">2010.07 – 2012.01</td><th scope="row" data-l="회사">아트서비스</th><td data-l="직위">디자인팀 · 사원</td><td data-l="주요 업무">영화 홍보용 인터랙티브 광고</td></tr>
              <tr><td data-l="기간">2010.03 – 2010.07</td><th scope="row" data-l="회사">대대에프씨(대대푸드원)</th><td data-l="직위">디자인팀 · 사원</td><td data-l="주요 업무">프랜차이즈 브랜드 마케팅 디자인</td></tr>
              <tr><td data-l="기간">2007.12 – 2009.12</td><th scope="row" data-l="회사">캘리세상</th><td data-l="직위">공동 창업 · 디자인 총괄</td><td data-l="주요 업무">상품 기획·운영·마케팅까지 총괄</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">도구</h3>
        <dl class="doc-tools">
          <div><dt>디자인</dt><dd>Figma(온누리 POS·차세대(BOSS) 시안 디자인·납품), Photoshop, Illustrator, After Effects, Premiere</dd></div>
          <div><dt>구현 이해</dt><dd>HTML, CSS, jQuery, PHP, MySQL (개발자와의 협업·검수에 활용)</dd></div>
        </dl>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">지원 동기</h3>
        <blockquote class="doc-quote">오너들이 남기는 불편과 만족의 이야기를 꾸준히 살펴 왔습니다. 많은 분이 불편하고 어렵게 느끼는 지점을 직접 파고들어 함께 개선하는 일을 하고 싶습니다.</blockquote>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">주요 프로젝트</h3>
        <ol class="doc-projs">
          <li class="doc-proj is-key">
            <header class="doc-proj__head">
              <h4><a href="work/onnuri-pos.html">온누리 안드로이드 POS</a></h4>
              <p class="doc-proj__meta"><span>크레소티</span><span>2025.06 – 2026.09</span></p>
              <p class="doc-chip">UI 디자인 단독(100%)</p>
            </header>
            <dl class="doc-rows">
              <div><dt>협업</dt><dd>기획자가 화면 기획을 작성해 전달했고, 이를 바탕으로 UI를 디자인.</dd></div>
              <div><dt>문제</dt><dd>처방 수납과 일반 판매의 이중 입력, 혼잡 시간 수납 대기, 남지 않는 고객 정보, 수작업 마감. 온누리 브랜드가 드러나지 않아 가맹 약국 만족도가 낮다는 의견.</dd></div>
              <div><dt>한 일</dt><dd>담당자 미팅으로 문제 정의 → 시안 3종 제안(2안 채택) → 판매·처방·단축키·고객·판매내역 화면 디자인 → 고객용 화면, 아이콘. 실제 화면 기반으로 인터랙션 흐름을 시연하며 시안 브리핑.</dd></div>
              <div><dt>화면 구성</dt><dd>온누리 블루는 틀에만 두고 내용은 흰 면으로. 총 결제금액은 노란 숫자로 강조하고, 결제·취소 버튼은 크게 두고 색으로 역할을 구분.</dd></div>
              <div><dt>결과</dt><dd>온누리 약국 POS로 납품. 가맹 영업용 브로슈어까지 제작.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4>사내 그룹웨어</h4>
              <p class="doc-proj__meta"><span>크레소티</span></p>
            </header>
            <dl class="doc-rows">
              <div><dt>한 일</dt><dd>여러 곳에 흩어진 기능을 한곳으로 모으는 새 그룹웨어 설계.</dd></div>
              <div><dt>결과</dt><dd>외부 유료 서비스를 내부 운영으로 전환하고, 자료의 외부 유출을 막는 구조 마련.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4>셀메드 쇼핑몰</h4>
              <p class="doc-proj__meta"><span>크레소티</span><span>입사 후 첫 프로젝트</span></p>
            </header>
            <dl class="doc-rows">
              <div><dt>한 일</dt><dd>외주 고객사의 쇼핑몰을 만드는 프로젝트. 이후 유지보수를 위한 디자인 시스템을 함께 납품·배포.</dd></div>
            </dl>
          </li>
          <li class="doc-proj is-key">
            <header class="doc-proj__head">
              <h4><a href="work/caravantail.html">카라반테일 웹서비스 구축</a></h4>
              <p class="doc-proj__meta"><span>코리아센터</span><span>2017 – 2021</span></p>
              <p class="doc-chip">디자인 담당 팀장(디자인 100%)</p>
            </header>
            <dl class="doc-rows">
              <div><dt>협업</dt><dd>카라반테일팀 영업·마케팅 담당자가 화면 기획을 전달. 대상은 예비 구매자·오너·예비 가맹점주.</dd></div>
              <div><dt>문제</dt><dd>카라반은 커뮤니티에서 알음알음 찾아 사야 했고, 직접 볼 쇼룸과 믿을 만한 A/S가 없었음.</dd></div>
              <div><dt>한 일</dt><dd>전달받은 화면 기획안에 더해 제안 시안을 함께 제시. 전시장·공식 수입·사후 관리를 첫 화면의 중심에 두고, 대리점 A/S·예약 화면까지 PC 49개 화면.</dd></div>
              <div><dt>결과</dt><dd>제안 시안이 채택되어 2018.02 오픈. 경차 캠핑카 ‘로디’, 셰어링 ‘꿈카’ PC·모바일로 확장.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4><a href="work/taillist.html">테일리스트 리뉴얼 제안</a></h4>
              <p class="doc-proj__meta"><span>코리아센터</span><span>2018.07</span></p>
              <p class="doc-chip">디자인 리드(2인)</p>
            </header>
            <dl class="doc-rows">
              <div><dt>문제</dt><dd>상품 하나에 노출되는 정보가 11개로, 비교한 서비스(4–6개)보다 많고 우선순위가 없었음.</dd></div>
              <div><dt>한 일</dt><dd>현황·SWOT 분석 후 설명 캡션은 살리고 핵심 정보는 썸네일에 담는 방향으로 PC웹 3안과 모바일 앱 시안 제안.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4><a href="work/edgebook.html">엣지북 앱 리뉴얼 제안</a></h4>
              <p class="doc-proj__meta"><span>코리아센터</span><span>2018.08</span></p>
              <p class="doc-chip">디자인 리드(2인)</p>
            </header>
            <dl class="doc-rows">
              <div><dt>문제</dt><dd>메인에 상품이 아닌 상점이 먼저 나와 낯선 몰을 하나씩 들어가야 했음.</dd></div>
              <div><dt>한 일</dt><dd>연관 상품 번호 연결, 모노톤 바탕, 업데이트 시각 표시 등의 방향으로 시안 4안 제안.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4>시안 공유·작업 이력 도구</h4>
              <p class="doc-proj__meta"><span>코리아센터</span></p>
              <p class="doc-chip">자발적 개선</p>
            </header>
            <dl class="doc-rows">
              <div><dt>문제</dt><dd>시안을 JPG로 메신저에 보내 최신본을 찾기 어렵고 휴대폰에서 보기 힘들었음.</dd></div>
              <div><dt>결과</dt><dd>버전별 이력과 모바일 슬라이드 검토 페이지를 직접 만들었고, 디자인UX본부 표준이 되어 모든 프로젝트 공유·납품에 사용.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4>디자인 시스템 · 외주 감수</h4>
              <p class="doc-proj__meta"><span>장기 운영·신규 프로젝트</span></p>
            </header>
            <dl class="doc-rows">
              <div><dt>한 일</dt><dd>몰테일 등 장기 운영·신규 프로젝트에서 이후 유지보수를 위한 디자인 시스템을 만들어 함께 납품·배포.</dd></div>
              <div><dt>감수</dt><dd>업무가 몰릴 때 맡긴 에이전시·외주 디자이너의 작업물을 검수하고 수정을 요청해 마무리.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4>팀 리딩 · 개발 협업</h4>
              <p class="doc-proj__meta"><span>코리아센터</span></p>
              <p class="doc-chip">디자인 팀장</p>
            </header>
            <dl class="doc-rows">
              <div><dt>팀</dt><dd>차장·과장·대리 팀원. 유지보수는 담당 서비스별로 권한을 나누고, 신규 프로젝트는 지원을 받아 함께 제안 시안을 논의·제작.</dd></div>
              <div><dt>개발</dt><dd>결과물이 시안과 달라지는 문제를 줄이려 퍼블리싱을 익혀 구현하기 쉬운 UI로 설계하고, 어려운 표현은 기술·코드를 찾아 먼저 제안.</dd></div>
            </dl>
          </li>
          <li class="doc-proj">
            <header class="doc-proj__head">
              <h4><a href="work/koreacenter.html">몰테일 · 커머스 서비스 운영</a></h4>
              <p class="doc-proj__meta"><span>코리아센터</span><span>2012 – 2022</span></p>
            </header>
            <dl class="doc-rows">
              <div><dt>한 일</dt><dd>몰테일 서비스 화면의 유지보수와 개편안, 쇼핑몰 PC·모바일 UI, 앱 화면 디자인. 레거시가 많은 서비스는 큰 틀을 유지하며 단계적으로 개선.</dd></div>
            </dl>
          </li>
        </ol>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">개인 프로젝트 2026 <small>기획·디자인·운영 단독(100%), AI 도구로 구현</small></h3>
        <ul class="doc-cards">
          <li>
            <img src="assets/screenshots/calendar.webp" alt="렛츠 캘린더 화면" width="1280" height="900" loading="lazy" decoding="async">
            <div><h4>렛츠 캘린더 <span>기록·정산</span></h4><p>사진·일정·지출이 서비스마다 분리. 시간축으로 사람·장소·사진·지출 연결. 모임 정산 공유</p></div>
          </li>
          <li>
            <img src="assets/screenshots/camp.webp" alt="렛츠 캠핑 화면" width="1280" height="800" loading="lazy" decoding="async">
            <div><h4>렛츠 캠핑 <span>검색·비교</span></h4><p>서비스마다 제각각인 캠핑장 정보. 표준 스펙을 먼저 정의해 같은 기준으로 비교. 예약 오픈·날씨 확인</p></div>
          </li>
          <li>
            <img src="assets/screenshots/art.webp" alt="렛츠 아트 화면" width="1280" height="800" loading="lazy" decoding="async">
            <div><h4>렛츠 아트 <span>감상·큐레이션</span></h4><p>세계 미술관의 공개 소장품을 거실 액자로. 미술관·작가·테마·시대로 고르고, 음성 도슨트로 한 점씩 깊게 감상</p></div>
          </li>
          <li>
            <img src="assets/screenshots/hair-main.webp" alt="렛츠 헤어 화면" width="1280" height="800" loading="lazy" decoding="async">
            <div><h4>렛츠 헤어 <span>예약</span></h4><p>1인 미용실의 예약 전화 부담과 말로만 하는 상담. 가입 없는 링크 예약. 단계별로 맞춰 보는 스타일 카탈로그</p></div>
          </li>
        </ul>
        <p class="doc-note">이 밖의 서비스까지 <a href="https://pyw31337.github.io/all/">pyw31337.github.io/all</a>에서 직접 써 보실 수 있습니다.</p>

        <div class="doc-recent">
          <h4>최근 프로젝트 — 직접 만들고 운영 중 (2024–2026)</h4>
          <ul>
            <li><b>렛츠(Lets) 시리즈 18개 서비스</b> — 렛츠허브 포함. 2024년 렛츠헤어를 시작으로 2026년 12월 현재 18개 서비스(직접 겪은 불편을 표준 데이터로 비교·탐색). 대표: 렛츠 캘린더 · 렛츠뷰 · 렛츠아트 · 렛츠뮤직 · 렛츠에셋 · 렛츠인슈 · 렛츠카트 · 렛츠피플 · 렛츠로 · 렛츠뉴스(제작 중) · 렛츠캠핑 · 렛츠픽 · 컬처플로우</li>
            <li><b>렛츠 통합 플랫폼</b> — Cloudflare Pages·Workers·D1 기반 공통 계정(lets-account)과 공통 SDK(lets-auth.js)로 16개 서비스의 로그인·좋아요·알림·글자 크기·다크모드를 통일. 구글·네이버·카카오 OAuth 연동 구성</li>
            <li><b>LDS(Let's Design System) v5.9.0</b> — 공통 토큰·레이아웃 위계·헤더·마이페이지·컴포넌트·모션 10원칙을 문서로 정리해 전 서비스에 적용. 320px·768px·PC 전수 감사, 초기 진입 속도 개선(16개 서비스 초기 전송량 25.12MB → 14.29MB, −43%)</li>
            <li><b>라임리 — 시공간 타임라인 온톨로지</b> — 가족의 일정·장소·지출·사진·인물 데이터 약 5.3만 행(캘린더 14,544 · 장소 1,369곳·방문 1,744 · 가계부 23,386 · 커머스 2,297 · 사진 메타 1,800)을 하나의 타임라인으로 잇는 개인 데이터 백과사전. 2026-05 중단 후 2026-11 Cloudflare Pages·D1·Access 기반으로 재구축해 운영 중(온톨로지 V4·아침 브리핑 웹 푸시·문서 보관함·관리포인트)</li>
            <li><b>AI 자동화·데이터 파이프라인</b> — 서비스별 공식 API·공공데이터를 GitHub Actions와 집 아이맥 M1·회사 맥미니(한국 IP) 워커로 이중 수집해 Cloudflare R2·D1·KV에 저장. 6시간 주기 운영 감시, 배포 전 스모크 테스트, 검색 색인·PWA·OG 자산 자동화를 직접 운영</li>
          </ul>
        </div>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">AI 활용</h3>
        <ul class="doc-caps doc-caps--two">
          <li><b>방식</b><span>AI 도구와 협업해 디자인한 화면을 실제 작동하는 서비스로 만들고, 직접 써 보며 고칩니다.</span></li>
          <li><b>역할 구분</b><span>구현 속도는 AI의 도움을 받고, 문제 정의·우선순위·화면 요소 하나하나의 이유는 직접 정합니다.</span></li>
        </ul>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">코리아센터 이전 경력</h3>
        <ul class="doc-before">
          <li><time>2010.07 – 2012.01</time><div><b>아트서비스 <small>디자인팀</small></b><p>영화 홍보용 플래시 배너·인터랙티브 광고의 모션·스크립트 작업</p></div></li>
          <li><time>2010.03 – 2010.07</time><div><b>대대에프씨(대대푸드원) <small>디자인팀</small></b><p>신규 브랜드 런칭 디자인, 전시 부스 디자인, 가맹점 영업 지원 콘텐츠</p></div></li>
          <li><time>2007.12 – 2009.12</time><div><b>캘리세상 <small>공동 창업</small></b><p>3인 창업. 캘리그라피 디자인, 상품 개발, 발송·고객 응대, 사이트 운영, 온라인 마케팅까지 담당</p></div></li>
        </ul>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">성과</h3>
        <ul class="doc-ach">
          <li><b>45<small>분</small></b><p>직접 구상한 ‘블랙홀접시’가 현대홈쇼핑 첫 방송에서 1,200세트 매진, 약 1억 원 (2014.08)</p></li>
          <li><b>2<small>건</small></b><p>특허 출원 — 유수분분리 접시(2013.03), 뚜껑(2014.03)</p></li>
          <li><b class="doc-ach__t">수상</b><p>맥스무비 특수광고 · 디자인정글 UCC정글 명예의 전당, 부산 기장 홈페이지 금상(2002), 21c 웹콘테스트 장려상(2002)</p></li>
        </ul>
      </section>

      <section class="doc-sec">
        <h3 class="doc-h">학력 · 병역 · 자격</h3>
        <div class="doc-tbl-wrap">
          <table class="doc-tbl doc-tbl--edu">
            <tbody>
              <tr><td data-l="기간">2004.03 – 2008.02</td><td data-l="내용">청강문화산업대학 컴퓨터그래픽디자인과 · 수석 입학 · 성적 장학 3회</td></tr>
              <tr><td data-l="기간">2001.03 – 2004.02</td><td data-l="내용">해운대고등학교 (이과)</td></tr>
              <tr><td data-l="기간">2005.03 – 2007.03</td><td data-l="내용">육군 병장 만기전역 (관리회계병)</td></tr>
              <tr><td data-l="구분">자격</td><td data-l="내용">운전면허 1종 대형·특수·보통, 워드프로세서 1급</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </section>

  <section class="doc__part doc-portfolio" id="doc-portfolio" aria-labelledby="doc-portfolio-t">
    <div class="doc__sheet">
      <header class="doc-cover">
        <div class="doc-cover__main">
          <p class="doc-eyebrow">Product Design Portfolio</p>
          <h2 id="doc-portfolio-t">현장의 흐름이<br>끊기지 않는<br><mark>화면</mark></h2>
          <p class="doc-cover__who"><b>박영우</b> Park Young Woo</p>
        </div>
        <ol class="doc-cover__toc">
          <li><span>01</span><div><b>온누리 안드로이드 POS</b><small>약국 투약대 단말 · 고객용 화면</small></div></li>
          <li><span>02</span><div><b>카라반테일</b><small>카라반 브랜드 웹서비스</small></div></li>
          <li><span>03</span><div><b>직접 운영하는 서비스</b><small>메트로 · 캠핑 · 헤어 · 캘린더</small></div></li>
        </ol>
      </header>

      <article class="doc-case" aria-labelledby="doc-c1">
        <header class="doc-case__head">
          <div><p class="doc-kicker">01 · 온누리 안드로이드 POS</p><h3 id="doc-c1">약국 투약대의 일을 한 화면에</h3></div>
          <p class="doc-case__sub">기획자의 화면 기획을 바탕으로, 약사용·고객용 UI를 디자인했습니다.</p>
        </header>
        <div class="doc-grid2">
          <div>
            <dl class="doc-meta">
              <div><dt>역할</dt><dd>UI 디자인 단독 (100%)</dd></div>
              <div><dt>협업</dt><dd>기획자(화면 기획) · 온누리 담당자 · 개발</dd></div>
              <div><dt>기간</dt><dd>2025.06 – 2026.09 · 15차</dd></div>
              <div><dt>결과</dt><dd>온누리 약국 POS 디자인 납품</dd></div>
            </dl>
            <h4 class="doc-subh">풀어야 했던 것</h4>
            <ol class="doc-list5">
              <li>처방 수납과 일반 판매의 이중 입력</li>
              <li>혼잡 시간의 수납 대기</li>
              <li>남지 않는 고객 정보</li>
              <li>수작업 마감 정산</li>
              <li>온누리답지 않은 화면</li>
            </ol>
          </div>
          <figure class="doc-shot">
            <img src="assets/work/onnuri/brochure-1.webp" alt="온누리 안드로이드 포스 브로슈어" width="1600" height="1138" loading="lazy" decoding="async">
            <figcaption>온누리 안드로이드 포스 — 가맹 영업용 브로슈어</figcaption>
          </figure>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c2">
        <header class="doc-case__head">
          <div><p class="doc-kicker">01 · 메인 판매 화면</p><h3 id="doc-c2">눈이 먼저 가야 할 곳부터</h3></div>
        </header>
        <div class="doc-grid2">
          <figure class="doc-shot">
            <img src="assets/work/onnuri/pos-main.webp" alt="온누리 POS 메인 판매 화면" width="1280" height="800" loading="lazy" decoding="async">
          </figure>
          <ol class="doc-points">
            <li><b>브랜드 색은 틀에만</b><span>온누리 블루는 화면의 테두리에 두고, 내용 영역은 흰 면으로 비워 글자가 먼저 읽히게 했습니다.</span></li>
            <li><b>상품명은 크게, 나머지는 작게</b><span>재고·단가·규격은 한 줄 아래에 작은 글씨와 색으로 구분해, 이름부터 눈에 들어옵니다.</span></li>
            <li><b>고른 것은 확실하게</b><span>선택한 줄은 테두리, 배경, 굵은 글씨를 함께 바꿔 어느 처방을 보는지 놓치지 않게 했습니다.</span></li>
            <li><b>총액이 가장 눈에 띄게</b><span>주황 바에서 총 결제금액만 노란 숫자로 두어, 고객에게 말할 금액을 바로 찾습니다.</span></li>
            <li><b>버튼은 크게, 역할은 색으로</b><span>손가락으로 누르기 좋은 크기에 결제는 초록, 취소는 분홍, 영수증은 회색으로 나눴습니다.</span></li>
          </ol>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c3">
        <header class="doc-case__head">
          <div><p class="doc-kicker">01 · 시안 비교</p><h3 id="doc-c3">여러 방향을 놓고 2안으로</h3></div>
          <p class="doc-case__sub">1차에서 방향을 정하고, 큰 틀을 유지한 채 15차까지 넓혔습니다.</p>
        </header>
        <div class="doc-grid2">
          <figure class="doc-shot">
            <img src="assets/work/onnuri/pos-explore.webp" alt="온누리 POS 1차 탐색 시안" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption>1차 탐색 시안 중 하나 — 왼쪽 세로 메뉴와 그라디언트 배경.</figcaption>
          </figure>
          <dl class="doc-rows doc-rows--lg">
            <div><dt>왜 2안인가</dt><dd>둥근 형태와 아이덴티티 컬러의 기능별 배분이 나이 든 사용자에게 더 직관적이었습니다.</dd></div>
            <div><dt>다른 안의 역할</dt><dd>1·2·3안이 서로의 단점을 상쇄하도록 제안해, 1·3안의 아쉬운 점을 2안에서 보완했습니다.</dd></div>
            <div><dt>합의하는 방법</dt><dd>실제 화면으로 인터랙션을 구현해, 어떤 단계로 진행되는지 보여 주며 설명했습니다.</dd></div>
          </dl>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c4">
        <header class="doc-case__head">
          <div><p class="doc-kicker">01 · 터치 입력</p><h3 id="doc-c4">외우지 않고, 타이핑은 최소로</h3></div>
          <p class="doc-case__sub">마우스와 키보드가 없는 올인원 단말입니다.</p>
        </header>
        <div class="doc-grid2">
          <figure class="doc-shot">
            <img src="assets/work/onnuri/pos-quick.webp" alt="온누리 POS 상품 퀵 등록 팝업과 온스크린 키보드" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption>상품 퀵 등록 — 팝업과 온스크린 키보드를 나란히 두어 입력 칸이 가려지지 않습니다. 고객 등록도 같은 형식입니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/work/onnuri/pos-price.webp" alt="온누리 POS 판매가 자동 입력 팝업" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption>판매가 자동 입력 — 최다·최고·최저 판매가를 큰 버튼 세 개로. 기억에 기대지 않고 한 번에 고릅니다.</figcaption>
          </figure>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c5">
        <header class="doc-case__head">
          <div><p class="doc-kicker">01 · 고객용 화면</p><h3 id="doc-c5">약사의 설명을 화면이 대신하게</h3></div>
          <p class="doc-case__sub">800×480 고객용 화면은 약사용과 같은 용어·금액 구조를 씁니다.</p>
        </header>
        <div class="doc-grid2 doc-grid2--3">
          <figure class="doc-shot">
            <img src="assets/work/onnuri/cust-summary.webp" alt="온누리 POS 고객용 화면 — 결제 상품 요약" width="800" height="480" loading="lazy" decoding="async">
            <figcaption>결제 상품 요약 — 처방과 일반 상품을 나눠 보여 줍니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/work/onnuri/cust-pay.webp" alt="온누리 POS 고객용 화면 — 결제 안내" width="800" height="480" loading="lazy" decoding="async">
            <figcaption>결제 안내 — 금액과 바코드를 크게.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/work/onnuri/cust-fail.webp" alt="온누리 POS 고객용 화면 — 결제 실패 안내" width="800" height="480" loading="lazy" decoding="async">
            <figcaption>결제 실패 — 다음 행동까지 안내합니다.</figcaption>
          </figure>
        </div>
        <div class="doc-callout">
          <h4>고객이 읽는 화면은 다르게</h4>
          <p>약사용 화면은 정보를 촘촘히 담고, 고객용 화면은 마주 선 거리에서도 읽히도록 금액과 다음 행동만 크게 남겼습니다.</p>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c6">
        <header class="doc-case__head">
          <div><p class="doc-kicker">02 · 카라반테일</p><h3 id="doc-c6">처음 보는 브랜드를<br>믿게 만드는 첫 화면</h3></div>
        </header>
        <div class="doc-grid2">
          <div>
            <p class="doc-lead">카라반은 커뮤니티에서 알음알음 사야 했고, 직접 볼 쇼룸과 믿을 만한 A/S가 없었습니다. 상품 목록보다 실체가 있다는 확신이 먼저라고 판단해, 직접 지은 센터를 첫 화면에 두었습니다.</p>
            <dl class="doc-meta">
              <div><dt>역할</dt><dd>디자인 담당 팀장 · 디자인 100%</dd></div>
              <div><dt>기간</dt><dd>2017 – 2018.02 오픈, 후속 – 2021</dd></div>
              <div><dt>산출</dt><dd>PC웹 구축과 로디·꿈카 확장</dd></div>
              <div><dt>결과</dt><dd>제안 시안 채택 · 2018.02 오픈</dd></div>
            </dl>
          </div>
          <figure class="doc-shot">
            <img src="assets/work/caravantail/ct-main.webp" alt="카라반테일 메인 화면 — 직접 지은 전시장과 정비센터" width="1600" height="1446" loading="lazy" decoding="async">
          </figure>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c7">
        <header class="doc-case__head">
          <div><p class="doc-kicker">02 · 사용자별 화면</p><h3 id="doc-c7">사는 사람, 산 사람, 쓰는 사람</h3></div>
          <p class="doc-case__sub">전달받은 기획안을 살린 안과, 우선순위·비중·카피를 다시 짠 제안 시안을 함께 냈습니다.</p>
        </header>
        <div class="doc-grid3">
          <figure class="doc-shot">
            <img src="assets/work/caravantail/ct-showroom.webp" alt="카라반테일 전시장·정비센터 소개 화면" width="1600" height="1429" loading="lazy" decoding="async">
            <figcaption><b>사기 전 — 장소를 먼저</b>전시장·정비센터를 큰 사진과 세 장의 카드로 반복해, 길어도 리듬 있게 읽히게 했습니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/work/caravantail/ct-dealer.webp" alt="카라반테일 대리점 A/S 찾기 화면" width="1600" height="1261" loading="lazy" decoding="async">
            <figcaption><b>산 뒤 — 가까운 A/S</b>지도에서 대리점을 찾아, 구입처 한 곳에 의존하던 불안을 줄였습니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/work/caravantail/ct-reserve.webp" alt="카라반테일 오너 테일플랜즈 예약 화면" width="1600" height="1177" loading="lazy" decoding="async">
            <figcaption><b>오너 — 다시 오게</b>오너 전용 숙박을 달력에서 바로 예약해, 구매 이후의 방문으로 이어지게 했습니다.</figcaption>
          </figure>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c8">
        <header class="doc-case__head">
          <div><p class="doc-kicker">03 · 직접 운영하는 서비스</p><h3 id="doc-c8">기획부터 운영까지 혼자</h3></div>
          <p class="doc-case__sub">디자인한 화면을 AI 도구로 구현하고, 직접 쓰면서 고칩니다.</p>
        </header>
        <div class="doc-grid2">
          <figure class="doc-shot">
            <img src="assets/screenshots/metro.webp" alt="렛츠메트로 지도 화면" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption><b>렛츠메트로 <small>지도 · 실시간</small></b>지도에서 역을 고르면 혼잡도, 열차 도착, 편의시설이 옆에 모입니다. 정보가 늦으면 늦다고 표시합니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/screenshots/camp.webp" alt="렛츠 캠핑 화면" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption><b>렛츠 캠핑 <small>검색 · 비교</small></b>서비스마다 제각각인 캠핑장 정보를 표준 스펙으로 먼저 정리해, 같은 기준으로 비교합니다.</figcaption>
          </figure>
        </div>
      </article>

      <article class="doc-case" aria-labelledby="doc-c9">
        <header class="doc-case__head">
          <div><p class="doc-kicker">03 · 직접 운영하는 서비스</p><h3 id="doc-c9">가까운 사람의 불편에서</h3></div>
        </header>
        <div class="doc-grid2">
          <figure class="doc-shot">
            <img src="assets/screenshots/hair-main.webp" alt="렛츠 헤어 예약 화면" width="1280" height="800" loading="lazy" decoding="async">
            <figcaption><b>렛츠 헤어 <small>예약</small></b>어머니의 미용실에서 시술 중 걸려 오는 예약 전화를 보고, 가입 없이 링크로 예약하게 했습니다.</figcaption>
          </figure>
          <figure class="doc-shot">
            <img src="assets/screenshots/calendar.webp" alt="렛츠 캘린더 화면" width="1280" height="900" loading="lazy" decoding="async">
            <figcaption><b>렛츠 캘린더 <small>일정 · 정산</small></b>모임의 일정, 장소, 사진, 정산을 ‘그날’ 하나의 축에 모았습니다.</figcaption>
          </figure>
        </div>
      </article>

      <footer class="doc-end">
        <p class="doc-eyebrow">마무리</p>
        <h3>불편하고 어렵게 느끼는 지점을<br>직접 파고들어 개선하고 싶습니다</h3>
        <p>오너들이 남기는 불편과 만족의 이야기를 꾸준히 살펴 왔습니다. 이제는 지켜보는 데서 나아가, 그 불편을 화면으로 풀어내고 싶습니다.</p>
        <div class="doc-end__who">
          <b>박영우</b> Park Young Woo · Product Designer
          <div class="doc-end__links">
            ${emailBtn('doc-end__link js-email')}
            <a class="doc-end__link" href="https://github.com/pyw31337" target="_blank" rel="noopener noreferrer">github.com/pyw31337</a>
            <a class="doc-end__link" href="https://pyw31337.github.io/all/">pyw31337.github.io/all</a>
          </div>
        </div>
      </footer>
    </div>
  </section>
`;

(function initResumeDoc() {
  const doc = document.getElementById('resume-doc');
  const btn = document.getElementById('resume-toggle');
  const brand = document.querySelector('.nav__brand');
  const nav = document.getElementById('nav');
  const mn = document.getElementById('mnav');
  const mt = document.getElementById('menu-toggle');
  if (!doc || !btn) return;

  doc.innerHTML = DOC_HTML;
  doc.setAttribute('tabindex', '-1');
  const baseTitle = document.title;
  let savedY = 0;
  let active = false;

  const closeMenu = () => {
    if (mn && !mn.hidden) {
      mn.hidden = true;
      if (mt) { mt.setAttribute('aria-expanded', 'false'); mt.setAttribute('aria-label', '메뉴 열기'); }
      document.body.classList.remove('menu-open');
    }
  };

  function enter(push = true) {
    if (active) return;
    active = true;
    savedY = window.scrollY;
    closeMenu();
    document.body.classList.add('doc-mode');
    doc.hidden = false;
    const main = document.getElementById('main');
    if (main) main.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', '포트폴리오 보기');
    btn.setAttribute('title', '포트폴리오 보기');
    if (nav) nav.classList.add('is-solid');
    document.title = '이력서 · 포트폴리오 — 박영우 PARK YOUNG WOO';
    if (push && location.hash !== '#resume') {
      history.pushState({ doc: true }, '', location.pathname + location.search + '#resume');
    }
    window.scrollTo(0, 0);
    try { doc.focus({ preventScroll: true }); } catch (e) {}
  }

  function exit(push = true) {
    if (!active) return;
    active = false;
    document.body.classList.remove('doc-mode');
    doc.hidden = true;
    const main = document.getElementById('main');
    if (main) main.removeAttribute('aria-hidden');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', '이력서 보기');
    btn.setAttribute('title', '이력서');
    document.title = baseTitle;
    if (push && location.hash === '#resume') {
      history.pushState(null, '', location.pathname + location.search);
    }
    window.scrollTo(0, savedY);
    window.dispatchEvent(new Event('scroll'));
  }

  btn.addEventListener('click', () => (active ? exit() : enter()));
  const back = doc.querySelector('#doc-back');
  if (back) back.addEventListener('click', () => exit());
  if (brand) brand.addEventListener('click', (e) => { if (active) { e.preventDefault(); exit(); } });

  // 문서 내부 목차 클릭은 해시만 바뀌므로 전환에 영향 없음. #resume 해시로 직접 열기와 뒤로가기 지원.
  const syncFromHash = () => {
    if (location.hash === '#resume') { if (!active) enter(false); }
    else if (active) {
      if (location.hash.indexOf('#doc-') === 0) return; // 문서 내부 목차 이동
      exit(false);
    }
  };
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  if (location.hash === '#resume') enter(false);
})();
