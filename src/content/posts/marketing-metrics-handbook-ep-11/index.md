---
title: "트래킹과 데이터 수집 - 마케팅 지표 핸드북 ep.11"
description: "UTM, 이벤트 트래킹, 픽셀, 서버사이드 트래킹처럼 모든 측정의 밑바닥에 있는 12개 단어를 다룹니다."
summary: "지금까지의 모든 지표가 정확하기 위해서는 데이터가 정확하게 수집되어야 합니다. UTM 파라미터로 채널을 구분하고, 이벤트로 사용자 행동을 잡고, 픽셀과 태그로 외부 매체와 연결하고, 서버사이드 트래킹으로 정확도를 끌어올리는 흐름과 3자 쿠키 제한, 동의 모드까지 측정 인프라의 어휘 12개를 다룹니다."
date: 2026-05-19
thumbnail: ./cover.svg
tags: [series, develop, design, frontend, marketing, metrics, tracking, analytics, utm, pixel]
draft: false
---

![](./cover.svg)

지표가 틀리는 가장 흔한 이유는 *계산 실수가 아니라 측정 실수*다.

이벤트가 안 잡혔거나, 두 번 잡혔거나, 다른 채널로 어트리뷰션되었거나, 쿠키 차단으로 사라졌거나. 데이터의 *밑바닥 인프라*가 모든 지표의 정확도를 결정한다. 마케팅이 아니라 *데이터 엔지니어링과 프론트엔드*의 영역이지만, PM·디자이너도 이 어휘를 알아야 회의에서 진단이 가능하다.

---

## 이번 편에서 다룰 것

![핸드북 시리즈 전체 구조를 보여주는 단계 지도. 위쪽에는 다섯 단계 퍼널이 세로로 쌓여 있다: ep.01–02 획득, ep.03–04 활성화, ep.05–07 유지, ep.08 수익, ep.09 추천. 그 아래 '측정 인프라 · MEASUREMENT LAYER'라는 띠가 있고 세 항목이 들어 있다: ep.10 실험(A/B · p-value · MDE), ep.11 트래킹(UTM · Event · Pixel · CAPI), ep.12 어트리뷰션(Last-touch · Data-driven · GA4 · Amplitude). 이번 편인 ep.11 트래킹 항목이 강조 표시되어 있다. 하단 설명은 측정 인프라가 다섯 단계 전체에서 작동한다고 적혀 있다.](./mmh-11-01-stage-map.svg)

12개 용어를 다룹니다. 캠페인 파라미터(UTM), 이벤트 측정(Event Tracking, Pageview, Custom Event, User Property), 외부 트래킹 도구(Cookie, Pixel/Tag, Server-side Tracking), 동의와 식별(Consent Mode, Identity Resolution), 데이터의 출처(First-party Data, Third-party Data)로 나뉩니다.

이번 편은 *프론트엔드 개발자*의 편에 가깝습니다. 그러나 *어트리뷰션이 왜 깨졌는지* 진단하려면 모두 알아야 합니다.

---

## UTM · UTM Parameter · 캠페인 파라미터 {#utm}

**① 정의**

URL에 붙는 *추적용 쿼리 파라미터*. 트래픽이 *어디서 왔는지*를 표기.

```
https://centi.app/landing?utm_source=facebook&utm_medium=cpc&utm_campaign=spring-2026&utm_content=video-a&utm_term=가계부
```

파라미터는 다섯 가지입니다.

- **utm_source**: 매체 (facebook, google, naver)
- **utm_medium**: 유형 (cpc, email, social)
- **utm_campaign**: 캠페인명 (spring-2026)
- **utm_content**: 크리에이티브 (video-a)
- **utm_term**: 키워드 (검색 광고용)

**② 맥락**

- **회의에서**: *"네이버 광고 UTM이 utm_medium=cpa로 잘못 박혀서 cpc 그룹에 안 잡혔어요. 보고서 다시 돌립니다."* 라는 말처럼 사소한 오타가 전체 보고를 깨뜨립니다.
- **UI 위치**: GA4 *Traffic Acquisition*, Amplitude *Acquisition* 보고서에서 봅니다.

**③ 액션**

