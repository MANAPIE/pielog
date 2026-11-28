---
title: "이탈(Churn) - 마케팅 지표 핸드북 ep.07"
description: "Churn Rate, Logo Churn, Revenue Churn, NRR, GRR처럼 떠난 사람을 묘사하는 11개의 단어를 다룹니다."
summary: "유지의 반대편을 다룹니다. 한 달 사이에 누가 떠났는지, 그게 매출에 어떤 영향을 주는지 봅니다. 고객 수 기준 이탈과 매출 기준 이탈의 차이, SaaS의 핵심 지표 NRR과 GRR, 자발과 비자발 이탈의 구분, 그리고 윈백과 부활까지 11개 용어로 정리합니다."
date: 2026-05-17
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, churn, retention, nrr, grr, saas]
draft: false
---

![](./cover.svg)

리텐션이 *남은 사람을 세는 일*이라면 이탈은 *떠난 사람을 세는 일*이고, 둘은 같은 데이터의 앞뒷면이다.

그런데 이탈은 리텐션보다 한 겹 더 복잡하다. *고객 수가 줄었는지*와 *매출이 줄었는지*가 다를 수 있다. 100명 중 10명이 떠났지만 그 10명이 작은 고객이라 매출은 1%만 줄 수도 있고, 5명만 떠났는데 그 5명이 대형 고객이라 매출이 20% 빠질 수도 있다. SaaS와 구독 서비스에서는 *고객 수 이탈*과 *매출 이탈*을 항상 구분해서 본다.

---

## 이번 편에서 다룰 것

![마케팅 지표 핸드북 시리즈의 5단계 퍼널 지도. 위에서부터 획득(ep.01–02), 활성화(ep.03–04), 유지(ep.05–07), 수익(ep.08), 추천(ep.09) 카드가 화살표로 연결되고, 이번 편이 속한 유지 단계가 강조 표시되어 있으며 Churn·NRR·GRR·Win-back 지표가 함께 적혀 있다. 맨 아래에는 측정 인프라(MEASUREMENT LAYER) 띠로 ep.10 실험·ep.11 트래킹·ep.12 어트리뷰션이 배치되어 있다.](./mmh-07-01-stage-map.svg)

11개 용어를 다룹니다. 이탈 기본 정의(Churn Rate), 두 가지 단위(Logo Churn, Revenue Churn), 매출 잔존 지표(NRR, GRR), 이탈 후 복귀(Reactivation, Win-back), 휴면(Dormant User), 이탈 원인 분류(Voluntary Churn, Involuntary Churn, Churn Reason)입니다.

이번 편은 *SaaS와 구독 모델*의 어휘가 많습니다. 일회성 거래 비즈니스(이커머스)에서는 이 단어들이 약하게만 사용됩니다.

---

## Churn Rate · 이탈률 {#churn-rate}

**① 정의**

기간 시작 시점의 활성 사용자(또는 구독자) 중 *기간 안에 떠난 비율*.

```
Churn Rate = 기간 내 떠난 사용자 수 ÷ 기간 시작 시점 사용자 수 × 100 (%)
```

월 100명에서 시작해 한 달 동안 5명이 구독 해지했다면 월 Churn Rate는 5%입니다.

**② 맥락**

- **회의에서**: *"이번 분기 월 Churn 4.2%인데 작년 동기 5.8%였어요. 1.6%p 개선."* 이라는 말처럼 Churn Rate는 가장 자주 보는 단일 숫자입니다.
- **UI 위치**: SaaS 대시보드, 구독 서비스 BI, 투자자 자료에서 봅니다.

**③ 액션**

- **개발**: Churn 정의서에는 *언제 떠난 것으로 간주할지*를 적습니다. 구독 해지 클릭 시점, 결제 실패 시점, 마지막 활성 후 N일 경과 시점 가운데 무엇으로 잡느냐에 따라 같은 데이터에서 Churn이 2배까지 차이 납니다.
- **디자인**: 해지 흐름 자체의 디자인이 Churn에 영향을 줍니다. *해지 직전 가치 재안내, 일시 정지 옵션, 다운그레이드 옵션, 해지 사유 수집*까지 모두 디자인 대상입니다.
- **기획**: Churn은 *복리 효과* 때문에 작은 차이가 크게 누적됩니다. 월 5% Churn이면 연 54% 잔존, 월 3% Churn이면 연 69% 잔존입니다. 2%p 차이가 1년이면 15%p 차이가 됩니다.

