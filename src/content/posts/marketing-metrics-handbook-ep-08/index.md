---
title: "수익과 단위경제 - 마케팅 지표 핸드북 ep.08"
description: "LTV, CAC, MRR, ARPU처럼 모든 지표가 한 곳에 모이는 단위경제의 13개 단어를 다룹니다."
summary: "광고비를 쓰고, 사용자를 데려오고, 활성화하고, 유지한 결과 회사가 살아남는가의 질문에 답하는 편입니다. LTV와 CAC의 정의와 그 비율, 월 반복 매출과 연 반복 매출, 회수 기간과 기여 마진까지 다룹니다. 시리즈에서 가장 무겁고, 모든 편이 모이는 편입니다."
date: 2026-05-18
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, ltv, cac, mrr, unit-economics, saas]
draft: false
---

![](./cover.svg)

지금까지 다룬 모든 지표가 결국 이 편에서 만난다.

광고비를 *얼마나 썼는가*([ep.01 광고 비용 지표](/marketing-metrics-handbook-ep-01/)), 그 광고로 *얼마를 벌었는가*([ep.02 광고 효율 지표](/marketing-metrics-handbook-ep-02/)), 가입자가 *얼마나 유지되는가*([ep.05 유지와 참여](/marketing-metrics-handbook-ep-05/)\~[ep.07 이탈(Churn)](/marketing-metrics-handbook-ep-07/)). 이 세 가지가 한 사용자 단위에서 만나면 *한 명을 데려오는 데 24,000원 쓰고 평균 14.7개월 유지로 72,000원을 번다* 같은 문장이 만들어진다. *단위경제(unit economics)*: 한 사용자 단위로 본 돈의 흐름이다.

이 편은 사실 *경영의 편*이다. 마케팅을 넘어 회사 전체의 건강을 평가하는 어휘다.

---

## 이번 편에서 다룰 것

![마케팅 지표 핸드북 시리즈의 5단계 퍼널 지도. 위에서부터 획득(ep.01–02), 활성화(ep.03–04), 유지(ep.05–07), 수익(ep.08), 추천(ep.09) 카드가 화살표로 연결되고, 이번 편이 속한 수익 단계가 강조 표시되어 있으며 LTV·CAC·MRR·LTV:CAC 지표가 함께 적혀 있다. 맨 아래에는 측정 인프라(MEASUREMENT LAYER) 띠로 ep.10 실험·ep.11 트래킹·ep.12 어트리뷰션이 배치되어 있다.](./mmh-08-01-stage-map.svg)

13개 용어를 다룹니다. 사용자 가치(LTV, CAC, LTV:CAC Ratio, ARPU, ARPPU), 반복 매출(MRR, ARR, MRR Growth, Net New MRR), 회수와 마진(Payback Period, Gross Margin, Contribution Margin, Quick Ratio)입니다.

이번 편에는 *시각화가 두 개* 있습니다. LTV:CAC와 MRR Bridge입니다.

---

## LTV · Lifetime Value · 생애 가치 {#ltv}

**① 정의**

한 사용자가 *서비스를 사용하는 전 기간 동안 가져올 누적 매출(또는 마진)*.

```
LTV = ARPU × 평균 유지 기간
또는
LTV = ARPU ÷ Churn Rate (월)
```

ARPU 4,900원, 월 Churn 6.8%면 LTV = 4,900 ÷ 0.068 = 72,000원입니다.

**② 맥락**

- **회의에서**: *"LTV 72,000원, CAC 24,000원, 비율 3.0배. 건강한 단위경제예요."* 라는 말처럼 LTV와 CAC는 가장 자주 묶여서 나오는 한 쌍입니다.
- **UI 위치**: SaaS 보드 자료, CFO 대시보드, 투자자 데이터 룸에서 봅니다.

**③ 액션**

- **개발**: LTV는 *과거 코호트의 누적 매출 곡선*으로도, *공식으로*도 산출합니다. 두 방식의 값이 크게 다르면 가정에 문제가 있는 것입니다.
- **디자인**: LTV에 직접 영향을 주는 디자인으로는 *업셀, 추가 결제 유도, 가족 공유, 갱신 유도*가 있습니다. 같은 사용자가 더 오래, 더 많이 결제하게 만듭니다.
- **기획**: LTV는 *마진 기준*으로 봐야 의미가 있습니다. *매출 LTV*는 부풀려진 숫자입니다.