- **개발**: UTM 파라미터를 *모든 광고 링크에 자동 부여*하는 도구(*UTM Builder*)를 사용합니다. 매체마다 다른 매크로(macro) 표기로 *광고 ID, 캠페인 ID를 자동 치환*하는데, Meta는 `{{ad.id}}`, Google은 ValueTrack의 `{creative}`(광고 ID)·`{campaignid}`처럼 표기합니다(각 매체 공식 문서 기준).
- **디자인**: 광고 디자인과 UTM은 *함께 운영*합니다. 디자인을 바꾸면 utm_content도 갱신합니다.
- **기획**: UTM 명명 규칙을 *팀 단위로 통일*합니다. 자유 입력을 허용하면 *Facebook, facebook, FB*가 동시에 등장하는 혼돈이 생깁니다.

**④ 사례**

- **센티**: UTM 규약은 `utm_source = facebook | google | naver | kakao`, `utm_medium = cpc | display | social | email | push`, `utm_campaign = {month}-{theme}-{audience}`입니다. 명명 규칙 문서가 마케팅 팀의 핵심 자산입니다.

**⑤ 비고**

- **흔한 함정**: UTM은 대소문자를 구분해 `Facebook`과 `facebook`이 다른 채널로 잡힙니다. 항상 소문자로 통일합니다.
- **함께 보기**: [Event Tracking](#event-tracking), [First-touch](/marketing-metrics-handbook-ep-12/#first-touch)

---

## Event Tracking · 이벤트 트래킹 {#event-tracking}

**① 정의**

사용자의 *행동을 측정 가능한 단위로 기록* 하는 시스템. 각 행동이 하나의 *이벤트(event)*.

```
이벤트 = 이벤트 이름 + 발생 시각 + 사용자 ID + 추가 속성

예: { event: "sign_up_completed", time: "2026-05-14 14:32:18", 
      user_id: "u_4a3b", properties: { method: "kakao", channel: "facebook" } }
```

**② 맥락**

- **회의에서**: *"sign_up_completed 이벤트가 D-7부터 안 잡혀요. SDK 업데이트 영향 의심."* 처럼, 정확도 진단은 이벤트가 잡히는지 확인하는 데서 출발합니다.
- **UI 위치**: Amplitude, Mixpanel, GA4의 *Events* 보고서에서 봅니다.

**③ 액션**

- **개발**: 이벤트 정의서(*event taxonomy*)가 모든 측정의 기반입니다. *이벤트 이름, 발화 시점, 속성 스키마*를 문서화하고, 바꿀 때는 *버전 관리*를 합니다.
- **기획**: *너무 많은 이벤트*도 *너무 적은 이벤트*도 문제입니다. 적정 이벤트 수는 제품 복잡도에 따라 다릅니다. Amplitude는 기능이 좁은 앱이면 20개 안팎, 기능이 많은 제품이면 200개까지도 적정할 수 있다고 안내합니다.

**④ 사례**

- **센티 이벤트 분류**:
  - *Acquisition*: page_view, ad_click, deep_link_opened
  - *Onboarding*: sign_up_started, sign_up_completed, account_linked, first_categorization
  - *Engagement*: app_opened, dashboard_viewed, alert_received
  - *Monetization*: paywall_viewed, subscription_started, subscription_cancelled
  - *Referral*: invite_sent, invite_accepted, referral_bonus_received

**⑤ 비고**

- **함께 보기**: [Custom Event](#custom-event), [Pageview](#pageview)

---

![트래킹 인프라의 두 가지 경로를 비교하는 흐름도. 제목은 '두 가지 트래킹 경로'이며 같은 사용자 행동이 두 갈래 길로 흐른다. 위쪽 경로 ① 클라이언트 사이드: 픽셀·태그(추정 정확도 70\~80%)는 '브라우저·앱(사용자 디바이스)' 노드에서 점선 화살표 두 개가 갈라져 나간다: 하나는 '픽셀 신호, 차단 영향 큼'으로 '광고 매체(Meta·Google·Kakao)'에, 다른 하나는 'SDK 신호(GA4·Amplitude)'로 '분석 도구(GA4·Amplitude)'에 도달한다. 점선 구분선 아래 경로 ② 서버사이드: Conversion API(추정 정확도 90%+)는 '브라우저·앱'에서 실선 화살표 '이벤트'로 '자사 서버(centi-api)'에 보내고, 자사 서버는 'CAPI 해시 식별자 + 이벤트'로 '광고 매체'에, 또 아래로 '데이터 웨어하우스(BigQuery·Snowflake)'를 거쳐 '분석·BI(Amplitude·자체 BI)'로 흐른다. 하단 결론은 추정으로 광고 월비 1억 이상이면 서버사이드 도입 비용을 빨리 회수하고, Meta·Google 모두 두 경로 병행을 권한다고 적혀 있다.](./mmh-11-02-tracking-infra.svg)

---

## Pageview · 페이지뷰 {#pageview}

**① 정의**

가장 기본적인 이벤트. *사용자가 페이지(또는 화면)에 도착한 사건*.

```
Pageview = { url, title, referrer, time, user_id }
```

웹은 페이지 URL, 모바일 앱은 화면 이름을 사용합니다.

**② 맥락**

- **회의에서**: *"DAU는 그대로인데 pageview가 30% 늘었어요. 사용자당 둘러본 페이지가 늘었다는 신호."* 처럼, pageview는 가장 기본 지표입니다.

**③ 액션**

- **개발**: SPA(Single Page Application)에서는 *라우터 이벤트*에 수동으로 pageview를 발화해야 합니다. 자동 측정이 누락되기 쉽습니다.
- **기획**: 모바일 앱은 *Screen View* 라고도 부릅니다. 같은 개념입니다.

**⑤ 비고**

- **함께 보기**: [Event Tracking](#event-tracking), [Custom Event](#custom-event)

---

## Custom Event · 커스텀 이벤트 {#custom-event}

**① 정의**

제품 *특수 상황*을 측정하기 위해 직접 정의한 이벤트. 표준 이벤트(pageview, click) 외 모든 의도된 행동.

```
예: card_categorized, family_invited, budget_alert_set, csv_exported
```

**② 맥락**

- **회의에서**: *"새 기능 출시했는데 이벤트 정의를 안 했어요. 다음 주부터 측정해야 합니다."* 처럼, 이벤트 정의를 빠뜨리는 것이 가장 흔한 실수입니다.

**③ 액션**

- **개발**: 기능 *출시 전*에 이벤트를 정의하고 발화 코드를 추가하는 것이 표준입니다. 출시 후에 추가하면 *과거 데이터 없음* 상태에서 시작합니다.
- **기획**: PRD(Product Requirements Document)에 *측정 이벤트* 섹션이 꼭 있어야 합니다. *어떤 행동을 측정할지*가 기능 정의의 일부입니다.

**⑤ 비고**

- **함께 보기**: [Event Tracking](#event-tracking)

---

## User Property · 사용자 속성 {#user-property}

**① 정의**

사용자에 *영구적으로 붙는 속성*. 이벤트마다 새로 보내지 않고 한 번 설정.

```
사용자 속성 예시:
- 가입일, 가입 채널, 첫 결제일
- 가입 시 연령대, 지역
- 현재 플랜, 가족 인원 수
- 마지막 활성 채널, 기기 종류
```

**② 맥락**

- **회의에서**: *"코호트 분석할 때 사용자 속성에 sign_up_channel이 있어야 채널별 잔존이 나옵니다."* 처럼, 사용자 속성이 분석 단위를 결정합니다.

**③ 액션**

- **개발**: 사용자 속성은 *처음 설정 시점*과 *업데이트 시점*의 정의가 중요합니다. 가입 채널은 *처음 1회만*, 현재 플랜은 *변경 시마다 업데이트*합니다.
- **기획**: 분석에 자주 사용하는 *세그먼테이션 축*을 사용자 속성으로 미리 설계합니다.

**⑤ 비고**

- **함께 보기**: [Event Tracking](#event-tracking), [Identity Resolution](#identity-resolution)

---

## Cookie · 쿠키 {#cookie}

**① 정의**

브라우저에 저장되는 *작은 텍스트 데이터*. 사용자 식별, 세션 유지, 광고 추적의 표준 도구였습니다.

```
First-party Cookie: 우리 도메인이 직접 발급
Third-party Cookie: 다른 도메인(광고 매체)이 발급
```

Safari·Firefox는 3자 쿠키를 기본으로 막고 있고, Chrome은 2025년 4월 3자 쿠키 폐지 계획을 거두고 사용자 선택에 맡겼습니다. 그래도 차단 비율이 높아 3자 쿠키 의존 측정은 부정확해졌습니다.

**② 맥락**

- **회의에서**: *"iOS Safari 사용자는 third-party cookie가 0이라 페이스북 어트리뷰션이 깨져요. 서버사이드로 옮겨야 합니다."* 처럼, 3자 쿠키 차단은 어트리뷰션 정확도 하락의 주 원인입니다.

**③ 액션**

- **개발**: First-party 쿠키 위주 측정으로 전환합니다. *자사 도메인 안의 식별자*와 *서버사이드 트래킹*을 결합합니다.
- **기획**: Cookie 의존도가 높았던 어트리뷰션 모델(View-through, 광고 매체별 CVR)이 *2025년 이후 부정확해진* 환경 변화를 이해해야 합니다.

**⑤ 비고**

- **함께 보기**: [Pixel](#pixel-tag), [Server-side Tracking](#server-side-tracking), [Identity Resolution](#identity-resolution)

---

## Pixel · Tag · 픽셀·태그 {#pixel-tag}

**① 정의**

외부 광고 매체가 *자사 페이지에 심는 작은 스크립트*. 광고 어트리뷰션과 리타게팅에 사용.

```
Meta Pixel, Google Tag, TikTok Pixel, Kakao Pixel, Naver Premium Log
```

페이지가 로드될 때 *해당 매체로 신호를 전송*합니다. 신호의 내용은 *"이 사용자가 우리 사이트를 봤다"* 입니다. 매체는 이걸 자기 광고 이력과 매칭합니다.

**② 맥락**

- **회의에서**: *"Meta Pixel 신호가 30% 누락. iOS ATT(App Tracking Transparency) 영향."* 처럼, ATT는 측정 누락의 일반 원인입니다.

**③ 액션**

- **개발**: Pixel은 *클라이언트 사이드*에서 동작해 *광고 차단기·쿠키 차단·ATT*의 영향을 받습니다. 또한 Pixel 스크립트는 *페이지 로딩 속도*에 영향을 주고, 너무 많은 픽셀이 페이지를 무겁게 만듭니다.
- **기획**: Pixel만으로는 전환이 빠질 수 있어, Meta는 픽셀과 전환 API로 같은 이벤트를 함께 보내는 '중복 이벤트 설정'을 권하고 Google도 향상된 전환으로 태그를 보완하라고 안내합니다. 다만 전환 API 채택은 아직 모든 브랜드로 퍼지지 않았습니다.

**⑤ 비고**

- **함께 보기**: [Server-side Tracking](#server-side-tracking), [Cookie](#cookie)

---

## Server-side Tracking · 서버사이드 트래킹 {#server-side-tracking}

**① 정의**

이벤트를 *클라이언트(브라우저·앱)* 가 아니라 *자사 서버에서 광고 매체로 직접 전송*.

```
클라이언트 사이드: 사용자 브라우저 → 광고 매체 (쿠키·픽셀)
서버사이드: 사용자 브라우저 → 우리 서버 → 광고 매체 (Conversion API)
```

광고 차단기·쿠키 차단에 영향을 덜 받아 누락이 줄어듭니다. Meta는 iOS 웹 전환의 과소 집계가 약 15%에서 약 8%로 줄었다고 밝히며 Conversions API 채택을 이유 중 하나로 들었습니다.

**② 맥락**

- **회의에서**: *"Meta CAPI(Conversions API) 도입했어요. 이전 픽셀 대비 신호 22% 회복."* 처럼, CAPI는 정확도 복원의 표준 방법입니다.

**③ 액션**

- **개발**: 광고 매체마다 *Conversion API*나 *Enhanced Match*를 도입합니다. Meta CAPI, Google Enhanced Conversions, TikTok Events API, 네이버 NMP 등이 있고, 사용자 식별자(이메일, 전화번호)는 *해시*해서 전송합니다.
- **기획**: 서버사이드 도입은 *개발 리소스*와 *마케팅 효율*의 트레이드오프입니다. 추정으로는 *광고비가 월 1억 이상*이면 도입 비용을 빨리 회수합니다.

**④ 사례**

- **센티**: Meta CAPI를 도입한 뒤 *Meta 어트리뷰션 매출*이 15% 늘었습니다(실제 매출 변화가 아니라 측정 정확도 회복). ROAS 보고서의 신뢰도도 회복됐습니다.

**⑤ 비고**

- **함께 보기**: [Pixel](#pixel-tag), [Cookie](#cookie)

---

## Consent Mode · 동의 모드 {#consent-mode}

**① 정의**

사용자가 *쿠키·트래킹에 동의했는지*에 따라 데이터 수집을 *조건부로 제한* 하는 시스템.

```
사용자 동의 여부:
- Granted: 모든 트래킹 활성
- Denied: 식별 가능 데이터 차단, 익명 집계만
```

GDPR(유럽), CCPA(캘리포니아), 한국 개인정보보호법 등 *법적 요구*가 있습니다.

**② 맥락**

- **회의에서**: *"유럽 사용자 30%가 트래킹 거부. 그쪽 어트리뷰션은 추정 모델."* 처럼, 지역별로 데이터 정확도가 다릅니다.

**③ 액션**

- **개발**: Cookie Banner와 Consent Management Platform(*CMP*), GA4 *Consent Mode v2*, Google Tag *consent default*를 설정합니다. 사용자 동의 상태를 매 이벤트에 함께 전송합니다.
- **기획**: 트래킹을 거부한 사용자는 *추정 보정* 모델로 메웁니다. 일부 광고 매체는 *모델 기반 보정*을 자동으로 제공합니다.

**⑤ 비고**

- **함께 보기**: [Cookie](#cookie), [Pixel](#pixel-tag)

---

## Identity Resolution · 신원 식별 {#identity-resolution}

**① 정의**

*같은 사용자의 여러 식별자를 하나로 묶는 과정*. 디바이스 ID, 쿠키 ID, 사용자 ID(로그인 후), 이메일, 전화번호 등.

```
같은 사용자 = 익명 디바이스 A → (로그인) → user_id u_4a3b
                 ↓
             다른 디바이스 B → (로그인) → 같은 user_id u_4a3b
```

**② 맥락**

- **회의에서**: *"광고는 디바이스로 어트리뷰션, 결제는 user_id로 추적. 두 단위 매칭이 30% 누락."* 이라는 말은 가장 흔한 데이터 결손을 가리킵니다.

**③ 액션**

- **개발**: *Identity Stitching*은 가입·로그인 시점에 익명 디바이스 ID를 user_id에 연결하는 작업입니다. 모든 이벤트에 *두 ID를 동시에 저장*합니다.
- **기획**: Identity Resolution이 정확하면 *Cross-device LTV* 같은 분석이 가능하고, 모바일에서 본 광고가 데스크톱 결제로 이어진 사례까지 추적할 수 있습니다.

**⑤ 비고**

- **함께 보기**: [User Property](#user-property), [Server-side Tracking](#server-side-tracking)

---

## First-party Data · 1자 데이터 {#first-party-data}

**① 정의**

*자사가 직접 사용자에게 받은 데이터*. 가입 시 입력 정보, 자사 서비스 사용 데이터, 자사 도메인의 쿠키 등.

```
가입 정보, 결제 기록, 우리 사이트 이벤트, 우리 도메인 쿠키
```

**② 맥락**

- **회의에서**: *"Third-party 데이터 의존도 줄이고 First-party 강화. 가입 시 더 풍부한 프로파일 수집."* 처럼, First-party 강화는 2025년 이후 마케팅 데이터 전략의 핵심 방향입니다.

**③ 액션**

- **개발**: 회원 정보, 이벤트, 거래 기록, 사용자 프로파일 같은 First-party 데이터 수집을 강화합니다.
- **기획**: First-party 데이터는 *자사만의 자산*입니다. 광고 매체와 공유하면(CAPI, Customer Match) 더 정확한 타기팅과 어트리뷰션이 가능합니다.

**⑤ 비고**

- **함께 보기**: [Third-party Data](#third-party-data)

---

## Third-party Data · 3자 데이터 {#third-party-data}

**① 정의**

*다른 사람이 수집한 데이터*를 구매·사용. 데이터 브로커가 모은 인구 통계, 관심사, 행동 패턴.

```
Acxiom, Experian 등 데이터 브로커의 제공 데이터 (오라클은 2024년 9월 광고·데이터 사업 종료)
```

3자 쿠키 제한과 함께 *영향력 감소 중*. GDPR·CCPA 이후 더 어려워진 영역입니다.

**② 맥락**

- **회의에서**: *"기존 Third-party 데이터 기반 타게팅 효율 절반으로 하락. First-party 중심으로 재편."* 이라는 말은 2025년 이후 마케팅 데이터가 바뀐 방향을 보여줍니다.

**③ 액션**

- **기획**: Third-party 데이터에서 *First-party + Second-party(파트너 공유)* 로 옮겨 가고 있습니다. 데이터 클린룸(*Data Clean Room*) 같은 새 도구도 등장했습니다.

**⑤ 비고**

- **함께 보기**: [First-party Data](#first-party-data), [Cookie](#cookie)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 비고 |
|---|---|---|
| UTM | 캠페인 추적 URL 파라미터 | 5종 필드 |
| Event Tracking | 행동 단위 측정 | event taxonomy 필요 |
| Pageview | 페이지 도착 이벤트 | 가장 기본 |
| Custom Event | 직접 정의한 이벤트 | 출시 전 정의 필수 |
| User Property | 사용자 영구 속성 | 세그먼테이션 축 |
| Cookie | 브라우저 텍스트 저장 | Third-party는 브라우저별로 제한 |
| Pixel · Tag | 매체가 자사 페이지에 심는 스크립트 | 추정: 정확도 70\~80% |
| Server-side Tracking | 서버에서 매체로 직접 전송 | CAPI, Enhanced Match |
| Consent Mode | 동의 기반 조건부 수집 | GDPR·CCPA 대응 |
| Identity Resolution | 여러 식별자 하나로 묶기 | Cross-device 분석의 기초 |
| First-party Data | 자사가 직접 받은 데이터 | 자산 |
| Third-party Data | 데이터 브로커 데이터 | 영향력 감소 중 |

---

## 자주 헷갈리는 쌍

### Client-side vs Server-side Tracking

| | Client-side (Pixel) | Server-side (CAPI) |
|---|---|---|
| **어디서** | 사용자 브라우저·앱 | 자사 서버 |
| **차단 영향** | 큼 (광고 차단기·쿠키 차단·ATT) | 작음 |
| **정확도** | 70\~80%(추정) | 90%+(추정) |
| **구현 난도** | 쉬움 | 어려움 |

### First-party vs Third-party Cookie

| | First-party | Third-party |
|---|---|---|
| **발급자** | 자사 도메인 | 다른 도메인 (광고 매체) |
| **차단 상태** | 거의 살아있음 | Safari·Firefox 차단, Chrome 허용(2026) |
| **용도** | 자사 사이트 식별 | 매체 간 어트리뷰션 |

### Event vs User Property

| | Event | User Property |
|---|---|---|
| **단위** | 한 번의 행동 | 사용자의 상태 |
| **저장** | 시간 시퀀스 | 현재 값 또는 첫 설정 값 |
| **예시** | sign_up_completed | sign_up_channel |

---

## 참고 자료

- Twilio Segment. *Analytics.js Source*. https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
- Google. *GA4 Event Reference*. https://support.google.com/analytics
- Amplitude. *Taxonomy Best Practices*. https://amplitude.com
- Meta. *Conversions API Documentation*. https://developers.facebook.com
- IAB. *Consent Management Platform List*. https://iabeurope.eu
- Apple. *App Tracking Transparency Guide*. https://developer.apple.com
- Meta. *Use URL Tags for Tracking*. Meta for Developers. https://developers.facebook.com/documentation/ads-commerce/instagram/ads-api/guides/url-tags-for-tracking.md
- Google. *Set up tracking with ValueTrack parameters*. Google Ads Help. https://support.google.com/google-ads/answer/6305348?hl=en

---

## 다음 편 예고

> [ep.12 - 어트리뷰션과 도구 지도](/marketing-metrics-handbook-ep-12/)

마지막 편입니다. 한 가입자가 *어느 광고 덕분에 들어왔는지* 결정하는 모델들과, 모든 측정을 실제로 돌리는 도구들의 비교까지 다룹니다. First-touch, Last-touch, Multi-touch, Data-driven 어트리뷰션, GA4·Amplitude·Mixpanel 등 13개 용어입니다.
