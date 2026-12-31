# 렛츠 전 서비스 원장 데이터 연계 및 자가 보강 규격 (v2 초안)

> **작성일:** 2026-12-31 (KST)  
> **기준 레지스트리:** `ledger-registry.json` (이 저장소 루트) · 기존 운영 SSOT: [`pyw31337/lets/config/entity_registry.json`](https://github.com/pyw31337/lets/blob/main/config/entity_registry.json)  
> **목적:** 모든 렛츠 서비스가 자신이 책임지는 영역의 **단일 원장(Master Ledger)** 을 보유하고, 다른 서비스가 그 원장을 끌어와 활용하거나 소유 서비스로 자연스럽게 랜딩하도록 연결한다. 연결 과정에서 드러나는 **미해결 참조(부족한 데이터)** 는 매일 자동 수집·분석·보강해 데이터 품질과 서비스 품질이 스스로 향상되는 **자가 재귀 루프**를 완성한다.

---

## 1. 현황 조사 요약 (19개 활성 서비스 실측)

2026-12-31 기준 `pyw31337` 산하 19개 활성 서비스 저장소를 전수 조사한 결과, 이미 훌륭한 초석(`lets/config/entity_registry.json` v1, `lets/sdk/lets-entity.js`, `lets/data/data_ledger/latest.json`, `news` PR #219)이 놓여 있으나 다음 **네 가지 구조적 빈틈**이 존재한다.

1. **이름→ID 정적 샤드 편중:** `lets.entity_registry.v1`의 22개 엔티티 중 이름 해석 샤드(`name_index`)가 있는 것은 `person`(`people/data/search/exact/{shard}.json`) 1종뿐이다. `statute`(법령), `precedent`(판례), `org`(기관·기업), `insu_product`(보험상품) 등은 이름→ID 정적 색인이 없어 소비 서비스가 자동으로 링크를 걸기 어렵다.
2. **7개 서비스 미등록:** `metro`(671역), `hair`(540미용실), `calendar`(2,650일정), `limery`(가족 OS), `pick`, `lets`, `all`이 v1 레지스트리에 미등록이며, `meat`는 서비스만 등록되고 엔티티 종류가 비어 있다.
3. **실측 매칭의 화면 미노출:** `lets/data/data_ledger/latest.json`에 이미 실측된 고부가 연결(`camp↔cctv` 6,983건, `culture↔metro` 1,367건, `culture↔people` 372건, `law↔insu` 73건, `culture↔music` 66건)이 대부분 `현재 화면 연결: false` 상태다.
4. **미해결 큐 파편화 & 중복 원장:** `calendar`, `music`, `art`, `asset`이 각자 `missing.html` / `missing-queue.json`을 따로 두고 있으나 자동 수집·보강 루프가 연결되어 있지 않고, 인물·기업·사건·공연·상품 5대 영역에서 원장이 중복 수집되고 있다.

---

## 2. 단일 원장 소유권 맵 (1 Entity Type = 1 Owner)

| 소유 서비스 | 담당 엔티티 (`kind`) | 실측 규모 (2026-12-31) | 캐노니컬 랜딩 URL | 비고 |
|---|---|---|---|---|
| **렛츠피플** (`people`) | `person`, `org`, `case` | 인물 65,355명 | `people/person.html?id={id}` / `org.html?id={id}` | 인물·기관 단일 원장 (`wd-Q…`, `org-…`) |
| **렛츠로** (`law`) | `statute`, `precedent`, `bill` | 판례·결정 259,734건, 법령 116건(17,154조), 의안 1,167건 | `law/statutes.html?law={id}` / `cases.html?t={t}&id={id}&y={y}` / `bills.html?no={id}` | 한국 법령·판례·의안 단일 원장 |
| **렛츠인슈** (`insu`) | `insu_product`, `insu_insurer`, `insu_scene` | 상품 5,756건, 약관문서 10,543건, 보험사 30곳 | `insu/product/{id}.html` / `terms.html?insurer={name}` / `situations.html?scene={id}` | 보험 상품·약관·청구 시나리오 단일 원장 |
| **렛츠뉴스** (`news`) | `issue`, `news_entity` | 기사 묶음 2,035건 (30분 수집) | `news/?issue={id}` / `news/e/?k={name}` | 시사 이슈 타임라인 원장 (인물·법령은 소비자) |
| **렛츠뮤직** (`music`) | `music_track`, `music_playlist` | 음원 121,109곡 | `music/player.html?id={id}` / `playlists.html?pl={id}` | 곡·음원 원장 (작곡가·작사가는 `people` 소비) |
| **렛츠아트** (`art`) | `artwork`, `art_artist`, `art_museum` | 작품 95,921점 | `art/w/{id}.html` / `collection.html?type=artist&id={id}` | 작품·미술관 원장 (작가는 `people` QID 브리지) |
| **컬처플로우** (`culture`) | `culture_item` | 공연·전시·행사 7,480건 | `culture/#p={id}` | 공연·전시·행사 단일 원장 |
| **렛츠에셋** (`asset`) | `stock`, `apt` | 추적 종목 163개 + 부동산·거시 | `asset/#/s/{id}` / `asset/#/apt/{gu}/{name}/{guName}` | 시세·공시·아파트 실거래 원장 |
| **렛츠캠핑** (`camp`) | `camp_place` | 캠핑장 7,843곳 | `camp/place/{id}/` | 캠핑장 원장 |
| **렛츠뷰** (`cctv`) | `cctv_camera` | CCTV 21,145대 | `cctv/?cctv={id}` | 도로·날씨 CCTV 원장 |
| **렛츠메트로** (`metro`) | `metro_station` *(v2 신규)* | 지하철역 671개 | `metro/?station={id}` | 역·편의시설 공간 기준 원장 |
| **렛츠카트** (`cart`) | `cart_product` *(v2 신규)*, `cart_query` | 핫딜 146건 + 구매 원장 | `cart/detail.html?id={id}` / `catalog/?q={name}` | 구매 기록·상품 비교 원장 |
| **렛츠미트** (`meat`) | `meat_item` *(v2 신규)* | 시세 기록 1,039건 | `meat/detail.html?id={id}` | 축산 소매 시세 원장 |
| **렛츠헤어** (`hair`) | `hair_salon` *(v2 신규)* | 미용실 540곳 (12권역) | `hair/detail.html?id={id}` | 미용실 원장 |
| **소비·허브 서비스** | `calendar` (투영 2,650건), `limery` (비공개 가족 OS), `pick` (도구), `lets` (레지스트리·관측 허브), `all` (포트폴리오·문서) | — | — | 별도 엔티티 원장을 중복 생성하지 않고 소유 원장을 소비 |

### 중복 원장 해소 원칙 (5대 영역)
- **인물:** `people`(`wd-Q…`)이 유일한 인물 원장이다. `news`(`people.yml`, `legal` 브랜치), `music`(`artists_index.json`), `art`(`art_artist`), `law`(`people.html`), `asset`(`collect_lawyers.yml`)은 자체 인물 DB 확장을 중단하고 `wd-QID` 참조 + 미해결 갭 제출로 전환한다.
- **기업·기관·보험사:** 기관 정체성(`org-…`)은 `people`, 상장 시세·공시(`stock`)는 `asset`, 보험사 약관·상품(`insu_insurer`)은 `insu`가 소유하며 공통 식별키(DART `corp_code`, 종목코드)로 1:1 매핑한다.
- **사건·판례·분쟁:** 법령·판례·결정례·의안 원문은 `law` 단일 원장이다. `people` 사건(`case.html`)과 `insu` 보험 분쟁(`cases.html`)은 `law`의 `precedent`/`statute` ID를 참조한다.
- **공연·전시·행사:** `culture`가 원장이며 `calendar`·`camp`는 투영 캐시만 유지하고 `culture/#p={id}` 링크를 보존한다.
- **상품·가격·소비:** 구매기록·상품 원장은 `cart`, 축산 시세는 `meat`가 소유하고 `limery`는 개인 소비 뷰로 연동한다.

---

## 3. 공통 ID · 정적 인덱스 · 해석 규격 (Cloudflare D1 보호)

> **핵심 제약:** `news`, `people`, `limery`, `camp` 등이 사용 중인 Cloudflare D1의 무료 일일 읽기 한도는 **500만 건/일**이며 이미 임계치에 근접해 있다. 따라서 **서비스 간 원장 조회·이름 해석에 D1 API 직접 호출을 전면 금지**하고, **GitHub Pages 정적 JSON 인덱스**만 사용한다.

### 3.1 소유 서비스 필수 발행 파일 2종
1. **원장 메타 인덱스:** `https://pyw31337.github.io/<repo>/ledger/index.json`
   ```json
   {
     "schema": "lets.ledger_index.v1",
     "owner": "law",
     "updated_at": "2026-12-31T04:15:00+09:00",
     "kinds": {
       "statute": {
         "count": 116,
         "shard_template": "ledger/name-shards/statute/{shard}.json",
         "buckets": 256
       }
     }
   }
   ```
2. **256-버킷 이름→ID 해석 샤드:** `https://pyw31337.github.io/<repo>/ledger/name-shards/<kind>/{hh}.json`
   - **해시 규칙 (기존 `lets-entity.js` v1과 100% 동일):**
     `NFKC 정규화 → 소문자 → 앞뒤 공백 제거(trim) → 연속 공백 1칸 정리 → h = (h * 31 + codePoint) % 256 → 2자리 소문자 16진수(00~ff)`
   - **샤드 레코드 포맷:**
     ```json
     {
       "상법": [{ "id": "001702", "label": "상법", "aliases": ["상법 제638조"] }],
       "김철수": [{ "id": "wd-Q111", "hint": "정치인" }, { "id": "wd-Q222", "hint": "작곡가" }]
     }
     ```
   - **해석 원칙 (거짓 링크 0%):**
     - 후보 **정확히 1건** → 캐노니컬 상세 URL로 즉시 링크
     - 후보 **2건 이상(동명이인·동명 법령)** → 절대 첫 후보로 꽂지 않고 `fallback_url`(검색·목록)로 랜딩
     - 후보 **0건(미등록)** → 평문 유지 + **갭 큐(`missing-queue.json`)에 자동 기록**

#### 3.1.1 공통 이름 정규화와 지하철역 규칙

기본 이름 정규화는 다음 순서로 수행한다: **NFKC → 소문자(lowercase) → 앞뒤 공백 제거(trim) → 연속 공백을 일반 공백 한 칸으로 정리(collapse whitespace)**. 이름 샤드, 누락 큐 병합, 누락 큐 `id` 계산에 모두 사용한다. `calendar/scripts/missing-queue.mjs`와 `lets/scripts/gap_queue.py`는 같은 규칙을 사용하며, 공백 문자 집합도 JavaScript와 맞춘다(U+FEFF는 공백으로 처리하고 U+0085는 공백으로 처리하지 않는다).

`metro_station`은 기본 정규화 후 **지하철 원장의 공식 이름(`label`, `source_id`)과 정확히 일치하는 역을 먼저** 찾는다. 정확히 일치하는 역이 있으면 그 역만 사용하고, 없을 때만 끝의 `역` 한 글자와 남은 끝 공백을 제거해 다시 찾는다. 다른 역의 별칭이 같은 샤드 키에 함께 기록되어 있어도 공식 이름의 정확 일치를 우선한다.

- `서울` → 공식 이름이 `서울`인 역, `서울역` → 공식 이름이 `서울역`인 역. 두 역은 서로 다른 ID이며 큐에서도 병합하지 않는다.
- `강남역` → 공식 이름 `강남역`이 없으므로 `강남`으로 찾는다.
- 이름 전체가 `역` 한 글자이면 유지한다. 화면에는 원래 이름을 표시할 수 있다.
- 허브는 `metro/ledger/geo/metro_station.json`을 사용하고, 읽을 수 없으면 이름 샤드를 사용한다. 지하철 원장을 전혀 읽을 수 없으면 서로 다른 역을 합치지 않도록 기본 정규화 이름을 유지한다.

| 렛츠메트로 항목 | 규격 |
|---|---|
| 역 ID | `^st-[0-9a-f]{16}$` |
| 한국어 역명 | `source_id`, `label` (예: `강남`) |
| 이름 샤드 | `metro/ledger/name-shards/station/{hh}.json` (`metro/ledger/index.json`의 `shard_template`), 대체 경로 `metro/ledger/name-shards/metro_station/{hh}.json` |
| 상세 URL | `metro/?station={id}` |
| 좌표 | `metro/ledger/geo/metro_station.json` (WGS84 `lat`, `lng`) |

#### 3.1.2 서비스 간 브리지 스키마 (`lets.ledger_bridge.v1`)

서로 다른 서비스 원장에 존재하는 동일 인물·작가를 연결하는 공식 정적 파일 규격은 **`lets.ledger_bridge.v1`**이다. 렛츠아트는 `art/ledger/people-bridge.json`에 발행하고, `art/ledger/index.json`의 `bridges.people.path`에 위치를 기록한다.

```json
{
  "schema": "lets.ledger_bridge.v1",
  "owner": "art",
  "target": "people",
  "updated_at": "2026-12-31T11:10:23+09:00",
  "by_people_id": {
    "wd-Q117133947": [
      {
        "id": "a-0f7679ef4c",
        "label": "허건",
        "url": "art/collection.html?type=artist&id=a-0f7679ef4c",
        "count": 2
      }
    ]
  },
  "by_artist_id": {
    "a-0f7679ef4c": {
      "people_id": "wd-Q117133947",
      "people_url": "people/person.html?id=wd-Q117133947",
      "via": "artist_qid"
    }
  }
}
```

| 필드 | 규칙 |
|---|---|
| `schema` | 필수. `lets.ledger_bridge.v1` |
| `owner`, `target` | 필수. 브리지를 발행하는 서비스와 연결 대상 원장의 소유 서비스 |
| `updated_at` | 필수. KST 오프셋을 포함한 ISO 8601 시각 |
| `by_people_id` | 필수 객체. 렛츠피플 인물 ID → 작가 배열. 각 항목은 `id`(필수), `label`, `url`, `count`를 가진다. 작가가 여럿이면 작품 수(`count`)가 많은 순서로 정렬한다. |
| `by_artist_id` | 필수 객체. 작가 ID → `people_id`(필수), `people_url`, `via`를 가진 객체. `via`는 연결 근거를 기록한다. |
| 부가 정보 | `people_source`, `people_reachable`, `rule`, `counts` 등 생성 근거와 집계 정보를 담을 수 있다. |

- 브리지에는 확정적으로 연결된 항목만 기록하고, 동명이인이나 QID 충돌은 임의로 연결하지 않는다.
- `url`과 `people_url`은 `https://pyw31337.github.io/` 기준 상대 경로다.
- 두 방향은 서로 일치해야 한다. `by_artist_id[a].people_id == p`이면 `by_people_id[p]`에 `id == a`인 항목이 있어야 하며, 반대도 같다.
- 해당 ID가 없거나 브리지를 읽을 수 없으면 연결하지 않은 것으로 처리한다. 브리지는 참조만 저장하며 각 원장의 소유권을 바꾸지 않는다.

### 3.2 금지(Deprecated) 경로
`lets/config/entity_registry.json` 실측 기준 다음 경로는 절대 생성하지 않는다:
- `law/statutes.html?q=` (미지원 → 6자리 법령ID `?law={id}` 사용)
- `culture/p/<id>/` (전체 8,048건 중 400건만 정적 존재 → 기본 `culture/#p={id}` 사용)
- `cctv/?q=` (미지원 → `cctv/?cctv={id}` 사용)
- `cart/?q=` (미지원 → `cart/catalog/?q={name}` 사용)
- `meat/?q=` (미지원 → 상세 URL 신설 전까지 홈 또는 `meat/detail.html?id={id}`)

---

## 4. 공통 링크 UI 규칙 (`lets-ui-standards` 준수)

모든 소비 서비스의 원장 링크는 `lets-entity.js`가 생성하는 `<a class="lds-entity" data-kind="...">` 표준 마크업을 사용하며, `lets-ui-standards` 공통 모바일-퍼스트 규칙을 위반하지 않는다.

1. **시각 표현:** 본문 내 인물·법령·약관·작곡가 링크는 텍스트 흐름을 깨는 과도한 배지·카드 대신 **인라인 밑줄(미세 보더) + 호버 강조**로 표현한다. 외부 원장 이동을 알릴 때도 텍스트 우측에 과도한 화살표 컬럼이나 중복 브레드크럼을 두지 않는다.
2. **모바일 320px 가로 넘침 0px:** 긴 법령명·판례명·보험상품명 링크는 `overflow-wrap: anywhere`로 자연 줄바꿈되며, 리스트 카드의 좌측 낭비 아이콘 컬럼·우측 `→` 컬럼을 추가하지 않는다.
3. **터치 기기 hover 고착 방지:** `@media (hover: none)`에서 링크·행 배경색이 탭 후 고착되지 않도록 막는다.
4. **정보 `ⓘ`·원형 아이콘 불변:** 원장 출처 안내 `ⓘ` 버튼은 라벨 바로 우측 인라인 배치하며, 원형 아이콘은 `aspect-ratio: 1 / 1; flex-shrink: 0; border-radius: 50%`를 유지한다.
5. **랜딩 맥락 보존:** 타 서비스 원장으로 이동할 때 `rel="noopener"`과 선택적 `?from=<source_service>` 파라미터를 허용하되, 캐노니컬 URL 정규화(`LetsEntity.url`)를 깨뜨리지 않는다.

---

## 5. 자가 재귀적 갭 수집·분석·보강 루프 (Daily Gap Loop)

```
[1] 소비 서비스 수집/빌드 (news, music, law, culture …)
     └─ 이름 해석 실패(0건) 또는 모호 다중매칭 → /<consumer>/data/missing-queue.json 기록
          ▼ (매일 03:00 KST)
[2] 렛츠 허브 (lets/data-ledger.yml 확장)
     └─ 전 서비스 missing-queue.json 수집·중복 병합·빈도 정렬
     └─ 소유자별 큐 발행: lets/data/gap-queue/by-owner/<owner>.json
          ▼ (매일 04:00 KST)
[3] 소유 서비스 일일 보강 (people, law, insu … 각 gap-fill-daily.yml)
     └─ 상위 N건(예: 50~200건)을 공식 원천(위키데이터·국회·법제처·금감원·DART)에서 수집·검증
     └─ 원장 추가 + ledger/index.json & name-shards 재생성 (성공·보류 사유 기록)
          ▼ (매일 05:30 KST)
[4] 소비 서비스 재해석 & 품질 지표 공개
     └─ 갱신된 정적 샤드로 기존 평문을 링크로 자동 승격
     └─ lets/data/data_ledger/latest.json 및 monitor.html에 일일 지표 갱신
```

### 5.1 표준 갭 레코드 스키마 (`data/missing-queue.json`)
```json
{
  "schema": "lets.missing_queue.v1",
  "service": "music",
  "updated_at": "2026-12-31T02:30:00+09:00",
  "items": [
    {
      "id": "21fe4f4f7392",
      "name": "홍난파",
      "entity_kind": "person",
      "owner": "people",
      "source_service": "music",
      "context_url": "https://pyw31337.github.io/music/player.html?id=bongseonhwa",
      "context_snippet": "작곡: 홍난파 / 작사: 김형준",
      "count": 14,
      "status": "open",
      "reason": "not_found",
      "first_seen": "2026-12-30",
      "last_seen": "2026-12-31",
      "ext": {}
    }
  ]
}
```

#### 5.1.1 갭 레코드 확장 규격 (`lets.missing_queue.v1`, 하위 호환)

스키마 이름은 `lets.missing_queue.v1`을 유지한다. 새로 발행하는 모든 항목은 다음 규칙을 따른다.

| 필드 | 규칙 |
|---|---|
| `id` | UTF-8 문자열 `service\|kind\|normalized name`의 SHA-1 소문자 16진수 앞 **12자리**. `service`는 참조를 기록한 소비 서비스(`source_service`), `kind`는 `entity_kind`와 같다. 이름 정규화는 **NFKC → 소문자 → 앞뒤 공백 제거 → 연속 공백을 한 칸으로 정리**하며, `metro_station`은 추가로 끝의 `역`을 제거한다. 3.1.1절의 정확 일치 우선 규칙을 적용한다. 생성기는 기본 정규화만 적용한 지하철역 이름으로 ID를 발행해도 되며, 허브가 원장에 따라 표준 ID로 맞춘다. |
| `status` | `open`(수집 대기), `resolved`(연결 해결), `ambiguous`(동명이인 등으로 후보 판단 필요), `rejected`(수집 대상이 아님) 중 하나. 초기값은 `open`. |
| `reason` | `not_found`(원장에 없음), `ambiguous`(같은 이름의 후보가 여러 개), `stale`(기존 참조 ID와 다른 ID를 가진 동일 정규화 이름의 대상이 정확히 1개), `invalid`(유효하지 않은 참조) 중 하나. |
| `candidates` | `status` 또는 `reason`이 `ambiguous`이면 **필수 배열**. 각 후보는 `id`(필수), `name`·`description`(선택)을 가진 객체를 권장한다. 첫 후보로 자동 연결하지 않는다. |
| `ext` | 서비스별 추가 정보를 담는 객체. 정의되지 않은 추가 필드는 모두 이 객체 안에만 기록한다. |

허용되는 항목 최상위 필드는 기존 필수 필드 `name`, `entity_kind`, `owner`, `source_service`, `context_url`, `count`, `first_seen`, `last_seen`, 기존 선택 필드 `context_snippet`, `raw_id`, 그리고 위 확장 필드 `id`, `status`, `reason`, `candidates`, `ext`뿐이다. 이전에 선택 필드로 정의했던 `candidates_count` 등 그 밖의 값은 `ext`로 옮긴다.

모호한 항목 예시:
```json
{
  "id": "07d144b8b75d",
  "name": "김철수",
  "entity_kind": "person",
  "owner": "people",
  "source_service": "news",
  "context_url": "https://pyw31337.github.io/news/",
  "count": 2,
  "status": "ambiguous",
  "reason": "ambiguous",
  "candidates": [
    {
      "id": "wd-Q111",
      "name": "김철수",
      "description": "정치인"
    },
    {
      "id": "wd-Q222",
      "name": "김철수",
      "description": "작곡가"
    }
  ],
  "first_seen": "2026-12-31",
  "last_seen": "2026-12-31",
  "ext": {}
}
```

**기존 큐와의 하위 호환:** 렛츠 허브의 `scripts/gap_queue.py`는 새 규격을 따르지 않는 기존 항목을 만나도 작업을 실패시키지 않는다. GitHub Actions 경고(`::warning::`)를 남기고 다음처럼 보정하며, 서비스별 부적합 항목 수와 위반 유형을 `lets/data/gap-queue/summary.json`의 `validation` 및 `sources.<service>.validation`에 기록한다.

- 기존 최상위 `queue` 배열과 항목의 `query`, `kind` 별칭도 계속 읽는다.
- `id`가 없거나 계산값과 다르면 표준 `id`를 계산한다. 기존 잘못된 `id`는 `ext.legacy_id`에 보존한다.
- 사유가 없거나 허용값이 아니면 `not_found`(상태가 `ambiguous`이면 `ambiguous`)로 보정한다. 예: 기존 `owner_shard_unavailable` → `not_found`. 원래 사유는 `ext.cause`에 보존한다.
- 상태가 없거나 허용값이 아니면 사유가 `ambiguous`일 때 `ambiguous`, 그 외에는 `open`으로 보정한다.
- 모호한 항목에 `candidates` 배열이 없으면 경고 후 빈 배열을 넣는다.
- 정의되지 않은 추가 필드는 `ext`로 옮긴다. 이름이 겹치면 `_legacy` 접미사를 붙여 두 값을 모두 보존한다.
- 이름이나 소유 서비스를 알 수 없는 항목만 집계에서 제외하고 `skipped`에 집계한다.
- `resolved`와 `rejected` 항목은 소유 서비스의 미해결 `items`와 미해결 지표에서 제외하고, 소유자별 파일의 `closed_items`에 보존한다.
- 소비 서비스는 해결된 항목을 자기 `missing-queue.json`의 `items`에 `status: resolved`로 남긴다. `reason`은 원래 사유를 유지하고, 연결 대상 ID는 `ext.target_id`, 해결 시각은 `ext.resolved_at`(ISO 8601, KST)에 기록한다. 해결 후 30일이 지난 항목은 생성기가 지워도 된다.
- 소비 서비스 빌드는 소유 원장이나 redirects를 읽지 못해도 배포를 멈추지 않는다. 마지막으로 성공한 연결 결과를 그대로 유지하고, 큐 재분류를 건너뛰며 경고만 남긴다.
- 이때 상태는 각 파일(index, bridge, missing-queue)의 `ext.<owner>_sync`(예: `ext.people_sync`)에 `{status: ok|preserved, checked_at, last_successful_at, warnings:[{code, message}]}` 형식으로 남긴다. 경고 코드는 `owner_ledger_or_redirects_unavailable`, `owner_name_shards_unavailable`, `owner_redirects_invalid`를 쓴다. Actions 로그에도 `::warning::`을 남긴다. 장애 중에는 resolved 정리를 미룬다.
- 허브가 여러 서비스의 같은 참조를 병합한 `lets/data/gap-queue/by-owner/<owner>.json`은 기존 병합 필드(`source_services`, `context_urls`)를 유지한다. 병합 항목의 대표 `id`는 출처 서비스 이름순으로 첫 번째 원본 항목의 `id`이며, 각 원본 항목의 `id`·상태·사유·추가 정보는 `ext.source_items`에 남는다. 후보는 중복 없이 합친다.
- GitHub Pages에 큐 파일이 없으면(404) 해당 공개 저장소 `main` 브랜치의 `data/missing-queue.json`을 읽는다. 둘 다 없으면 기존처럼 0건으로 처리한다.

#### 5.1.2 기존 참조의 변경 판정과 서비스별 발행

소비 서비스가 기존에 참조하던 대상 ID는 큐 항목의 `id`(큐 항목 자체의 식별자)와 구분해 `raw_id`에 기록한다. `lets/scripts/gap_queue.py`는 열린 항목에 `raw_id`가 있으면 소유 서비스의 `ledger/index.json`에 적힌 정적 이름 샤드에서 같은 정규화 이름을 찾는다. 같은 대상이 여러 별칭으로 중복 기록되어도 대상 ID 기준으로 한 번만 센다.

- 같은 이름의 대상이 **정확히 1개**이고 그 ID가 `raw_id`와 다르면 `reason: stale`, `status: open`으로 분류한다. 해당 대상은 `candidates`에, 대상 ID는 `ext.target_id`에 기록한다.
- 같은 이름의 대상이 **2개 이상**이면 `reason: ambiguous`, `status: ambiguous`로 분류하고 모든 대상을 `candidates` 배열에 기록한다. 자동으로 하나를 선택하지 않는다.
- 같은 이름의 대상이 **정확히 1개**이고 `raw_id`가 없지만 생년·직업 등 동일인 근거가 없거나 서로 맞지 않으면 자동 연결하지 않는다. `reason: ambiguous`, `status: ambiguous`로 분류하고 그 대상을 `candidates`에, 원인은 `ext.cause`(예: `no_evidence`, `occupation_mismatch`, `birth_year_mismatch`, `name_match_unverified`)에 기록한다.
- 대상의 ID가 `raw_id`와 같으면 기존 참조가 유지된 것이다. 같은 이름의 대상을 성공적으로 조회했으나 찾지 못했는데 기존 사유가 `stale`이면 `not_found`로 바꾼다.
- 소유 원장이나 샤드를 읽을 수 없으면 기존 분류를 유지한다. `resolved`, `rejected` 항목과 `invalid` 항목은 재분류하지 않는다.
- 재분류는 허브의 소유자별 집계 결과에만 적용한다. `summary.json`의 `reference_checks`에 판정 건수를 기록하고, `validation`은 각 서비스가 발행한 원본 항목의 규격 준수 여부를 집계한다.

각 서비스의 큐 생성기는 표준 필드와 초기 `status: open`을 직접 발행한다. `owner_shard_unavailable`처럼 표준 사유 목록에 없는 원인은 `reason: not_found`로 발행하고 구체적인 원인을 `ext.cause`에 기록한다.

### 5.2 일일 품질 지표 (자가 향상 측정)
`lets/data/data_ledger/latest.json`에 엣지별 4개 핵심 지표를 매일 누적 기록한다:
- **`link_coverage_pct`**: 전체 추출 엔티티 대비 캐노니컬 상세 링크 성공률 (%)
- **`unresolved_count`**: 현재 미해결(0건) + 모호(다중) 큐 잔여 건수
- **`gap_resolved_7d`**: 최근 7일간 소유 서비스가 공식 원천에서 새로 보강해 링크로 승격된 건수
- **`freshness_hours`**: 소유 원장 `ledger/index.json`의 최종 갱신 경과 시간(시간)

---

## 6. 우선순위 연계 엣지 & 단계별 롤아웃

### 우선순위 엣지
- **P0 (사용자 핵심 요청 4대 엣지):**
  1. `news` → `law` (`statute`, `precedent`, `bill`): 사건 기사에서 관련 법령·판례·의안 심층 탐색
  2. `news` → `people` (`person`, `org`): 인물·기업·기관 값 클릭 시 렛츠피플 연결 (PR #219 + `org` 샤드 완성)
  3. `music` → `people` (`person`): 작사가·작곡가를 렛츠피플 인물 원장으로 연결
  4. `law` → `insu` (`insu_product`, `insu_insurer`, `insu_scene`): 보험약관·분쟁 판례에서 렛츠인슈로 연결
- **P1 (고부가 즉시 효과 엣지):** `insu` → `law` (73건 역방향), `insu` → `asset`/`people` (보험사 공시·임원), `art` → `people` (작가 QID 양방향), `culture` → `people`/`art`/`music`/`metro` (출연진 372·전시 7·클래식 66·역 1,367건 화면 직결), `camp` → `cctv` (5km 내 6,983건 화면 직결)
- **P2~P3 (생활·소비·허브 마감):** `calendar` → `culture`/`camp`, `limery` → 전 원장 정적 소비, `meat` ↔ `cart`, `hair` → `metro`

### 롤아웃 순서 (Wave 0 → Wave 3)
- **Wave 0 (`lets`):** `entity_registry.json` v2 동기화, `lets-entity.js` 멀티 샤드 해석 지원, `gap-queue` 허브 집계기 및 `monitor.html` 품질 대시보드 추가
- **Wave 1 (`people`, `law`, `insu`, `news`, `music`):** P0 4대 엣지 양방향 인덱스·링크·일일 갭 보강 루프 가동
- **Wave 2 (`art`, `culture`, `camp`, `cctv`, `metro`, `asset`, `calendar`):** 실측 매칭 화면 직결 + 정적 인덱스 표준화
- **Wave 3 (`cart`, `meat`, `hair`, `limery`, `pick`, `all`):** 소비·라이프스타일·가족 OS 연계 및 중복 수집 파이프라인 정리
