---
title: "유입과 클릭 - 마케팅 지표 핸드북 ep.03"
description: "CTR, CVR, Bounce, Scroll Depth처럼 광고를 본 사람이 서비스 화면에 도착해 보내는 첫 1분의 지표 12개를 다룹니다."
summary: "광고 클릭 직후부터 가입·구매 전까지의 짧은 구간에서 일어나는 일을 측정하는 지표들입니다. 클릭률과 전환율의 관계, 이탈률과 나가기 비율의 차이, 첫 화면(Above-the-fold)이 모든 것을 결정하는 이유, 그리고 히트맵과 클릭맵이 무엇을 보여주고 무엇을 가리는지까지 다룹니다. 시리즈 중 디자이너에게 가장 직접적인 편입니다."
date: 2026-05-16
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, ctr, cvr, ux, landing-page]
draft: false
---

![](./cover.svg)

광고를 본 사람이 서비스 화면으로 넘어왔다. 가장 위험한 구간이 시작된다.

설명을 위해 *광고를 본 100명 중 1명이 클릭하고, 클릭한 100명 중 3명이 가입한다*고 해 보자. 광고에서 가입까지 100명 × 100명 = 1만 명에서 출발해야 가입자 3명이 나온다는 뜻이다. 이 1만 명 중 9,997명이 어디서 어떻게 사라지는지, 그걸 측정하는 단어들이 이번 편의 주제다.

---

## 이번 편에서 다룰 것