**④ 사례**

- **센티**: 프리미엄 구독자 월 Churn은 6.8%, 평균 구독 유지는 14.7개월(1÷0.068)입니다. *해지 직전 일시 정지 옵션*을 추가한 뒤 Churn이 4.9%로 줄었습니다.
- **실제 사례**: Antenna의 미국 집계에서 넷플릭스의 월 해지율은 2%, 디즈니플러스는 2025년 8월 4%였습니다. 운영 성숙도와 콘텐츠 강도의 차이가 해지율에 드러납니다. 국내 OTT는 월 해지율 대신 이용자 조사로 가늠할 수 있습니다. 나스미디어가 2023년 12월 조사한 결과, 최근 6개월 안에 해지한 적이 있다는 응답이 디즈니플러스 59.3%, 티빙 42.2%, 쿠팡플레이 42.1%, 웨이브 41.2%로 넷플릭스 28.2%, 유튜브 프리미엄 20%보다 높았습니다(나스미디어 2024 인터넷 이용자 조사).
- **벤치마크**: 규모가 큰 SaaS는 연 총 유지율이 90% 근처라(KeyBanc·Sapphire 2025 설문) 월 이탈로 환산하면 1% 안팎입니다. 구독 사업자 표본(Recurly)에서 B2C(미디어·소비재·교육) 월 평균 이탈은 6.5%였습니다.

**⑤ 비고**