**④ 사례**

- **센티(프리미엄)**: ARPU 4,508원(마진 기준 92%), 월 Churn 6.8%로 LTV = 4,508 ÷ 0.068 = 66,294원입니다.
- **실제 사례**: 넷플릭스는 2012년부터 가입자 획득 비용과 해지율을 공개하지 않아 LTV를 밖에서 계산하기 어렵습니다(2011년 1월 주주서한). 추정으로 보면 넷플릭스 $300대, 디즈니플러스 $130대, 한국 OTT $50\~80처럼 콘텐츠 투자 규모에 따라 LTV가 갈립니다.

**⑤ 비고**

- **흔한 함정**: *공식 LTV*는 *현재 Churn이 유지된다는 가정*에 기반합니다. Churn이 변하면 LTV도 변합니다. 가정을 명시해야 합니다.
- **함께 보기**: [CAC](#cac), [LTV:CAC Ratio](#ltv-cac-ratio), [ARPU](#arpu)

---

## CAC · Customer Acquisition Cost · 고객 획득 비용 {#cac}

**① 정의**

*한 명의 신규 고객*을 데려오는 데 든 비용. 광고비뿐 아니라 *마케팅·영업의 모든 비용* 포함.

```
CAC = (광고비 + 마케팅 인건비 + 도구·외주 + 제휴 비용) ÷ 신규 고객 수
```

CPA가 *광고비만* 본다면 CAC는 *전체 비용*을 봅니다. 분모도 *신규 고객*(매출 발생 사용자)이라는 점이 차이입니다.

**② 맥락**

- **회의에서**: *"이번 분기 CAC 24,000원. 작년 18,000원에서 33% 상승. 광고 단가 인상이 주 원인."* 처럼, CAC는 시간에 따른 변화를 추적합니다.

**③ 액션**

- **개발**: CAC 계산을 자동화하려면 *모든 비용 데이터*가 *고객 수 데이터* 옆에 있어야 합니다. 데이터 웨어하우스에서 인사 시스템·광고 매니저·자체 DB를 조인합니다.
- **기획**: CAC를 *낮추는 것*만 목표로 하면 위험합니다. CAC가 낮은 채널은 *질도 낮을 수 있습니다*. LTV:CAC 비율로 봐야 합니다.

**④ 사례**

- **센티**: Paid CAC는 24,000원, Blended CAC는 12,300원입니다. Blended가 낮은 이유는 *친구 초대와 자연 검색* 비중 때문이고, 신규 가입자의 30%가 친구 초대 경로로 들어옵니다.

**⑤ 비고**

- **함께 보기**: [LTV](#ltv), [LTV:CAC Ratio](#ltv-cac-ratio), [Blended CAC](/marketing-metrics-handbook-ep-02/#blended-cac)

---

## LTV:CAC Ratio · 생애가치 대비 획득비용 {#ltv-cac-ratio}

**① 정의**

LTV를 CAC로 나눈 비율. 단위경제의 *결론 한 줄*.

```
LTV:CAC = LTV ÷ CAC
```

해석:
- **< 1.0**: 적자입니다. 한 명 데려올 때마다 손실이 납니다.
- **1.0 \~ 3.0**: 회수는 가능하지만 효율이 낮습니다.
- **3.0 \~ 5.0**: 건강한 SaaS입니다.
- **> 5.0**: 효율적입니다. 또는 광고에 *덜 쓰고 있는* 신호라 광고비를 더 써도 됩니다.

**② 맥락**

- **회의에서**: *"비율 3.0배 유지. 광고비 더 써도 됩니다."* 처럼, 비율은 광고 예산 증액의 근거가 됩니다.

**③ 액션**

- **개발**: LTV와 CAC를 정확히 산출하면 비율은 자동으로 나옵니다. 다만 *마진 기준 LTV*와 *전체 비용 CAC*의 정합성이 핵심입니다.
- **기획**: 산업·단계별 적정 비율이 다릅니다. *시드·시리즈 A*는 비율보다 *성장*이 우선이라 1.0\~2.0도 허용하고, *성장 단계*는 3.0+, *성숙 단계*는 5.0+를 봅니다.

**④ 사례**

- **센티**: LTV 66,294원, CAC 24,000원으로 비율은 2.76배입니다. 3.0 미만이지만 *신규 사용자의 LTV 곡선이 12개월 이후에도 살아 있는* 점을 감안하면 양호합니다.
- **실제 사례**: 줌은 상장 신고서 기준 영업·마케팅비 1달러가 다음 해 매출총이익 1.8달러를 낳아, 고객 획득 비용을 7개월 안에 회수한 것으로 분석됐습니다(Tunguz, 2019). 센티도 Blended CAC(12,300원) 기준으로는 비율이 약 5.4배입니다.
- **시각화**

![한 사용자의 누적 매출을 시간축으로 그린 선그래프. 세로축은 −24,000원부터 +80,000원까지, 가로축은 M0부터 M15까지의 월. 0원 라인 아래는 손실 영역, 위는 순이익 영역으로 색이 구분된다. CAC −24,000원을 출발점(점선)으로 시작해 누적 매출 곡선이 매월 ARPU만큼 우상향하며, 약 5.3개월(Payback) 지점에서 0원 라인을 넘어 손실을 회수한다. 평균 유지 14.7개월 시점에서 누적 마진은 LTV 약 66,000원, CAC를 뺀 순이익은 약 +42,000원에 도달한다. 하단 결론: LTV ÷ CAC = 66,000 ÷ 24,000 = 2.76배, Payback 5.3개월 이후 약 9.4개월의 순이익 기간이 남으며, 건강한 범위에 가깝고 광고 단가가 올라도 3.0배 이상 유지가 목표라는 평가.](./mmh-08-02-ltv-cac.svg)

**⑤ 비고**

- **흔한 함정**: 비율만 보면 *절대 규모*가 안 보입니다. *3배 × 100명*과 *3배 × 100만 명*은 다른 회사입니다.
- **함께 보기**: [LTV](#ltv), [CAC](#cac), [Payback Period](#payback-period)

---

## ARPU · Average Revenue Per User · 사용자당 평균 매출 {#arpu}

**① 정의**

기간 안에 *활성 사용자 1명당 평균 매출*. 무료 사용자도 분모에 포함.

```
ARPU = 총 매출 ÷ 활성 사용자 수
```

월 매출 1억, MAU 50만이면 월 ARPU = 200원입니다.

**② 맥락**

- **회의에서**: *"ARPU 200원에서 280원으로 40% 상승. 광고 매출과 프리미엄 비중 증가 둘 다 기여."* 라는 말은 매출 다각화의 결과를 보여줍니다.

**③ 액션**

- **개발**: ARPU를 계산할 때 광고 매출, 구독 매출, 인앱 결제, 환불 가운데 *어떤 매출을 포함하는지* 명시합니다.
- **기획**: ARPU는 *제품 단위 가격 × 구매 빈도 × 구매율*의 곱입니다. 어느 요소를 끌어올릴지가 전략입니다.

**⑤ 비고**

- **함께 보기**: [ARPPU](#arppu), [LTV](#ltv), [MRR](#mrr)

---

## ARPPU · Average Revenue Per Paying User · 결제 사용자당 평균 매출 {#arppu}

**① 정의**

*결제한 사용자*만 분모로 한 ARPU. 무료 사용자 제외.

```
ARPPU = 총 매출 ÷ 결제 사용자 수
```

**② 맥락**

- **회의에서**: *"ARPU 280원, ARPPU 4,900원. 결제 전환율 5.7%."* 처럼, 두 수치의 비율이 결제 전환율입니다.

**③ 액션**

- **기획**: 프리미엄 모델은 ARPPU가 핵심입니다. 게임 업계에서는 *돌고래·고래(dolphin, whale) 사용자*의 ARPPU 분포가 매출을 좌우합니다.

**④ 사례**

- **센티**: ARPU 280원, ARPPU 4,900원으로 결제 전환율은 5.7%입니다. 가족 플랜을 도입한 뒤 ARPPU가 7,200원으로 올랐습니다(가족 1팀당 평균 1.5인 결제).

**⑤ 비고**

- **함께 보기**: [ARPU](#arpu)

---

## MRR · Monthly Recurring Revenue · 월 반복 매출 {#mrr}

**① 정의**

*매월 반복적으로 발생하는* 매출. SaaS와 구독 비즈니스의 핵심 지표.

```
MRR = 월간 구독 사용자 수 × 평균 월 결제액
연간 결제는 12로 나눠 월 환산.
```

**② 맥락**

- **회의에서**: *"MRR 4억 2천만, 전월 대비 6.2% 성장."* 처럼, MRR은 매월 가장 중요한 단일 숫자입니다.

**③ 액션**

- **개발**: MRR은 *시점 스냅샷*으로, 매월 말일 기준입니다. 연간 결제는 12등분, 분기 결제는 3등분합니다.
- **기획**: MRR을 늘리는 세 가지(New, Expansion, Reactivation)와 줄이는 두 가지(Churn, Contraction)를 합한 값이 *Net New MRR*입니다.

**④ 사례**

- **센티**: MRR은 1억 8천만 원입니다. 신규 1,200만, 확장 600만, 부활 200만, 이탈 -800만, 축소 -200만으로 Net New MRR은 +1,000만입니다.
- **시각화**

![한 달 MRR 변동을 보여주는 폭포(워터폴) 차트. 세로축은 1.8억부터 2.0억까지. 왼쪽 시작 MRR 막대 1.8억(전월말)에서 출발해, 증가 항목 New +1,200만(신규 가입), Expansion +600만(기존 확장), Reactivation +200만(부활)이 차례로 쌓이고, 감소 항목 Churn −800만(이탈), Contraction −200만(축소)이 빠진 뒤, 오른쪽 종료 MRR 막대 1.9억(이번달말)에 도달한다. 하단 결론: Net New MRR = (1,200+600+200) − (800+200) = +1,000만원, Quick Ratio = (1,200+600) ÷ (800+200) = 1.8, MoM Growth = 1,000 ÷ 18,000 = 5.6%, Gross Revenue Churn 5.6%·Expansion 3.3%로 Net Revenue Churn 2.3%, NRR은 100% 부근에서 안정.](./mmh-08-03-mrr-bridge.svg)

**⑤ 비고**

- **함께 보기**: [ARR](#arr), [Net New MRR](#net-new-mrr), [MRR Growth](#mrr-growth)

---

## ARR · Annual Recurring Revenue · 연 반복 매출 {#arr}

**① 정의**

MRR의 연 환산. 또는 *연간 결제 기준 반복 매출*.

```
ARR = MRR × 12
```

**② 맥락**

- **회의에서**: *"ARR 50억 돌파."* 처럼, ARR은 분기 보고와 시리즈 B 이후 투자 라운드에 단골로 나옵니다.

**③ 액션**

- **기획**: 이사회와 투자자는 ARR을, 운영 팀은 MRR을 봅니다. 같은 데이터의 두 단위입니다.

**⑤ 비고**

- **함께 보기**: [MRR](#mrr)
- **벤치마크**: 시리즈 A 진입 ARR 약 10억, 시리즈 B 약 30\~50억, 시리즈 C 100억+으로 추정합니다(국내 기준). 해외에서도 기준이 넓어서, 와이콤비네이터의 애런 해리스는 ARR 20만 달러인 회사도 900만 달러인 회사도 시리즈 A를 받았다고 말했습니다(TechCrunch 인터뷰, 2020).

---

## Payback Period · 회수 기간 {#payback-period}

**① 정의**

CAC를 *몇 개월 만에 회수* 하는가.

```
Payback Period = CAC ÷ (ARPU × 마진율)
```

월 ARPU 4,900원, 마진율 92%, CAC 24,000원이면 Payback = 24,000 ÷ (4,900 × 0.92) = 5.3개월입니다.

[ep.02 광고 효율 지표](/marketing-metrics-handbook-ep-02/)의 *Payback Window*와 같은 개념입니다. 회사·문맥에 따라 두 단어를 섞어 부릅니다.

**② 맥락**

- **회의에서**: *"Payback Period 5.3개월. 평균 구독 유지 14.7개월의 36%."* 라는 말은 회수 후 *순이익 기간이 얼마나 남는가*를 진단합니다.

**③ 액션**

- **기획**: 산업별 적정 Payback은 *B2B SaaS 12개월 이내*가 흔히 제시되는 기준입니다(David Skok). *B2C 구독 6개월 이내*, *이커머스 첫 구매 시점에 회수*는 이 글의 추정이고, 모바일 앱 장르별로 흔한 회수 기간은 [ep.02 광고 효율 지표](/marketing-metrics-handbook-ep-02/#payback-window)에서 다룹니다.

**④ 사례**

- **센티**: Payback은 5.3개월이고 평균 유지가 14.7개월이라 약 9개월의 순이익 기간이 남습니다. 양호한 수준입니다.

**⑤ 비고**

- **함께 보기**: [Payback Window](/marketing-metrics-handbook-ep-02/#payback-window), [LTV:CAC Ratio](#ltv-cac-ratio)

---

## Gross Margin · 총이익률 {#gross-margin}

**① 정의**

매출에서 *직접 원가(COGS, Cost of Goods Sold)* 를 뺀 비율.

```
Gross Margin = (매출 - COGS) ÷ 매출 × 100 (%)
```

SaaS의 COGS는 보통 *서버비, 결제 수수료, CS 인건비*입니다. 이커머스의 COGS는 *상품 매입가, 물류, 배송*입니다.

**② 맥락**

- **회의에서**: *"Gross Margin 87%예요. 일반 SaaS 기준 양호."* 처럼, Gross Margin은 단위경제의 출발점입니다.

**③ 액션**

- **기획**: Gross Margin이 낮으면 LTV가 부풀려진 거짓 매출이 됩니다. *마진 기준 LTV*와 *매출 LTV*의 격차가 커집니다.

**⑤ 비고**

- **벤치마크**: SaaS 70\~90%, 이커머스 30\~50%, 미디어 40\~60% 수준입니다.

---

## Contribution Margin · 기여 마진 {#contribution-margin}

**① 정의**

매출에서 *변동비(variable cost)* 만 뺀 마진. 고정비는 제외.

```
Contribution Margin = (매출 - 변동비) ÷ 매출 × 100 (%)
```

각 사용자가 *얼마나 회사 운영에 기여하는가*의 단위입니다.

**② 맥락**

- **회의에서**: *"Contribution Margin 78%예요. 광고비를 더 써도 단위경제는 양호."* 처럼, 광고비 증액의 한계를 판단합니다.

**⑤ 비고**

- **함께 보기**: [Gross Margin](#gross-margin)

---

## Quick Ratio · 빠른 비율 (SaaS) {#quick-ratio}

**① 정의**

SaaS 성장의 *질*을 보는 비율. 신규+확장 매출이 *이탈+축소 매출의 몇 배인가*.

```
Quick Ratio = (New MRR + Expansion MRR) ÷ (Churned MRR + Contraction MRR)
```

Quick Ratio가 4.0을 넘으면 좋고, 1.0이면 보합, 1.0 미만이면 매출이 줄고 있다는 뜻입니다.

**② 맥락**

- **회의에서**: *"Quick Ratio 3.8이에요. 1,000만 잃으면 3,800만 들어옴."* 처럼, Quick Ratio는 성장 속도의 *질*을 봅니다.

**④ 사례**

- **센티**: New 1,200만 + Expansion 600만 = 1,800만, Churned 800만 + Contraction 200만 = 1,000만으로 Quick Ratio는 1.8입니다. 보합과 좋은 수준 사이입니다.

**⑤ 비고**

- **함께 보기**: [MRR](#mrr), [NRR](/marketing-metrics-handbook-ep-07/#nrr)
- **벤치마크**: Quick Ratio 4 이상은 이 지표를 만든 Mamoon Hamid가 투자 기준으로 제시한 값이라, 초기(시리즈 A 무렵) SaaS의 목표로 자주 제시됩니다. 성숙하면 3.0 근처만 유지해도 건강한 성장으로 봅니다(Stripe).

---

## MRR Growth · MRR 성장률 {#mrr-growth}

**① 정의**

이전 기간 대비 MRR이 *얼마나 성장했는가*의 비율.

```
MoM MRR Growth = (이번 달 MRR - 직전 달 MRR) ÷ 직전 달 MRR × 100 (%)
YoY MRR Growth = (이번 달 MRR - 12개월 전 MRR) ÷ 12개월 전 MRR × 100 (%)
```

**② 맥락**

- **회의에서**: *"이번 분기 MoM MRR Growth 평균 6.2%, YoY 92%."* 처럼, 성장을 단일 숫자로 보여줍니다.

**⑤ 비고**

- **벤치마크**: 초기(시드 이후·시리즈 A 이전) SaaS는 MoM 15\~20%가 목표로 꼽힙니다(Tunguz).

---

## Net New MRR · 순 신규 MRR {#net-new-mrr}

**① 정의**

이번 달 *늘어난 MRR에서 줄어든 MRR을 뺀 순증가분*.

```
Net New MRR = (New + Expansion + Reactivation) - (Churn + Contraction)
```

MRR Bridge의 *결론 숫자*입니다.

**② 맥락**

- **회의에서**: *"Net New MRR +1,000만. 전월 +1,400만에서 둔화."* 처럼, Net New MRR은 성장 모멘텀의 단일 신호입니다.

**⑤ 비고**

- **함께 보기**: [MRR](#mrr), [Quick Ratio](#quick-ratio)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 좋은 값 (참고) |
|---|---|---|
| LTV | 사용자 평생 매출 | (마진 기준 본 후 LTV:CAC로 평가) |
| CAC | 신규 고객 1명 비용 | (LTV:CAC로 평가) |
| LTV:CAC Ratio | 비율 | 3.0\~5.0 건강 |
| ARPU | 활성 사용자당 매출 | - |
| ARPPU | 결제 사용자당 매출 | - |
| MRR | 월 반복 매출 | - |
| ARR | 연 반복 매출 (MRR×12) | - |
| Payback Period | CAC 회수 기간 | B2B 12개월 이내, B2C 6개월 이내 |
| Gross Margin | 매출-COGS / 매출 | SaaS 70\~90% |
| Contribution Margin | 매출-변동비 / 매출 | - |
| Quick Ratio | 성장 ÷ 손실 | 4.0+ 좋음 |
| MRR Growth | MRR 성장률 | 초기 MoM 15\~20%(Tunguz) |
| Net New MRR | 순증가 MRR | - |

---

## 자주 헷갈리는 쌍

### LTV vs ARPU

| | LTV | ARPU |
|---|---|---|
| **기간** | 사용자 전 생애 | 한 기간 (월·연) |
| **단위** | 사용자당 누적 | 사용자당 평균 |
| **관계** | LTV = ARPU × 평균 유지 기간 | |

### CAC vs CPA

| | CAC | CPA |
|---|---|---|
| **비용** | 마케팅 전체 | 광고비만 |
| **분모** | 신규 고객 | 액션 1건 |
| **상세** | ep.08 | [ep.01](/marketing-metrics-handbook-ep-01/#cpa) |

### MRR vs ARR

같은 데이터의 두 단위입니다. *운영팀은 MRR, 이사회는 ARR*을 봅니다.

### Gross Margin vs Contribution Margin

| | Gross Margin | Contribution Margin |
|---|---|---|
| **공제** | COGS만 | 모든 변동비 |
| **남는 것** | 운영비·마케팅 부담 가능 비율 | 사용자당 회사 기여 비율 |

---

## 참고 자료

- Skok, D. *SaaS Metrics 2.0*. For Entrepreneurs.
- Agrawal, N. (2015). *The SaaS Adventure*. TechCrunch. https://techcrunch.com/2015/02/01/the-saas-travel-adventure/
- Bessemer Venture Partners. *State of the Cloud Reports*.
- Andreessen Horowitz. *Introducing a16z Growth's Guide to Growth Metrics* (2022). https://a16z.com/introducing-a16z-growths-guide-to-growth-metrics/
- Kutcher, E., Nottebohm, O., & Sprague, K. (2014). *Grow Fast or Die Slow*. McKinsey & Company.
- Reichheld, F. F. (1996). *The Loyalty Effect*. Harvard Business School Press.
- Netflix. (2011). *Letter to Shareholders* (2011년 1월). SEC EDGAR. https://www.sec.gov/Archives/edgar/data/1065280/000119312511014840/dex991.htm
- Loizos, C. (2020). *YC just published a 70-page Series A guide so founders don't tank their own prospects*. TechCrunch. https://techcrunch.com/2020/02/26/yc-just-published-a-70-page-series-a-guide-so-founders-dont-tank-their-own-prospects
- Stripe. (2026). *SaaS Quick Ratio Explained*. https://stripe.com/resources/more/the-saas-quick-ratio
- Tunguz, T. (2019). *Benchmarking Zoom's S-1: How 7 Key Metrics Stack Up*. https://tomtunguz.com/benchmarking-zoom-s-s-1-how-7-key-metrics-stack-up/
- Tunguz, T. (2014). *How Fast Must a SaaS Startup Grow to Raise a Series A?* https://tomtunguz.com/mrr-growth/

---

## 다음 편 예고

> [ep.09 - 만족과 추천](/marketing-metrics-handbook-ep-09/)

만족한 사용자가 *다른 사람을 데려오면* 단위경제가 한 번 더 좋아집니다. NPS, CSAT, K-factor, Viral Coefficient. 10개 용어로 추천과 만족의 측정을 다룹니다.