![시리즈 전체 5단계 퍼널 중 ep.03의 위치를 표시한 세로 스택 지도. 맨 위에 \"FOCUS - 활성화 · 유입과 클릭\"이라는 강조 태그가 있고, 5개 단계 카드가 위에서 아래로 화살표로 이어진다. 두 번째 활성화(ep.03\~04) 카드만 주황색으로 강조되어 CTR·CVR·Bounce·ATF 지표를 담고, 나머지 획득(ep.01\~02), 유지(ep.05\~07), 수익(ep.08), 추천(ep.09) 카드는 회색으로 흐리게 처리되어 있다. 맨 아래에는 측정 인프라(Measurement Layer) 띠가 놓여 ep.10 실험, ep.11 트래킹, ep.12 어트리뷰션을 표시한다. ep.03이 활성화 단계의 유입과 클릭 지표를 다룬다는 점을 강조한다.](./mmh-03-01-stage-map.svg)

12개 용어를 다룹니다. 클릭과 전환의 두 축(CTR, CVR), 이탈을 측정하는 두 단어(Bounce Rate, Exit Rate), 첫 화면을 묘사하는 두 단어(Above-the-fold, Hero Section), 사용자 행동을 시각화하는 두 도구(Heatmap, Click Map), 그리고 시간과 속도(Time on Page, Page Load Speed), 랜딩 페이지 전환율(Landing Page CVR), 스크롤 깊이(Scroll Depth)입니다.

이번 편은 디자이너에게 가장 직접적입니다. *디자인 결정이 곧 숫자의 변화* 인 구간입니다.

---

## CTR · Click-Through Rate · 클릭률 {#ctr}

**① 정의**

광고나 콘텐츠가 노출되었을 때 *클릭으로 이어진 비율*.

```
CTR = 클릭 수 ÷ 노출 수 × 100 (%)
```

10,000번 보여주고 120번 클릭이면 CTR은 1.2%입니다.

**② 맥락**

- **회의에서**: *"새 크리에이티브 CTR이 2.1%인데 기존이 1.3%였어요. 교체할까요?"* 라는 말처럼 CTR은 광고 크리에이티브 평가의 첫 번째 신호입니다.
- **UI 위치**: 디스플레이 광고, 검색 광고, 이메일·푸시 알림, 앱 내 배너, 검색 결과 페이지 등이 있습니다. *클릭 가능한 모든 요소*마다 CTR을 잴 수 있습니다.
- **대시보드**: Meta·Google·네이버 광고 매니저의 첫 칸, GA4 *Search Console* 보고서, 이메일 도구(메일침프, 스티비)의 캠페인 보고서에서 봅니다.

**③ 액션**

- **개발**: 클릭 이벤트와 노출 이벤트가 같은 ID로 연결되어야 *클릭 후 행동*까지 분석할 수 있습니다. 클릭 직후 페이지 이동으로 이벤트가 누락될 수 있으니 *sendBeacon* API로 보내고, 세션 끝 전송은 *beforeunload* 대신 *visibilitychange*(hidden)에서 처리합니다.
- **디자인**: CTR을 끌어올리는 디자인 요소는 *카피의 명확함, 시각적 위계, 색상 대비, CTA 버튼의 모양과 위치, 사회적 증거(별점·후기·사용자 수)* 다섯 가지입니다. 한 요소만 바꿔 A/B 테스트하는 것이 정석입니다.
- **기획**: CTR이 낮다고 항상 나쁜 광고는 아닙니다. *타겟이 좁아서 CTR이 낮지만 CVR이 높은* 광고가 더 효율적인 경우도 흔합니다. CTR × CVR의 곱이 진짜 지표입니다.

**④ 사례**

- **센티**: 카카오 비즈보드에서 *"카드값 까먹고 산 적 있나요?"* 카피는 CTR 1.4%, *"한 달 지출 한 화면에서"* 는 CTR 0.8%였습니다. 첫 카피가 *통점(pain point)을 직접 건드린* 결과입니다. 그러나 후자가 가입 CVR이 높아서 최종 CPA는 비슷했습니다.
- **실제 사례**: 당근마켓의 틱톡 #당근이세요 캠페인은 브랜드 테이크오버 광고 CTR 5.42%로 틱톡이 제시한 벤치마크 3\~5%를 넘었습니다(TikTok for Business, 2021). 메디큐브의 미국 블랙 프라이데이 시즌 틱톡 캠페인에서는 TTCC 소재가 다른 소재보다 CTR(1.26% 대 0.77%)과 CVR(4.86% 대 4.05%)이 모두 높았습니다(TikTok for Business, 2024).
- **벤치마크**: WordStream 2025 집계(2024년 4월\~2025년 3월 캠페인)에서 Google Ads 평균 CTR은 6.66%, Facebook 트래픽 캠페인은 1.71%였습니다. Pushwoosh 집계(2024년 4분기\~2025년 2분기)에서 이커머스·리테일 앱 푸시 CTR은 Android 3.78%, iOS 3.05%였고, 스티비 2025 리포트에서 이메일 클릭률이 가장 높은 업종은 미디어(2.2%)였습니다.

**⑤ 비고**

- **흔한 함정**: 클릭 자체가 목적이 되면 *낚시성 카피*로 흘러갑니다. 이후 화면이 카피와 어긋나면 Bounce Rate가 급등합니다.
- **함께 보기**: [CPC](/marketing-metrics-handbook-ep-01/#cpc), [CVR](#cvr), [Bounce Rate](#bounce-rate)

---

## CVR · Conversion Rate · 전환율 {#cvr}

**① 정의**

화면에 들어온 사람 중 *목표 행동*을 완료한 비율. 행동의 정의는 페이지마다 다릅니다.

```
CVR = 전환 수 ÷ 진입 수 × 100 (%)
```

랜딩 페이지에 1,000명이 들어와 32명이 가입했다면 CVR은 3.2%입니다.

**② 맥락**

- **회의에서**: *"랜딩 페이지 CVR이 2.1%에서 3.4%로 올랐어요."* 처럼, CVR은 디자인 변경의 직접 결과를 보여주는 가장 강한 숫자입니다.
- **UI 위치**: 랜딩 페이지, 가입 화면, 결제 화면, 첫 사용 화면 등이 있습니다. 거의 모든 *목적 있는 화면*마다 CVR이 있습니다.

**③ 액션**

- **개발**: 전환 이벤트의 *정확한 발화 시점*이 중요합니다. "가입 완료"가 폼 제출인지, 이메일 인증인지, 첫 로그인인지 정해야 합니다. 정의서 없이는 비교 자체가 불가능합니다.
- **디자인**: CVR은 *디자이너의 직접 책임*입니다. 카피, 위계, 폼 디자인, 신뢰 요소, 모바일 최적화가 모두 CVR에 영향을 주고, 한 요소를 바꾸어 1%p 올리면 매출이 30\~50% 늘어날 수도 있습니다.
- **기획**: *어떤 사람의 CVR을 봐야 하는가*도 중요합니다. 광고에서 온 사람의 CVR과 오가닉의 CVR은 다릅니다. 항상 *segment 단위*로 분석합니다.

**④ 사례**

- **센티**: 가입 페이지 CVR이 4.2%였는데 *"이메일만 입력" → "카카오 1탭 로그인"* 으로 바꾼 뒤 11.8%로 올랐습니다. 같은 광고비로 가입자가 2.8배가 됐고, 이 변화 하나가 분기 단위경제를 흑자로 돌렸습니다.
- **실제 사례**: eBay는 'Google로 로그인'과 One Tap을 도입한 뒤 재방문 사용자의 로그인 완료율이 데스크톱 웹에서 5%, 모바일 웹에서 12% 올랐습니다(Google for Developers 사례). 반대로 가입을 요구하면 전환이 깎일 수 있습니다. Baymard 조사에서 '그냥 둘러보기'를 뺀 장바구니 이탈 사유 가운데 18%가 '사이트가 계정을 만들라고 해서'였습니다(Baymard Institute, 2026).
- **벤치마크**: Unbounce가 2024년 4분기에 랜딩 페이지 4.1만 개를 집계한 전환율 중앙값은 6.6%입니다(2020년 집계는 3.2%).

**⑤ 비고**

- **흔한 함정**: 트래픽 질이 다르면 CVR을 비교해도 소용이 없습니다. *같은 채널·같은 캠페인 안에서* 비교해야 의미가 있습니다.
- **함께 보기**: [CTR](#ctr), [Landing Page CVR](#landing-page-cvr), [Drop-off Rate](/marketing-metrics-handbook-ep-04/#drop-off-rate)

---

## 한눈에: CTR × CVR

CTR과 CVR은 직렬로 곱해집니다.

![\"노출에서 가입까지: 직렬로 곱해지는 비율\"이라는 제목의 4단계 세로 깔때기 다이어그램. 위에서 아래로 폭이 좁아지는 막대 4개가 쌓여 있고, 단계 사이마다 전환 비율이 화살표로 표시된다. 첫 단계 노출은 100,000 impressions, CTR 1.2%(클릭률)를 거쳐 둘째 단계 클릭 1,200 clicks, 진입률 85%(로딩 성공)를 거쳐 셋째 단계 진입 1,020 page views, CVR 4.7%(전환율)를 거쳐 마지막 단계 가입 48 sign-ups에 도달한다. 아래 공식 박스에는 \"전체 효율 = CTR × 진입률 × CVR = 1.2% × 85% × 4.7% ≈ 0.048%\", \"100,000 × 0.048% = 48 가입자\", \"한 단계가 절반으로 떨어지면 최종 가입자도 절반. 어느 단계를 고치느냐가 모든 것을 바꾼다\"라고 적혀 있다.](./mmh-03-02-ctr-cvr-funnel.svg)

광고 노출 10만 → CTR 1.2% → 클릭 1,200 → CVR 4% → 가입 48. 두 단계 어디서든 절반이 빠지면 최종 가입자도 절반입니다. *낮은 CTR을 높은 CVR로 만회* 하거나 그 반대의 전략이 가능합니다.

---

## Bounce Rate · 이탈률 {#bounce-rate}

**① 정의**

페이지에 들어와 *아무 행동도 하지 않고 떠난 세션의 비율*. 

GA4 기준 정의가 바뀌었습니다. GA4는 *Engagement Rate의 반대값*으로 Bounce를 정의합니다.

```
Bounce Rate = 1 − Engagement Rate
```

여기서 Engagement Rate는 *(a) 10초 이상 머물거나 (b) 2페이지 이상 보거나 (c) 전환 이벤트가 발생한 세션의 비율*입니다. 셋 중 하나도 안 되면 Bounce입니다.

**② 맥락**

- **회의에서**: *"카카오 광고에서 온 트래픽 Bounce Rate가 78%예요. 광고 카피와 랜딩이 안 맞는 것 같습니다."* 라는 말은 클릭은 됐지만 실망했다는 신호입니다.
- **UI 위치**: GA4 *Engagement → Pages and screens*, 랜딩 페이지별 보고서에서 봅니다.

**③ 액션**

- **개발**: Engagement 이벤트가 *정상 발화*하는지 확인합니다. 페이지에 10초 넘게 머물면(기본값, 데이터 스트림 설정에서 바꿀 수 있음) Engaged로 셉니다. 스크롤이나 클릭은 키 이벤트로 지정했을 때만 기준이 됩니다. 이 로직이 깨지면 모든 페이지의 Bounce Rate가 부풀려집니다.
- **디자인**: 첫 화면(Above-the-fold)에서 *광고 카피의 약속이 즉시 확인*되어야 합니다. 카피와 시각의 일관성, 로딩 속도, 메인 메시지의 명확함을 함께 봅니다.
- **기획**: Bounce Rate가 높다고 무조건 나쁜 건 아닙니다. *답을 빨리 찾아 떠난 사람*도 Bounce에 포함됩니다. 콘텐츠 페이지(블로그)는 Bounce Rate가 높아도 정상입니다.

**④ 사례**

- **센티**: 자연 검색 Bounce는 42%, 광고 Bounce는 71%였습니다. 광고 랜딩의 *카피와 광고 카피의 단어 일치도*를 점검한 뒤 광고 Bounce가 53%까지 낮아졌습니다.
- **실제 사례**: 스타일쉐어는 상품 상세 페이지의 이탈률을 낮추려고 유입 경로를 분석해, 대부분의 방문자가 네이버 가격 비교에서 들어온다는 것을 확인했습니다. 가격에 민감한 방문자라고 보고 첫 화면에 '최대 쿠폰 적용 가격' 하나만 강조했더니 구매 완료까지 전환율이 약 20% 올랐습니다(마케팅 솔루션 그루비 칼럼, 아이보스 2020).
- **벤치마크(GA4 기준)**: 페이지 유형별 GA4 이탈률을 공개한 집계는 찾지 못했습니다. 사이트 단위로는 Shopify 이커머스 457곳의 이탈률 중앙값이 43%였고(Littledata, 2026), 업종별 중앙값은 의류·패션 리테일 45.35%, 여행 43.85%, 광고·마케팅 61.43%였습니다(AgencyAnalytics, 2025년 8월).

**⑤ 비고**

- **흔한 함정**: 기존 GA(Universal Analytics) Bounce와 GA4 Bounce는 정의가 다릅니다. 보고서를 비교할 때는 항상 출처를 확인합니다.
- **함께 보기**: [Exit Rate](#exit-rate), [Engagement Rate](/marketing-metrics-handbook-ep-05/#engagement-rate)

---

## Exit Rate · 나가기 비율 {#exit-rate}

**① 정의**

특정 페이지를 *세션의 마지막 페이지로 본 비율*. Bounce Rate와 다릅니다.

```
Exit Rate = (특정 페이지에서 세션이 끝난 수) ÷ (해당 페이지를 본 총 수)
```

- *Bounce*: 그 페이지에서 *시작해서* 떠남
- *Exit*: 어딘가에서 시작해서 그 페이지에서 *떠남*

**② 맥락**

- **회의에서**: *"결제 페이지 Exit Rate가 65%예요. 결제 단계에서 빠지는 사람이 너무 많아요."* 처럼, Exit Rate로 퍼널의 어느 단계가 출구가 되는지 진단합니다.
- **UI 위치**: GA4 *Pages and screens*, Amplitude *Pathfinder*에서 봅니다.

**③ 액션**

- **개발**: Exit는 *세션 종료*를 추적합니다. GA4는 30분 무활동으로 세션 종료를 정의하고, 모바일 앱은 백그라운드 진입과 시간 임계로 정의합니다.
- **디자인**: Exit Rate가 비정상적으로 높은 페이지는 *깔때기의 구멍*입니다. 결제 페이지의 Exit가 높으면 폼 단순화, 결제 수단 추가, 신뢰 요소 강화를 검토합니다.
- **기획**: 마지막 페이지(*"감사합니다"*)의 Exit는 100%에 가까워야 정상입니다. 중간 페이지의 Exit가 높으면 문제가 있다는 뜻입니다.

**④ 사례**

- **센티**: 계좌 연동 화면 Exit Rate가 38%였습니다. 인터뷰에서 *연동 권한 동의 텍스트*가 길어 부담된다는 의견이 나와, 동의 화면을 *왜 필요한지* 한 줄로 설명하는 버전으로 바꾼 뒤 Exit가 22%로 내려갔습니다.
- **실제 사례**: Baymard 조사에서 미국 온라인 쇼핑객의 17%가 '결제 과정이 너무 길고 복잡해서' 주문을 포기한 적이 있었고, 미국 결제 흐름은 평균 23.48개의 입력 요소를 보여 줘 Baymard가 제시한 이상치 12\~14개보다 훨씬 많았습니다(Baymard Institute, 2026). 폼 분석 도구 Zuko의 벤치마크에서는 여러 줄로 된 주소 필드가 입력 시간이 가장 긴 필드였고, 이탈률이 가장 높은 필드는 비밀번호였습니다(Zuko, 2026).

**⑤ 비고**

- **함께 보기**: [Bounce Rate](#bounce-rate), [Drop-off Rate](/marketing-metrics-handbook-ep-04/#drop-off-rate)

---

## Scroll Depth · 스크롤 깊이 {#scroll-depth}

**① 정의**

페이지의 *몇 퍼센트까지 스크롤했는가*. 25%, 50%, 75%, 100% 지점에서 이벤트가 발화하는 구조가 일반적.

```
Scroll Depth 75% 도달률 = 75% 지점 도달한 세션 ÷ 총 세션
```

**② 맥락**

- **회의에서**: *"50% 스크롤 도달률이 28%밖에 안 돼요. 중간 섹션은 거의 안 본다는 거예요."* 라는 말은 본문 중간 콘텐츠의 효율을 보여주는 신호입니다.
- **UI 위치**: GA4 *Enhanced Measurement → Scrolls*(90% 도달만 기록하고, 25·50·75%는 GTM 스크롤 깊이 트리거 등으로 따로 수집), Hotjar·Microsoft Clarity의 스크롤 히트맵에서 봅니다.

**③ 액션**

- **개발**: IntersectionObserver로 스크롤 이벤트를 측정해야 정확합니다. 단순 scrollY 측정은 모바일 관성 스크롤에서 부정확합니다.
- **디자인**: Scroll Depth는 *콘텐츠 위계의 거울*입니다. 50% 지점이 안 보인다면 그 위 콘텐츠가 약하거나 페이지가 너무 긴 것이고, CTA가 첫 화면에서 너무 강해 사용자가 일찍 결정한 것일 수도 있습니다.
- **기획**: 핵심 메시지는 항상 *50% 도달률* 안에 들어가야 합니다. 모바일 방문자가 평균적으로 스크롤한 깊이는 페이지의 45.2%였습니다(데스크톱 50.5%, Contentsquare 2026 벤치마크).

**④ 사례**

- **센티**: 랜딩 페이지 도달률은 25% 지점 75%, 50% 지점 42%, 75% 지점 24%, 100% 지점 11%입니다. 100% 도달이 너무 낮아 *마지막 후기 섹션*을 상단으로 옮긴 후 신뢰도 메시지가 일찍 노출되어 CVR이 올랐습니다.
- **실제 사례**: 마케팅 대행사 Yatter는 피트니스 고객사 페이지에서 스크롤·클릭 데이터로 방문자 대부분이 '구조화된 운동 플랜'을 고른다는 것을 확인하고, 맨 위에 있던 퍼스널 트레이닝 대신 이 플랜을 페이지 맨 위로 올렸습니다. 바꾼 뒤 전환율이 9.1%에서 14%로 올랐습니다(Hotjar by Contentsquare 고객 사례, 대행사 진술). *주요 콘텐츠는 노출이 보장되는 위치에 둬야 합니다*.

**⑤ 비고**

- **함께 보기**: [Heatmap](#heatmap), [Above-the-fold](#above-the-fold)

---

## Heatmap · 히트맵 {#heatmap}

**① 정의**

페이지의 어느 영역에 *시선 또는 마우스 움직임*이 집중되었는지 시각화한 도구. 빨간색이 뜨거운 영역, 파란색이 차가운 영역.

세 종류가 있습니다.

- **Hover Heatmap**: 마우스가 머문 시간
- **Click Heatmap**: 클릭이 일어난 좌표 (= Click Map)
- **Scroll Heatmap**: 스크롤이 도달한 깊이를 색으로

**② 맥락**

- **회의에서**: *"히트맵 보니까 CTA 버튼 바로 위 텍스트에 호버가 몰려요. 사용자가 거기서 망설인다는 신호예요."* 처럼, 히트맵은 정량 지표가 못 보여주는 *행동의 결*을 보는 도구입니다.
- **UI 위치**: Hotjar, Microsoft Clarity, Crazy Egg 같은 외부 도구에서 봅니다. 자체 구현은 드뭅니다.

**③ 액션**

- **개발**: 히트맵 도구의 스크립트를 넣을 때는 PII(개인식별정보)를 마스킹하고, 입력 필드의 텍스트가 녹화되지 않도록 설정해야 합니다. 그러지 않으면 개인정보 정책을 위반할 위험이 있습니다.
- **디자인**: 히트맵은 *가설을 확인하는 도구지 만드는 도구는 아닙니다*. 먼저 *왜 여기서 이탈할까* 가설을 세우고 히트맵으로 검증합니다.
- **기획**: 정량 지표(CVR, Bounce)와 함께 봐야 의미가 있습니다. 히트맵만 보면 사람마다 다르게 해석할 수 있습니다.

**④ 사례**

- **센티**: 가입 페이지 호버 히트맵에서 *"이용약관 동의"* 체크박스 옆에 호버가 몰렸습니다. 약관을 읽고 싶다는 신호로 보고 약관 핵심 3줄을 체크박스 옆에 보여 주자 가입 CVR이 1.8%p 올랐습니다.
- **실제 사례**: 영국 금융기관 Leeds Building Society는 히트맵의 노출 시간 지표로 상품 페이지에서 가장 많이 사용되는 영역과 불편을 주는 영역을 찾았고, 사용자가 길고 글이 빽빽한 상품 정보를 오래 붙잡고 읽는다는 것을 확인했습니다. 이 분석을 근거로 상품 페이지를 다시 짠 뒤 상품 페이지 평균 전환율이 40% 올랐습니다(Contentsquare 고객 사례).

**⑤ 비고**

- **흔한 함정**: 모바일 호버 히트맵은 정확도가 낮습니다. 모바일에서는 *탭 좌표*만 의미가 있습니다.
- **함께 보기**: [Click Map](#click-map), [Scroll Depth](#scroll-depth)

---

![\"같은 페이지, 세 가지 히트맵\"이라는 제목으로 같은 모바일 화면을 세 종류의 히트맵으로 비교한 다이어그램. 첫째 호버 히트맵(마우스가 머문 시간)은 CTA 버튼 위쪽 텍스트에 따뜻한 색 얼룩이 몰려 있어 \"호버가 CTA 위쪽 텍스트에 몰림 → 사용자가 망설인 신호\"로 해설된다. 둘째 클릭맵(탭이 발생한 좌표)은 CTA 버튼에 클릭 점이 집중되는 한편 좌측 텍스트와 Hero 이미지 같은 클릭 불가 영역에도 점이 찍혀 \"CTA 외 좌측 텍스트·이미지에도 클릭 → 클릭 가능하다고 기대한 영역\"으로 해설된다. 셋째 스크롤 히트맵(도달한 깊이)은 화면 위쪽이 따뜻하고 아래로 갈수록 차가워지며 깊이별 도달률이 25% 94%, 50% 62%, 75% 31%, 100% 14%로 표시되어 \"100% 도달 14%: 후기 섹션이 묻힘 → 핵심 메시지를 상단으로\"로 해설된다. 맨 아래 범례는 히트맵이 가설을 확인하는 도구이며 정량 지표(CVR, Bounce)와 함께 봐야 의미가 있다고 적는다.](./mmh-03-03-heatmap-clickmap.svg)

---

## Click Map · 클릭맵 {#click-map}

**① 정의**

페이지 위에서 *클릭이 발생한 정확한 좌표*를 시각화. Heatmap의 한 종류.

링크가 아닌 영역에 클릭이 많다면 *사용자가 거기 무엇인가 있다고 기대했다*는 신호입니다. 디자인 변경의 직접적인 근거가 됩니다.

**② 맥락**

- **회의에서**: *"상품 이미지 옆 빈 영역에 클릭이 몰려요. 사용자가 이미지를 확대하려고 한 것 같아요."* 라는 말은 사용자의 *기대와 디자인 간의 어긋남*을 보여주는 신호입니다.

**③ 액션**

- **개발**: Click Map은 클릭 이벤트의 *x, y 좌표*를 모두 저장하므로 데이터 양이 큽니다. 보통 외부 도구를 사용합니다.
- **디자인**: *클릭할 수 없는 영역에 클릭이 몰리는 곳*을 클릭 가능하게 만드는 것이 가장 큰 개선 포인트입니다.
- **기획**: Click Map은 *어떤 페이지부터 볼지*의 우선순위가 중요합니다. 트래픽이 많고 CVR이 낮은 페이지부터 봅니다.

**④ 사례**

- **센티**: 메인 화면 *카테고리 도넛 차트*의 빈 영역에 클릭이 몰렸습니다. 사용자가 *차트가 인터랙티브*일 것이라고 기대한 것이라, 카테고리를 누르면 상세 화면으로 이동하도록 바꿨습니다.
- **실제 사례**: Baymard의 사용성 테스트에서 투어 예약 사이트 참가자 일부는 클릭되지 않는 종합 평점을 누른 뒤 사이트가 고장 났다고 여겼습니다(Baymard Institute, 2023). Microsoft Clarity 고객 사례에서도 한 이커머스 회사가 데드 클릭과 레이지 클릭을 보고 사용자가 클릭할 수 있다고 여기지만 실제로는 반응하지 않는 요소를 찾아냈습니다(Microsoft Clarity 고객 사례).

**⑤ 비고**

- **함께 보기**: [Heatmap](#heatmap)

---

## Landing Page CVR · 랜딩 페이지 전환율 {#landing-page-cvr}

**① 정의**

광고나 검색으로 *처음 도착한 페이지*에서의 CVR. CVR의 한 종류지만 따로 봅니다.

```
Landing Page CVR = 랜딩에서 전환한 수 ÷ 랜딩 페이지 진입 수
```

**② 맥락**

- **회의에서**: *"광고는 잘 됐는데 랜딩 CVR이 1.2%밖에 안 돼요. 랜딩만 손봐도 CPA가 절반이 됩니다."* 처럼, 랜딩 CVR은 광고 효율을 개선하는 큰 레버입니다.

**③ 액션**

- **개발**: 랜딩 페이지마다 별도 URL과 이벤트로 구분합니다. *광고 캠페인별 다른 랜딩*을 운영하면 CVR 분석이 정밀해집니다.
- **디자인**: 랜딩 페이지는 *광고에서 약속한 것을 즉시 보여줘야* 합니다. 광고 카피와 랜딩 헤드라인이 단어 수준에서 일치해야 합니다.
- **기획**: *광고에서 본 사람이 무엇을 기대하는지*가 디자인의 시작점입니다. 광고 메시지와 랜딩 메시지의 매칭(message match)을 정한 다음에 디자인합니다.

**④ 사례**

- **센티**: *"카드값 자동 분류"* 광고의 랜딩 페이지를 *공통 홈*에서 *카드 분류 전용 랜딩*으로 분리하자 CVR이 2.4%에서 5.8%로 올랐습니다. 광고 비용은 그대로인데 가입자는 2.4배가 됐습니다.
- **실제 사례**: 토스는 2021년 8월 2일 발표한 '평생 무료 송금'을 그 약속 하나만 다루는 페이지(toss.im/about-free-transfer)로 따로 소개하고, 간편송금·카드·대출·보험처럼 서비스마다 별도 소개 페이지(toss.im/service/…)를 둡니다(토스 홈페이지, 2026년 11월 확인). 각 페이지가 그 서비스의 약속을 바로 보여 주는 구조입니다.

**⑤ 비고**

- **함께 보기**: [CVR](#cvr), [Above-the-fold](#above-the-fold)

---

## Above-the-fold · 첫 화면 {#above-the-fold}

**① 정의**

페이지에 들어왔을 때 *스크롤 없이 즉시 보이는 영역*. 인쇄 신문의 *접힌 위쪽(above the fold)* 에서 유래.

모바일에서 ATF 높이는 기기와 브라우저 UI 영역에 따라 다릅니다. 이 글에서는 *세로 600\~700px*로 추정하지만, 주요 기기에서 직접 확인해야 합니다.

**② 맥락**

- **회의에서**: *"ATF에 가격이 안 보여요. 광고 카피가 가격 강조였는데 첫 화면에 가격이 없으면 신뢰가 떨어집니다."* 라는 말은 첫 화면이 모든 것을 결정한다는 디자인 원칙에서 나옵니다.

**③ 액션**

- **개발**: 디바이스별 ATF 영역을 미리 측정합니다. *iPhone SE의 ATF*와 *iPhone 16 Pro Max의 ATF*가 다릅니다. CSS의 `100vh`나 `dvh`를 활용해 반응형으로 처리합니다.
- **디자인**: ATF에 들어가야 하는 요소는 *제목·서브 카피·핵심 시각·CTA·신뢰 요소(별점·사용자 수·로고)* 다섯 가지입니다. 모두 들어가게 압축합니다.
- **기획**: ATF에 너무 많이 넣으면 정보 과부하가 옵니다. *세 가지 메시지를 위계 있게* 두는 것이 일반적인 권장입니다.

**④ 사례**

- **센티**: 모바일 ATF에 *"한 달 지출 한 화면에서 / 카드 자동 분류 / 무료 시작"* 세 줄을 위계 있게 배치하고, ATF 안에 *카카오 시작* CTA까지 넣었습니다. 이 구성으로 CVR 5.8%를 기록했습니다.
- **실제 사례**: 마케팅 대행사 Yatter는 2018년 자사 사이트 히트맵에서 페이지 아래쪽에 둔 사회적 증거(social proof)까지 스크롤하는 방문자가 적다는 것을 보고, 이를 첫 화면 안으로 올렸습니다(Hotjar by Contentsquare 고객 사례).

**⑤ 비고**

- **함께 보기**: [Hero Section](#hero-section), [Scroll Depth](#scroll-depth)

---

![\"ATF의 다섯 요소\"라는 제목으로 모바일 첫 화면(Above-the-fold)에 들어가야 할 구성요소를 보여주는 다이어그램. 위쪽에 세로 폰 화면 모형이 있고, 위에서부터 헤드라인 \"한 달 지출, 한 화면에서.\", 서브 카피 \"카드 자동 분류 · 무료 시작\", 도넛 차트 68%가 그려진 메인 이미지 영역, 녹색 CTA 버튼 \"카카오로 시작하기\", 별 다섯 개와 \"4.8 · 12만 명이 쓰는 중\"이라는 신뢰 요소가 차례로 배치되고, 그 아래에 주황색 점선으로 FOLD(접힌 경계선)가 표시된다. 화면 아래에는 다섯 요소가 번호와 함께 세로로 나열된다. 01 헤드라인: 가치 약속 한 줄, 광고 카피와 단어 일치. 02 서브 카피: 차별점과 진입 장벽 해소(무료/간편). 03 메인 시각: 제품 결과 화면 또는 시연, 추상 일러스트보다 결과 캡처가 강력. 04 CTA: 한 개의 주요 액션, 두 개 이상이면 결정이 미뤄진다. 05 신뢰 요소: 별점·사용자 수·보안 마크·미디어 언급을 한 줄로.](./mmh-03-04-above-the-fold.svg)

---

## Hero Section · 히어로 섹션 {#hero-section}

**① 정의**

페이지의 *맨 위 메인 시각 영역*. 보통 ATF와 겹치지만 더 좁은 개념. ATF는 *위치*, Hero는 *구성요소*.

Hero Section은 *큰 이미지·동영상 또는 그라데이션 배경 + 큰 헤드라인 + 서브 카피 + CTA*의 시각 단위입니다.

**② 맥락**

- **회의에서**: *"히어로 카피를 바꿨더니 가입 CVR이 0.8%p 올랐어요."* 처럼, Hero는 페이지 전체의 인상을 결정하는 단일 요소입니다.

**③ 액션**

- **개발**: Hero 영역의 이미지·영상은 LCP(Largest Contentful Paint)의 주요 요소입니다. 최적화가 부족하면 *로딩 후 갑자기 나타나는 큰 이미지*가 사용자 경험을 깨뜨립니다. priority hint, preload를 활용합니다.
- **디자인**: Hero는 *광고 카피의 시각적 보강*입니다. 광고 메시지를 *큰 단어 + 하나의 강한 이미지*로 다시 한 번 전달합니다.
- **기획**: Hero에 *기능 설명*을 넣는 것은 흔한 실수입니다. Hero에는 *가치 약속(value proposition)* 을 두고, 기능은 그 아래 섹션에서 설명합니다.

**④ 사례**

- **센티**: Hero에 *센티 앱 메인 화면 목업 + "이번 달 어디에 썼는지 한눈에"* 카피를 넣었습니다. 앱의 결과 화면을 직접 보여주는 것이 가장 설득력 있는 메시지입니다.
- **실제 사례**: 노션 홈페이지는 한때 Hero를 *큰 글씨 "Write, plan, share."* + *제품 시연 화면*으로 구성했습니다. 가치 약속에 시각적 증명을 붙인 예입니다.

**⑤ 비고**

- **함께 보기**: [Above-the-fold](#above-the-fold), [Landing Page CVR](#landing-page-cvr)

---

## Time on Page · 페이지 체류시간 {#time-on-page}

**① 정의**

사용자가 특정 페이지에서 *머문 시간*. 페이지 진입에서 다음 페이지 이동까지의 시간.

GA4에서는 *Average Engagement Time*으로 측정합니다. 백그라운드 시간은 제외합니다.

**② 맥락**

- **회의에서**: *"블로그 페이지 평균 체류 1분 20초, 랜딩은 18초예요."* 처럼, 페이지 성격이 다르면 체류 시간의 의미도 다릅니다.

**③ 액션**

- **개발**: 페이지 visibility API로 *탭이 활성화된 시간만* 측정합니다. background 시간을 빼지 않으면 부풀려진 체류시간이 보고됩니다.
- **디자인**: 체류시간을 *늘리는 것*이 항상 좋은 건 아닙니다. 결제 페이지 체류가 길다면 *문제가 있다는 신호*입니다. 콘텐츠 페이지의 긴 체류는 좋은 신호입니다.
- **기획**: 페이지별로 *목표 체류시간*을 정해두면 평가가 쉬워집니다. 예를 들어 상품 페이지는 30\~60초, 결제 페이지는 30초 이내, 블로그는 1분 이상으로 정합니다.

**④ 사례**

- **센티**: 결제 페이지 평균 체류가 42초였는데, *카드 선택 UI*를 단순화한 뒤 24초로 줄었고 결제 CVR도 올랐습니다. 길어진 체류가 *고민이 아니라 혼란*이었다는 진단입니다.

**⑤ 비고**

- **흔한 함정**: 평균값만 보면 *극단값에 흔들립니다*. 중앙값과 분포를 함께 봐야 합니다.
- **함께 보기**: [Bounce Rate](#bounce-rate), [Engagement Rate](/marketing-metrics-handbook-ep-05/#engagement-rate)

---

## Page Load Speed · 페이지 로딩 속도 {#page-load-speed}

**① 정의**

페이지가 *얼마나 빠르게 로드되는지*. Core Web Vitals 세 가지가 표준.

- **LCP (Largest Contentful Paint)**: 가장 큰 콘텐츠가 보이기까지의 시간입니다. 2.5초 이내를 권장합니다.
- **INP (Interaction to Next Paint)**: 페이지에서 일어난 모든 상호작용의 응답 지연입니다. 200ms 이하를 권장하고, 2024년 3월에 이전 지표인 FID를 대체했습니다.
- **CLS (Cumulative Layout Shift)**: 페이지 로딩 중 레이아웃이 튀는 정도입니다. 0.1 미만을 권장합니다.

**② 맥락**

- **회의에서**: *"LCP가 4.2초예요. 모바일에서 광고 트래픽의 30%가 로딩 중 이탈해요."* 처럼 로딩 속도는 전환과 바로 이어집니다. Aberdeen Group의 2008년 조사는 응답 지연 1초가 전환을 7% 줄일 수 있다고 보고했습니다. 오래된 설문 기반 수치라 일반 법칙보다는 방향을 보여주는 참고치입니다.

**③ 액션**

- **개발**: 이미지 lazy loading, WebP·AVIF 포맷, CDN, 코드 분할(code splitting), 폰트 preload, 서버 응답 시간 단축 등이 모두 LCP에 직결됩니다.
- **디자인**: 큰 이미지·동영상·외부 폰트를 무계획으로 넣으면 모든 최적화가 무력해집니다. *디자인 단계에서 성능 예산(performance budget)* 을 정해야 합니다.
- **기획**: 광고 트래픽이 많은 페이지는 성능을 우선합니다. 자연 검색 유입이 많은 페이지는 속도가 SEO에 직접 영향을 줍니다. Google이 Core Web Vitals를 검색 순위에 반영하기 때문입니다.

**④ 사례**

- **센티**: 랜딩 페이지 LCP가 3.8초였는데, 이미지 AVIF 변환, 폰트 preload, Hero 영상의 정적 이미지 교체 뒤 1.4초로 줄었습니다. CVR은 2.1%p 올랐습니다.
- **실제 사례**: 토스는 SLASH 22에서 앱을 켜는 시간을 1초 줄인 과정을 발표했습니다. 센티는 랜딩 페이지에 *3G 환경 LCP 2초 이내*를 목표로 둡니다.

**⑤ 비고**

- **흔한 함정**: 데스크톱 기준 LCP만 보고 안심하면 안 됩니다. 모바일 + 3G/LTE 환경에서 측정해야 합니다.
- **함께 보기**: [Bounce Rate](#bounce-rate), [Landing Page CVR](#landing-page-cvr)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 좋은 값 (참고) |
|---|---|---|
| CTR | 노출 대비 클릭 비율 | Google Ads 6.66%, Facebook 트래픽 1.71%(WordStream 2025) |
| CVR | 진입 대비 전환 비율 | 랜딩 중앙값 6.6%(Unbounce, 2024년 4분기) |
| Bounce Rate | 아무 행동 없이 떠난 비율 | 이커머스 사이트 중앙값 43%(GA4, Littledata) |
| Exit Rate | 그 페이지에서 세션 종료 비율 | 결제 페이지 < 25% 권장 |
| Scroll Depth | 페이지를 어디까지 스크롤했는가 | 모바일 평균 45.2%, 데스크톱 50.5%(Contentsquare 2026) |
| Heatmap | 시선·마우스가 집중된 영역 | - |
| Click Map | 클릭이 일어난 좌표 | - |
| Landing Page CVR | 첫 도착 페이지의 CVR | 중앙값 6.6%(Unbounce, 2024년 4분기) |
| Above-the-fold | 스크롤 없이 보이는 첫 화면 | - |
| Hero Section | 페이지 상단 메인 시각 영역 | - |
| Time on Page | 페이지 체류 시간 | 상품 페이지 30\~60초 |
| Page Load Speed | 페이지 로드 속도 (LCP·INP·CLS) | LCP < 2.5s |

---

## 자주 헷갈리는 쌍

### Bounce Rate vs Exit Rate

| | Bounce Rate | Exit Rate |
|---|---|---|
| **무엇 측정** | 그 페이지에서 시작해서 그냥 떠남 | 그 페이지에서 세션이 끝남 |
| **분모** | 그 페이지에서 시작한 세션 | 그 페이지를 본 모든 세션 |
| **랜딩 페이지 평가** | 강한 신호 | 보조 |
| **결제 페이지 평가** | 보조 | 강한 신호 |

### CTR vs CVR

| | CTR | CVR |
|---|---|---|
| **측정 위치** | 광고·외부 (노출 → 클릭) | 자사 사이트 (진입 → 전환) |
| **주관 부서** | 매체 운영 + 광고 디자인 | 프로덕트 디자인 + 개발 |
| **개선 레버** | 카피, 썸네일, 매체 선택 | 랜딩 페이지 전체 |
| **두 개의 곱** | CTR × CVR = 전체 효율 | |

### Above-the-fold vs Hero Section

| | Above-the-fold | Hero Section |
|---|---|---|
| **무엇** | 위치(첫 스크롤 전) | 구성요소(상단 메인 시각) |
| **포함관계** | Hero ⊂ ATF (보통) | |

---

## 참고 자료

- Google. *Core Web Vitals*. https://web.dev/vitals
- Nielsen Norman Group. *The Fold Manifesto*. https://www.nngroup.com
- Baymard Institute. *E-Commerce UX Research*. https://baymard.com
- Hotjar. *Heatmap Best Practices*. https://www.hotjar.com/heatmaps
- Microsoft Clarity. *Documentation*. https://learn.microsoft.com/clarity
- GA4 Help. *Engagement vs Bounce Rate*. https://support.google.com/analytics
- TikTok. (2021). *당근마켓* (Case Study). TikTok for Business. https://ads.tiktok.com/business/ko/inspiration/%EB%8B%B9%EA%B7%BC%EB%A7%88%EC%BC%93-394
- TikTok. (2024). *Medicube* (Case Study). TikTok for Business. https://ads.tiktok.com/business/en/inspiration/medicube-us
- WordStream. (2025). *Google Ads Benchmarks 2025: Competitive Data & Insights for Every Industry*. https://wordstream.com/blog/2025-google-ads-benchmarks
- WordStream. (2025). *Facebook Ads Benchmarks 2025: Data, Trends, & Insights for Your Industry*. https://www.wordstream.com/blog/facebook-ads-benchmarks-2025
- Pushwoosh. (2025). *Push notification benchmarks 2025*. https://www.pushwoosh.com/blog/push-notification-benchmarks/
- 테크42. (2025). *스티비 "자동화 이메일, 클릭률 3.8배 높아"…2025 이메일 마케팅 리포트 발표*. https://www.tech42.co.kr/%ec%8a%a4%ed%8b%b0%eb%b9%84-%ec%9e%90%eb%8f%99%ed%99%94-%ec%9d%b4%eb%a9%94%ec%9d%bc-%ed%81%b4%eb%a6%ad%eb%a5%a0-3-8%eb%b0%b0-%eb%86%92%ec%95%842025-%ec%9d%b4%eb%a9%94%ec%9d%bc-%eb%a7%88/
- Google. *eBay* (Sign in with Google 사례 연구). Google for Developers. https://developers.google.com/identity/sign-in/case-studies/ebay?hl=en
- Lam, R. (2026). *Cart Abandonment Rate: 50 Statistics & Why People Abandon (2026)*. Baymard Institute. https://baymard.com/lists/cart-abandonment-rate
- Unbounce. *What is the average landing page conversion rate? (Q4 2024 data)*. https://unbounce.com/landing-page-benchmarks/
- Unbounce. (2020). *Conversion Benchmark Report*. https://unbounce.com/conversion-benchmark-report-2020/
- 그루비. (2020). *A/B 테스트 어떻게 시작해야 할까요?* 아이보스. https://www.i-boss.co.kr/ab-74668-1611
- Littledata. (2026). *Ecommerce Bounce Rate Benchmark by Industry (2026)*. https://www.littledata.io/benchmarks/bounce-rate
- Okada, M. (2025). *How to Track Bounce Rate in Google Analytics 4 (GA4)*. AgencyAnalytics. https://agencyanalytics.com/blog/bounce-rate
- Zuko. (2026). *Which form fields cause the biggest UX problems?* Zuko Blog. https://www.zuko.io/blog/which-form-fields-cause-the-biggest-ux-problems
- Contentsquare. (2026). *Benchmarks: What Does Engagement Look Like in 2026?* (Digital Experience Benchmark). https://contentsquare.com/guides/digital-experience-benchmark/engagement/
- Contentsquare. *How Yatter Increased Conversions by +42% with Hotjar by Contentsquare* (파트너 사례). https://contentsquare.com/partner-stories/yatter/
- Contentsquare. *Identifying Frustration Points Helped Leeds Building Society Improve KPIs* (고객 사례). https://contentsquare.com/customers/leeds-building-society/
- Scott, E. (2023). *Always Link to Third-Party Sources of Reviews, Aggregate Ratings, Awards, and Endorsements on Tours and Experiences Sites*. Baymard Institute. https://baymard.com/blog/tours-and-experiences-reviews
- Microsoft Clarity. (2024). *Ecommerce Boost* (고객 사례). https://clarity.microsoft.com/case-studies/ecommerce-boost/
- 토스. *토스가 평생 무료 송금을 시작한 이유*. https://toss.im/about-free-transfer
- 토스. *송금의 기준을 바꿔 모두의 금융을 더 자유롭게* (간편송금 서비스 소개). https://toss.im/service/easy-remittance

---

## 다음 편 예고

> [ep.04 - 활성화와 온보딩](/marketing-metrics-handbook-ep-04/)

가입은 시작이지 끝이 아닙니다. 가입한 사람이 *실제로 서비스를 쓰는 사람*이 되는 데 걸리는 시간과 그 구간의 이탈을 재는 Activation Rate, Time-to-Value, Aha Moment, Magic Number까지 11개 용어를 다룹니다.