- **흔한 함정**: 월 Churn과 연 Churn을 혼동하기 쉽습니다. 월 5%는 연 46%로 환산됩니다. 같은 회의에서 두 단위가 섞이면 의사결정이 틀어집니다.
- **함께 보기**: [Logo Churn](#logo-churn), [Revenue Churn](#revenue-churn), [Retention Curve](/marketing-metrics-handbook-ep-06/#retention-curve)

---

## Logo Churn · 고객 수 이탈 {#logo-churn}

**① 정의**

기간 안에 *떠난 고객 수의 비율*. 매출 크기와 상관없이 *고객 1명 = 1로 카운트*.

```
Logo Churn = 떠난 고객 수 ÷ 기간 시작 고객 수 × 100 (%)
```

*Logo*는 B2B 맥락의 어휘입니다. 이는 *기업 고객의 로고가 하나 없어졌다*는 비유입니다.

**② 맥락**

- **회의에서**: *"이번 분기 Logo Churn 3.2%, Revenue Churn 1.8%. 떠난 고객이 평균 이하 크기였어요."* 처럼, 두 수치를 항상 묶어서 봅니다.
- **UI 위치**: SaaS 대시보드에서 봅니다. *Customer Churn*으로도 표기합니다.

**③ 액션**

- **개발**: 고객 단위 카운트와 매출 단위 카운트를 *두 컬럼으로 함께* 산출해, 단일 쿼리에서 둘 다 나오게 합니다.
- **기획**: Logo Churn만 보면 *어떤 고객이 떠났는지* 정보가 빠집니다. Revenue Churn과 ARPU를 함께 봐야 진단이 완성됩니다.

**④ 사례**

- **센티(B2B 가족 플랜)**: 분기 Logo Churn은 4.1%, Revenue Churn은 2.3%였습니다. 떠난 가족 그룹이 평균보다 인원이 적은 그룹이었기 때문입니다.
- **실제 사례**: 슬랙은 2019년 상장 신고서에서 순 달러 유지율 143%를 공개했습니다. 떠난 고객 매출보다 *기존 고객의 추가 결제*가 더 컸다는 뜻으로, NRR이 100%를 넘는 구조입니다.

**⑤ 비고**

- **함께 보기**: [Revenue Churn](#revenue-churn), [NRR](#nrr)

---

## Revenue Churn · 매출 이탈 {#revenue-churn}

**① 정의**

기간 안에 *잃은 매출의 비율*. 떠난 고객의 매출 + 다운그레이드한 고객의 감소분.

```
Revenue Churn = (이탈 매출 + 다운그레이드 매출 감소) ÷ 기간 시작 MRR × 100 (%)
```

```
Gross Revenue Churn = 매출 손실만
Net Revenue Churn = 매출 손실 - 기존 고객 확장 매출
```

**② 맥락**

- **회의에서**: *"Gross Revenue Churn 4%인데 Expansion이 6%라서 Net은 -2%. NRR 102%."* 처럼, 매출 잔존을 정밀하게 진단합니다.

**③ 액션**

- **개발**: 매출 변동을 신규(New), 확장(Expansion), 축소(Contraction), 이탈(Churn)로 *유형별로 분리*합니다. 이걸 MRR Movement 또는 *MRR Bridge*라고 부릅니다.
- **기획**: Revenue Churn은 *고객 크기에 따른 가중* 평균입니다. 대형 고객 1명의 이탈이 소형 고객 100명의 이탈과 같은 무게가 될 수 있습니다.

**④ 사례**

- **센티(B2B 가족 플랜)**: 월 시작 MRR은 1억 8천만 원이었고, 이탈 800만, 축소 200만, 신규 1,200만, 확장 1,800만이었습니다. Gross Churn은 5.6%, Net Churn은 -4.4%로 NRR은 104%입니다.

**⑤ 비고**

- **함께 보기**: [NRR](#nrr), [GRR](#grr), [Logo Churn](#logo-churn)
- **시각화**

![같은 분기 100명 고객의 이탈을 두 단위로 비교한 다이어그램. 위쪽 '고객 수 단위: Logo Churn'은 모든 고객을 동일 가중으로 보아 100개의 점 중 맨 아랫줄 10개가 이탈로 표시되며, Logo Churn 10.0%(100명 중 10명 이탈)이다. 아래쪽 '매출 단위: Revenue Churn'은 큰 고객에 큰 무게를 두어, 대형 5명 합 500만원·중형 35명 합 350만원·소형 60명 합 120만원으로 매출 막대를 그린다. 이탈한 10명은 대형 0명·중형 2명·소형 8명으로 매출 손실은 20만+16만=36만원이고, Revenue Churn은 970만 중 36만 손실로 3.7%이다. 결론은 Logo 10.0% ≠ Revenue 3.7%로, 떠난 고객이 평균보다 작았다는 진단이며 두 수치를 항상 함께 봐야 한다는 것.](./mmh-07-02-logo-vs-revenue-churn.svg)

---

## NRR · Net Revenue Retention · 순매출 잔존율 {#nrr}

**① 정의**

기간 시작 시점의 매출이 *기간 끝에 얼마나 남았는가*: 확장(expansion)까지 포함한 순잔존.

```
NRR = (시작 MRR - 이탈 MRR - 축소 MRR + 확장 MRR) ÷ 시작 MRR × 100 (%)
```

NRR 110%는 *기존 고객의 매출 100이, 떠난 고객을 빼고도 110이 되었다*는 뜻입니다.

**② 맥락**

- **회의에서**: *"이번 분기 NRR 118%예요. 신규 없이도 매출이 18% 자라요."* 라는 말은 *PLG(Product-Led Growth)* 의 황금 신호입니다.

**③ 액션**

- **개발**: NRR의 분자는 *시작 시점에 활성이던 고객의 종료 시점 매출 합*입니다. *시작 시점에 활성이었던 사용자*의 코호트가 핵심입니다.
- **기획**: NRR이 100%를 넘으면 광고 없이도 매출이 자랍니다. 100\~120%가 좋은 SaaS, 120%+ 가 최상위입니다. SaaS Capital 2025 조사에서 ACV 2.5만\~5만 달러 구간 NRR 중앙값은 102%, 상위 사분위는 111%였습니다.

**④ 사례**

- **센티(가족 플랜)**: NRR은 104%입니다. 가족 인원 추가가 확장 매출을 만들어 이탈을 상쇄했습니다.
- **실제 사례**: 스노우플레이크는 2022 회계연도 4분기 실적 자료에서 NRR 178%(2022년 1월 31일 기준)를, 데이터독은 2021년 연차 보고서(10-K)에서 2020·2021년 말 모두 130% 이상을 보고했습니다. 슬랙은 2019년 상장 신고서에서 순매출 잔존율 143%를 보고했습니다.
- **벤치마크**: SaaS B2B는 100\~120%면 좋고 120%+면 최상위입니다.

**⑤ 비고**

- **함께 보기**: [GRR](#grr), [Revenue Churn](#revenue-churn), [MRR](/marketing-metrics-handbook-ep-08/#mrr)

---

## GRR · Gross Revenue Retention · 총매출 잔존율 {#grr}

**① 정의**

확장을 *제외하고* 본 매출 잔존율. *기존 고객이 떠나거나 축소된 만큼만* 본 수치.

```
GRR = (시작 MRR - 이탈 MRR - 축소 MRR) ÷ 시작 MRR × 100 (%)
```

GRR은 항상 100% 이하입니다. NRR은 GRR 이상입니다.

**② 맥락**

- **회의에서**: *"NRR 118%인데 GRR 92%예요. 이탈은 분명 있지만 확장이 그걸 덮어요."* 라는 말은 *진짜 떠나는 사람은 얼마인가*를 묻습니다.

**③ 액션**

- **기획**: GRR이 90% 미만이면 *확장으로 가리는 이탈이 너무 크다*는 신호입니다. GRR로 *진짜 충성 고객 비중*을 잽니다.

**④ 사례**

- **센티(가족 플랜)**: GRR은 94%입니다. *떠나는 가족이 6%* 인데 확장이 10%라 NRR 104%를 만듭니다. 떠나는 사람을 줄이면 NRR이 더 강해질 여지가 있습니다.

**⑤ 비고**

- **벤치마크**: 규모가 큰 SaaS의 총 유지율은 90% 근처입니다(KeyBanc·Sapphire 2025 설문).
- **함께 보기**: [NRR](#nrr)

---

## Reactivation · 재활성화 {#reactivation}

**① 정의**

휴면 또는 이탈한 사용자가 *다시 활성으로 돌아온 사건*. [ep.06 코호트와 리텐션 곡선](/marketing-metrics-handbook-ep-06/)의 *Resurrected User*와 비슷하지만, *마케팅 액션의 결과*라는 관점에서 사용.

```
Reactivation Rate = 부활한 사용자 수 ÷ 휴면 사용자 수
```

**② 맥락**

- **회의에서**: *"휴면 90일 사용자 대상 푸시 캠페인 Reactivation Rate 4.8%, 일반 평균 1%."* 처럼, 윈백 캠페인의 효과를 Reactivation Rate로 측정합니다.

**③ 액션**

- **개발**: 사용자 상태 머신(Active, Dormant, Churned, Reactivated)을 둡니다. *재활성화 사건 발생 시* 알림 이벤트를 마케팅 도구와 연동합니다.
- **디자인**: 부활한 사용자는 *왜 떠났는지* 모르고 *다시 떠나기 쉽습니다*. 복귀 직후 *가치 재경험* 화면을 디자인합니다.
- **기획**: 재활성화 캠페인의 *허용 비용*을 정의합니다.

**④ 사례**

- **센티**: 90일 휴면 사용자에게 *"이번 달 카드값 12% 증가"* 푸시를 보내 Reactivation Rate 4.8%를 얻었습니다. 신규 CAC 24,000원보다 부활 비용이 약 6,000원으로 낮아 효율적입니다.

**⑤ 비고**

- **함께 보기**: [Win-back](#win-back), [Resurrected User](/marketing-metrics-handbook-ep-06/#resurrected-user)

---

## Win-back · 윈백 {#win-back}

**① 정의**

이탈한 (구독 해지한) 고객을 *다시 가입하게 만드는 캠페인 또는 그 결과*.

```
Win-back Rate = 윈백 성공 고객 수 ÷ 이탈 고객 수
```

Reactivation과 비슷하지만, *명시적으로 떠난 고객*을 대상으로 합니다. (Reactivation은 *조용히 안 들어온 사용자*까지 포함합니다.)

**② 맥락**

- **회의에서**: *"3개월 전 해지 고객 윈백 캠페인 결과 8.2% 복귀."* 처럼, 명시적 해지자의 회수율을 봅니다.

**③ 액션**

- **개발**: 해지 시점에 *해지 사유*와 *해지 후 상태(이메일 수신 동의 등)* 를 함께 저장합니다. 윈백 캠페인 타겟팅의 기초가 됩니다.
- **디자인**: 윈백 이메일·푸시는 *떠난 이유에 맞춘 메시지*를 보냅니다. 가격이 문제였다면 할인을, 기능이 부족했다면 신기능을 안내합니다.
- **기획**: 윈백의 ROI는 *돌아온 고객의 LTV* 대 *윈백 캠페인 비용*으로 계산합니다. 보통 ROI가 높지만 모수가 작습니다.

**④ 사례**

- **센티**: 3개월 전 해지 고객에게 *50% 할인 3개월* 윈백을 보내 응답률 8.2%를 얻었습니다. 그중 70%가 할인이 끝난 뒤에도 정가로 갱신했습니다.
- **실제 사례**: 디즈니플러스는 2022년 Disney+ Day에 신규·복귀 가입자에게 첫 달을 1.99달러에 제공했습니다. 해지한 사람을 할인으로 다시 부르는 윈백의 한 형태입니다.

**⑤ 비고**

- **함께 보기**: [Reactivation](#reactivation), [Churn Reason](#churn-reason)

---

## Dormant User · 휴면 사용자 {#dormant-user}

**① 정의**

*N일 이상 활성이 없지만 명시적으로 떠나지 않은* 사용자.

```
Dormant User = 마지막 활성 후 N일 이상 경과 + 계정은 살아있음
```

N의 기준은 보통 30일·60일·90일입니다. 제품마다 다릅니다.

**② 맥락**

- **회의에서**: *"휴면 30일 사용자가 8.2K, 60일 12.4K, 90일 18.6K. 휴면 누적이 활성보다 빨라요."* 라는 말은 휴면이 쌓이는 속도를 진단합니다.

**③ 액션**

- **개발**: 매일 batch로 *사용자 상태 업데이트*(Active ↔ Dormant)를 돌립니다. 마지막 활성 시각만 알면 계산할 수 있습니다.
- **디자인**: 휴면 사용자는 *조용한 이탈자*입니다. 명시적 해지가 없어서 알아채기 어려우므로 휴면 초기에 *재미있는 인사이트 알림*으로 복귀를 유도합니다.
- **기획**: 휴면 30일 → 60일 → 90일 단계마다 *재활성화 시도의 강도와 빈도*를 다르게 둡니다.

**⑤ 비고**

- **함께 보기**: [Reactivation](#reactivation), [N-day Retention](/marketing-metrics-handbook-ep-06/#n-day-retention)

---

## Voluntary Churn · 자발 이탈 {#voluntary-churn}

**① 정의**

사용자가 *명시적으로 해지한* 이탈. 가격, 기능 부족, 경쟁사 이동 등 *의도된* 사유입니다.

```
Voluntary Churn = 사용자가 직접 해지 액션을 한 이탈
```

**② 맥락**

- **회의에서**: *"전체 Churn 중 Voluntary 72%, Involuntary 28%."* 처럼, 이탈 원인을 먼저 둘로 나눕니다.

**③ 액션**

- **개발**: 해지 액션 이벤트에 *해지 사유* 필드를 함께 저장합니다. 해지 페이지의 사유 선택 UI가 데이터의 출발점입니다.
- **디자인**: 해지 페이지의 사유 옵션을 *진짜 분석에 쓸 수 있게* 설계합니다. 자유 입력만 받으면 분석이 어렵고, 선택지만 주면 진짜 사유가 빠집니다.
- **기획**: Voluntary Churn은 *제품·가격 문제*입니다. 이를 줄이는 것이 PM의 책임입니다.

**⑤ 비고**

- **함께 보기**: [Involuntary Churn](#involuntary-churn), [Churn Reason](#churn-reason)

---

## Involuntary Churn · 비자발 이탈 {#involuntary-churn}

**① 정의**

사용자가 *떠나려는 의도 없이* 발생한 이탈. 가장 흔한 사유는 *카드 결제 실패*입니다. 외에 만료된 카드, 한도 초과, 카드 변경 후 미갱신 등이 있습니다.

```
Involuntary Churn = 결제 실패 또는 기술적 문제로 발생한 이탈
```

**② 맥락**

- **회의에서**: *"Involuntary 비중 32%. 절반이 결제 실패예요. Dunning 프로세스를 강화해야 합니다."* 라는 말은 이것이 *제품 문제가 아니라 결제 시스템 문제*라는 뜻입니다.

**③ 액션**

- **개발**: *Dunning Management*에는 결제 실패 시 재시도 로직, 사용자 알림 시퀀스, 카드 갱신 유도 페이지가 들어갑니다. 외부 SaaS(Stripe Smart Retries 등)를 활용할 수 있습니다.
- **디자인**: 결제 실패 알림은 *카피와 위계*가 중요합니다. *"카드가 만료되었어요"* 의 톤이 단호한가 부드러운가에 따라 갱신율이 크게 다릅니다.
- **기획**: Involuntary Churn은 *통제 가능한* 이탈입니다. 결제 실패 복구율은 재시도 최적화로 53%에서 71%까지 오른 사례가 있습니다(Recurly, 엔터프라이즈 거래 데이터).

**④ 사례**

- **센티**: 월 Involuntary Churn이 1.8%였는데, Dunning 시퀀스(D-3 알림, D0 결제 실패, D+1 재시도, D+3 사용자 알림, D+7 최종 알림)를 추가한 뒤 0.6%로 줄었습니다.
- **실제 사례**: 넷플릭스는 결제에 실패하면 결제 주기 동안 자동으로 다시 청구를 시도하고, 회원에게 결제 수단을 갱신하라고 안내합니다.

**⑤ 비고**

- **함께 보기**: [Voluntary Churn](#voluntary-churn)

---

## Churn Reason · 이탈 사유 {#churn-reason}

**① 정의**

사용자가 떠난 *이유의 분류*. 보통 5\~7개 카테고리로 묶입니다.

흔한 분류:
- 가격이 비쌈
- 기능이 부족함
- 거의 안 씀
- 경쟁사로 이동
- 잠시 필요 없음 (일시 정지)
- 기타

**② 맥락**

- **회의에서**: *"이탈 사유 1위가 *거의 안 씀* 44%예요. 가격이 아니라 가치 인식의 문제."* 라는 말처럼 사유별 처방이 완전히 다릅니다.

**③ 액션**

- **개발**: 해지 페이지에 *드롭다운 + 자유 입력*을 함께 둡니다. 드롭다운만 받으면 깊이가 부족하고, 자유 입력만 받으면 분류할 수 없습니다.
- **디자인**: 사유 수집을 *해지 흐름 안에 자연스럽게* 넣습니다. 너무 길면 사용자가 짜증을 냅니다.
- **기획**: 사유별로 *맞춤 대응*을 합니다. 가격 문제에는 할인을, 기능 부족에는 신기능 안내를, 거의 안 씀에는 일시 정지를 제안합니다.

**④ 사례**

- **센티**: 이탈 사유는 *거의 안 씀 44%, 경쟁사 이동 22%, 기능 부족 18%, 가격 12%, 기타 4%* 순입니다. *거의 안 씀* 사용자에게 *3개월 일시 정지* 옵션을 추가한 뒤 이 카테고리의 즉시 이탈 가운데 35%가 일시 정지로 바뀌었습니다.

**⑤ 비고**

- **함께 보기**: [Voluntary Churn](#voluntary-churn), [Win-back](#win-back)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 좋은 값 (참고) |
|---|---|---|
| Churn Rate | 기간 내 이탈 비율 | B2B SaaS 월 1% 안팎(KeyBanc·Sapphire), B2C 월 6.5%(Recurly) |
| Logo Churn | 고객 수 이탈 비율 | - |
| Revenue Churn | 매출 이탈 비율 | Net < 0% 이상적, 추정: Gross < 5% 월 |
| NRR | 순매출 잔존율 (확장 포함) | 100\~120% 좋음 |
| GRR | 총매출 잔존율 (확장 제외) | 90%+ |
| Reactivation | 휴면→활성 복귀 | - |
| Win-back | 명시적 이탈자 복귀 | 윈백률 7\~13%(ChartMogul) |
| Dormant User | N일 이상 비활성 | - |
| Voluntary Churn | 사용자가 명시 해지 | - |
| Involuntary Churn | 결제 실패 등 비의도 | 전체 Churn의 20\~40% |
| Churn Reason | 이탈 사유 분류 | - |

---

## 자주 헷갈리는 쌍

### Logo Churn vs Revenue Churn

| | Logo Churn | Revenue Churn |
|---|---|---|
| **단위** | 고객 수 | 매출 금액 |
| **가중** | 모든 고객 동일 | 큰 고객 큰 무게 |
| **무엇을 봄** | 사용자 기반 축소 | 매출 손실 |

### NRR vs GRR

```
NRR = GRR + Expansion Rate
```

차이가 크면 확장으로 이탈을 가리고 있다는 뜻입니다. 두 수치를 함께 보고 *확장에 의존하는가 vs 진짜 유지가 강한가*를 판단합니다.

### Voluntary vs Involuntary

| | Voluntary | Involuntary |
|---|---|---|
| **원인** | 의도된 해지 | 결제 실패 등 |
| **처방** | 제품·가격 개선 | Dunning 강화 |
| **회수 난이도** | 어려움 | 쉬움 (재시도 최적화로 53→71% 복구 사례) |

### Churn vs Drop-off vs Bounce

세 단어 모두 *떠남*의 측정이지만 시간 단위가 다릅니다.

- **Bounce** ([ep.03 유입과 클릭](/marketing-metrics-handbook-ep-03/)): 한 세션 안에서 떠남 (초\~분)
- **Drop-off** ([ep.04 활성화와 온보딩](/marketing-metrics-handbook-ep-04/)): 퍼널 단계 간 떠남 (세션 안 또는 며칠)
- **Churn** (ep.07): 장기 구독·관계의 끝 (월·연 단위)

---

## 참고 자료

- Skok, D. *SaaS Metrics 2.0*. For Entrepreneurs.
- Reichheld, F. F. (2003). *The One Number You Need to Grow*. Harvard Business Review.
- ProfitWell(현 Paddle). *Customer churn 101: What is it, types of churn, and what to do about it*. https://www.paddle.com/resources/customer-churn
- Agrawal, N. (2015). *The SaaS Adventure*. TechCrunch. https://techcrunch.com/2015/02/01/the-saas-travel-adventure/
- Reichheld, F. *The Loyalty Effect*. Bain & Company. https://www.bain.com/insights/books/the-loyalty-effect/
- Stripe. *Involuntary churn 101: What it is, why it happens, and seven ways to reduce it*. https://stripe.com/resources/more/involuntary-churn-101-what-it-is-why-it-happens-and-seven-ways-to-reduce-it
- 나스미디어. (2024). *2024 인터넷 이용자 조사(NPR) 요약보고서*. https://www.nasmedia.co.kr/wp-content/uploads/2024/03/2024_NPR_%EC%9A%94%EC%95%BD%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf
- Sapphire Ventures. (2025). *2025 KeyBanc Capital Markets & Sapphire Ventures SaaS Survey*. https://info.sapphireventures.com/2025-keybanc-capital-markets-sapphire-ventures-saas-survey
- Recurly. *Customer churn benchmarks: How does your churn rate compare?* (웹 아카이브 2026년 5월 사본). https://web.archive.org/web/20260501000000/https://recurly.com/research/churn-rate-benchmarks/
- Snowflake Inc. (2022). *Snowflake Reports Financial Results for the Fourth Quarter and Full Year of Fiscal 2022* (Form 8-K EX-99.1). SEC EDGAR. https://www.sec.gov/Archives/edgar/data/1640147/000164014722000005/fy2022q4earnings.htm
- Datadog, Inc. *Form 10-K* (2021년 12월 31일 끝난 회계연도). SEC EDGAR. https://www.sec.gov/Archives/edgar/data/1561550/000156155022000009/ddog-20211231.htm
- Recurly. (2026). *Failed Payment Recovery: What the Data Shows*. https://recurly.com/blog/failed-payment-recovery-data-based-strategy/
- Berezovsky, O. (2026). *The SaaS Winbacks Report: Why Winbacks Signal Growth*. ChartMogul. https://chartmogul.com/reports/saas-winbacks-report/
- TheWrap. (2025). *Disney+ and Hulu Cancellation Rates Doubled Amid Jimmy Kimmel Suspension Saga*. https://www.thewrap.com/disney-plus-hulu-cancellations-jimmy-kimmel-september-2025

---

## 다음 편 예고

> [ep.08 - 수익과 단위경제](/marketing-metrics-handbook-ep-08/)

다음 편에서는 지금까지의 모든 지표가 한 곳에 모입니다. LTV와 CAC, MRR과 ARR, ARPU와 ARPPU, 그리고 *이 회사는 살아남는가*의 질문에 답하는 LTV:CAC 비율과 Payback Period까지 13개 용어를 다룹니다.
