---
title: "광고 효율 지표 - 마케팅 지표 핸드북 ep.02"
description: "ROAS, ROI, MER, iROAS처럼 같은 매출을 네 가지 방식으로 측정하는 이유를 다룹니다."
summary: "광고비를 얼마나 썼는지(ep.01)에 이어 그래서 얼마를 벌었는지를 다룹니다. ROAS와 ROI의 차이, 광고 매니저가 자기 광고만 본다는 한계, 증분 ROAS와 블렌디드 CAC가 등장한 이유까지 다룹니다. SaaS와 이커머스의 사고 차이도 함께 정리합니다."
date: 2026-05-15
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, advertising, roas, roi, mer, kpi]
draft: false
---

![](./cover.svg)

[ep.01 광고 비용 지표](/marketing-metrics-handbook-ep-01/)가 *지출의 단어들*이었다면 이번은 *회수의 단어들*이다.

같은 100만 원을 광고에 썼다. 결과 매출이 300만 원이라면 어떻게 평가할 것인가. 매체는 *ROAS 300%* 라고 말한다. 회계는 *ROI 50%* 라고 말한다. CFO는 *MER 2.4*라고 말한다. 그로스 팀은 *증분 ROAS는 180%* 라고 말한다. 같은 사실을 네 가지 다른 단어로 묘사한다.

이번 편은 그 네 가지 시선을 정렬한다.

---

## 이번 편에서 다룰 것

![시리즈 전체 5단계 퍼널 중 ep.02의 위치를 표시한 세로 스택 지도. 맨 위에 \"FOCUS - 획득 · 광고 효율\"이라는 강조 태그가 있고, 5개 단계 카드가 위에서 아래로 화살표로 이어진다. 첫 번째 획득(ep.01\~02) 카드만 주황색으로 강조되어 ROAS·ROI·MER·iROAS 지표를 담고, 이어지는 활성화(ep.03\~04), 유지(ep.05\~07), 수익(ep.08), 추천(ep.09) 카드는 회색으로 흐리게 처리되어 있다. 맨 아래에는 측정 인프라(Measurement Layer) 띠가 놓여 ep.10 실험, ep.11 트래킹, ep.12 어트리뷰션을 표시한다. ep.02가 획득 단계의 광고 효율 지표를 다룬다는 점을 강조한다.](./mmh-02-01-stage-map.svg)

ROAS, ROI, MER, iROAS, Blended CAC, Paid vs Organic, SaaS Magic Number, Payback Window, Funnel Efficiency까지 광고 효율 지표 9개를 다룹니다.

[ep.01 광고 비용 지표](/marketing-metrics-handbook-ep-01/) 비용 지표가 *광고 매니저 화면의 단어* 였다면, ep.02는 *대표·CFO·투자자가 보는 화면의 단어*입니다. 같은 데이터지만 시선이 한 단계 위로 올라옵니다.

---

## ROAS · Return on Ad Spend · 광고 수익률 {#roas}

**① 정의**

광고비 대비 직접 발생한 매출의 비율.

```
ROAS = 광고로 발생한 매출 ÷ 광고비 × 100 (%)
또는
ROAS = 광고로 발생한 매출 ÷ 광고비 (배수, ×)
```

100만 원 써서 300만 원 매출이면 ROAS 300%(3.0×)입니다.

**② 맥락**

- **회의에서**: *"이번 캠페인 ROAS 420%인데 손익분기점이 350%니까 OK입니다."* 라는 말은 손익분기 ROAS와 비교해 판단한다는 뜻입니다.
- **UI 위치**: 광고 매니저의 *전환 가치(conversion value)* 칼럼, GA4 *수익* 보고서, Shopify·카페24의 광고 채널별 매출 보고서에서 봅니다.
- **대시보드**: Meta *Purchase ROAS*, 구글 애즈 *Conv. value/cost*, Appsflyer *Ad ROAS* 칼럼에서 봅니다.

**③ 액션**

- **개발**: 매출 이벤트(purchase, subscription_start)에 *value* 파라미터가 정확히 들어가야 합니다. 환불·할인·세금을 어떻게 처리해 어떤 금액을 매출로 잡을지 정의서가 필요합니다. 정의에 따라 ROAS가 30%까지 흔들립니다.
- **디자인**: ROAS 자체는 디자인의 결과 지표지만, *광고 → 랜딩 → 결제*의 모든 화면이 누적된 결과입니다. 한 단계의 CVR이 떨어지면 ROAS도 함께 떨어집니다.
- **기획**: *손익분기 ROAS(break-even ROAS)* 를 먼저 계산해야 합니다. 마진율이 30%인 상품이면 ROAS 333%가 손익분기입니다. 그 이상이면 흑자, 미만이면 적자입니다.

**④ 사례**

- **센티**: 프리미엄 첫 결제 4,900원을 기준으로 하면 마진율 92%(서버비·결제 수수료 제외)라 손익분기 ROAS는 약 109%입니다. 그러나 평균 14.7개월 구독을 가정하면 LTV가 약 72,000원(마진 기준 66,294원)이고, 손익분기 ROAS는 약 7%까지 떨어집니다.
- **실제 사례**: 안다르는 블랙 프라이데이 기간 검색·쇼핑 캠페인의 타겟 ROAS를 평소의 절반 수준으로 낮춰 공격적으로 입찰했고, 광고비는 목표보다 18% 덜 쓰면서 평균 ROAS가 타겟 ROAS보다 53% 높게 나와 매출 목표를 7% 넘겼습니다(Think with Google, 2022). 컬리는 퍼포먼스 마케팅의 KPI를 첫 구매 고객 수로 두고 채널별 CAC와 ROAS를 함께 관리합니다(컬리 채용 공고, 2026).
- **UI 예시**

![\"광고 매니저 KPI 카드의 풍경\"이라는 제목으로 같은 캠페인의 다섯 칸을 보여주는 대시보드 모형. 위쪽에 2x2로 배치된 KPI 카드 4개가 있다. 광고비는 지난 30일 12,400,000원, 광고 매출은 어트리뷰션 매출 52,080,000원, ROAS는 녹색으로 420%(매출 ÷ 광고비 × 100), 손익분기 ROAS는 주황색으로 350%(마진율 28.6% 기준)로 표시된다. 그 아래에는 \"일별 ROAS 추이: 30일\" 꺾은선 그래프가 있고, Y축은 150%·300%·450%·600%, X축은 1일·7일·14일·21일·30일이며, 주황색 점선으로 손익분기 350% 라인이 그어져 있다. ROAS 곡선은 1일차 약 150%대에서 시작해 30일차 약 580%까지 우상향하며 손익분기선 위로 올라간다. 맨 아래 \"읽는 법\" 박스에는 ROAS 420%가 손익분기 350%보다 위라 광고 자체는 흑자, 30일 추이가 상승세라 캠페인 학습이 자리 잡는 중, 손익분기는 마진율의 역수(1 ÷ 0.286 = 3.5×), 그러나 ROAS는 어트리뷰션 매출만 본다는 설명이 적혀 있다.](./mmh-02-02-roas-dashboard.svg)

**⑤ 비고**

- **흔한 함정**: ROAS는 *광고 매니저가 자기 광고에 귀속된 매출만* 봅니다. 같은 사람이 다른 채널 광고를 먼저 보고 들어왔어도 마지막에 클릭한 광고가 매출을 다 가져갑니다. [ep.12 어트리뷰션과 도구 지도](/marketing-metrics-handbook-ep-12/) 어트리뷰션과 직결됩니다.
- **함께 보기**: [ROI](#roi), [MER](#mer), [iROAS](#iroas), [CAC](/marketing-metrics-handbook-ep-08/#cac)
- **% vs ×**: ROAS 300%와 ROAS 3.0×는 같은 뜻입니다. 업계마다 표기가 다르므로 회의를 시작할 때 단위를 확인하는 습관이 필요합니다.

---

## ROI · Return on Investment · 투자 수익률 {#roi}

**① 정의**

투자 대비 *순이익*의 비율. ROAS가 *매출* 기반이라면 ROI는 *이익* 기반.

```
ROI = (수익 - 비용) ÷ 비용 × 100 (%)
```

광고비 100만 원으로 300만 원 매출, 그중 순이익이 90만 원이면 ROI = (90 - 100) ÷ 100 = -10%입니다. *매출은 났지만 손해*라는 진단입니다.

**② 맥락**

- **회의에서**: *"ROAS는 좋은데 ROI가 마이너스예요."* 라는 말은 매출은 났지만 마진이 낮아 광고비를 못 회수하는 상황이라는 뜻입니다. 마진 구조를 다시 봐야 합니다.
- **UI 위치**: 회계 시스템, 경영진 대시보드, 투자자 보고 자료에서 봅니다. 매체는 매출만 알고 마진은 모르기 때문에 광고 매니저에서 ROI를 직접 보여주는 경우는 드뭅니다.

**③ 액션**

- **개발**: ROI 계산을 자동화하려면 *원가 데이터*가 마케팅 데이터 옆에 있어야 합니다. ERP·회계 시스템과 연동하고, 보통 데이터 웨어하우스에서 조인합니다.
- **디자인**: ROI에 직접 영향을 주는 디자인 요소는 *업셀·교차판매(upsell, cross-sell)* UI입니다. 같은 광고 비용으로 더 비싼 상품을 사게 만들면 ROI가 오릅니다.
- **기획**: ROI는 *광고만의 지표가 아닙니다*. 가격, 마진, 원가 구조에 따라 달라지므로 마케팅이 단독으로 책임지기 어려운 지표입니다.

**④ 사례**

- **센티**: 광고비 1,000만 원으로 신규 프리미엄 가입 2,200건을 얻었습니다. 첫 결제 매출은 1,078만 원, 마진은 992만 원이라 ROI = (992 - 1,000) ÷ 1,000 = -0.8%입니다. 첫 달만 보면 적자지만 LTV로 회수합니다.
- **실제 사례**: Wayfair는 2024년 매출 118억 5,100만 달러에 광고비 14억 7,200만 달러를 써서 매출이 광고비의 약 8배였지만, 매출총이익률이 30.2%에 그쳐 그해 순손실 4억 9,200만 달러를 냈습니다(Wayfair 2024년 실적 발표). 회사 전체 수치라 캠페인 ROAS와 같지는 않지만, 마진이 낮으면 광고 대비 매출이 커도 이익이 남기 어렵다는 것을 알 수 있습니다. 반대로 센티의 프리미엄 구독처럼 마진이 92%면 ROAS 150%만 돼도 ROI가 +38%입니다.

**⑤ 비고**

- **흔한 함정**: ROAS와 ROI를 같은 회의에서 섞어 쓰면 혼란스럽습니다. 단위를 분명히 구분해야 합니다.
- **함께 보기**: [ROAS](#roas), [Gross Margin](/marketing-metrics-handbook-ep-08/#gross-margin), [Contribution Margin](/marketing-metrics-handbook-ep-08/#contribution-margin)

---

## MER · Marketing Efficiency Ratio · 마케팅 효율 비율 {#mer}

**① 정의**

*전체 매출*을 *전체 마케팅 비용*으로 나눈 값. ROAS의 *블렌디드 버전*.

```
MER = 총 매출 ÷ 총 마케팅 비용
```

ROAS는 *어트리뷰션된 매출 ÷ 광고비* 라면, MER은 *모든 매출 ÷ 모든 마케팅 비용*. 어트리뷰션 문제를 우회합니다.

**② 맥락**

- **회의에서**: *"각 채널 ROAS는 3.5배인데 통합 MER은 2.1배예요. 채널 간 카니발리제이션이 있어 보입니다."* 처럼, 채널별 합산이 전체와 안 맞을 때 의심해 보는 지표입니다.
- **UI 위치**: 전사 그로스 대시보드와 CFO 보고에서 봅니다. 개별 광고 매니저에는 나오지 않습니다.

**③ 액션**

- **개발**: MER은 *외부 데이터 통합*의 결과입니다. 모든 매체 비용 + 인하우스 마케터 인건비 + 도구 비용을 한 곳에 모으는 데이터 파이프라인 작업이 필요합니다.
- **디자인**: MER 자체는 디자인의 직접 책임이 아니지만, *오가닉 트래픽(organic traffic)을 키우는 디자인*이 MER 분자를 키웁니다. SEO 최적화, 공유 가능한 콘텐츠, 입소문 유도가 여기 해당합니다.
- **기획**: MER은 *어트리뷰션 논쟁을 피할 수 있는 평화의 지표*입니다. 채널별 ROAS는 매번 분쟁이 있지만 MER은 분쟁의 여지가 적습니다.

**④ 사례**

- **센티**: 1분기 총 매출은 4억 5천만 원, 총 마케팅 비용은 1억 8천만 원으로 MER = 2.5×입니다. 채널별 ROAS 합산은 3.8×인데 MER이 2.5×인 이유는 *오가닉 매출이 광고에 잘못 귀속되었기 때문*입니다.
- **실제 사례**: 에이피알은 2025년 1\~3분기 광고선전비로 1,667억 원을 썼지만 같은 기간 매출이 4,785억 원에서 9,797억 원으로 늘어, 매출액 대비 광고비 비율이 1년 전 21%에서 17%로 낮아졌습니다(조선비즈 보도). 광고선전비 기준 MER로 바꾸면 약 4.8×에서 5.9×로 오른 셈입니다.

**⑤ 비고**

- **흔한 함정**: MER이 좋다고 모든 채널이 좋은 건 아닙니다. 한 채널이 나머지를 들어 올리는 구조일 수 있습니다.
- **함께 보기**: [ROAS](#roas), [Blended CAC](#blended-cac), [iROAS](#iroas)
- **기준선**: 흔히 MER 3.0× 이상을 건강한 D2C로, 5.0× 이상이면 효율이 높다고 봅니다. 다만 공인된 기준은 없고 산업·단계별로 다릅니다.

---

## iROAS · Incremental ROAS · 증분 광고 수익률 {#iroas}

**① 정의**

*광고를 안 봤어도 어차피 사용자가 구매했을 매출*을 빼고 측정한 ROAS.

```
iROAS = (광고를 본 그룹의 매출 - 안 본 그룹의 매출) ÷ 광고비
```

리프트 테스트(lift test) 또는 홀드아웃(holdout) 실험으로만 측정할 수 있습니다. [ep.10 실험과 통계](/marketing-metrics-handbook-ep-10/)와 직결됩니다.

**② 맥락**

- **회의에서**: *"리타기팅 광고 ROAS 800%인데 iROAS는 120%예요. 어차피 살 사람한테 보여준 거예요."* 처럼, 광고가 진짜로 매출을 *증분*시켰는지 묻는 회의입니다.
- **UI 위치**: Meta *Conversion Lift Study*, Google *Ad Lift*, 자체 홀드아웃 실험 대시보드에서 봅니다.

**③ 액션**

- **개발**: 홀드아웃 그룹을 설계할 때는 *광고를 보여주지 않는 통제군*을 무작위로 뽑아 일정 기간 광고에서 뺍니다. 노출 직전 단계에서 차단해야 정확하고, 매체와 미리 협의해 구현합니다.
- **디자인**: 디자인이 직접 영향을 주지는 않지만, *광고가 없었어도 살 사람*과 *광고를 봐야 사는 사람*의 차이를 만드는 것은 결국 크리에이티브입니다.
- **기획**: iROAS 측정은 비용이 큽니다. *광고를 안 보여준 그룹의 잠재 매출 손실*이 측정 비용입니다. 분기에 한두 번 핵심 채널에서만 합니다.

**④ 사례**

- **센티**: 카카오 비즈보드 리타기팅 ROAS는 12.0×였지만 iROAS를 측정하니 2.8×였습니다. *이미 앱을 설치한 사용자에게 한 번 더 보여준 것*이 매출의 절반 이상을 자연스럽게 가져갔다는 진단입니다.
- **실제 사례**: eBay는 브랜드 키워드 광고를 끄는 실험에서 잃은 클릭의 99.5%를 자연 검색이 바로 흡수하자 브랜드 광고를 전국에서 멈췄습니다(Blake·Nosko·Tadelis, Econometrica 2015). 우버는 약 1억 5천만 달러 광고 예산의 3분의 2를 끈 뒤에도 부정적 영향이 없었다고 전해집니다(2차 보도). Airbnb는 측정이 아니라 코로나19 대응으로 2020년 3월 퍼포먼스 마케팅을 줄였는데, 6월 직접·무료 유입이 전년 같은 달보다 늘어 전체 트래픽의 98%를 차지했고, 이후 마케팅을 브랜드 쪽으로 옮기겠다고 밝혔습니다(2020년 상장 신고서).

**⑤ 비고**

- **흔한 함정**: 리타기팅 ROAS는 항상 과대평가됩니다. 이미 구매 의향이 있는 사람에게 보여주기 때문입니다. iROAS 없이 리타기팅 예산을 늘리면 위험합니다.
- **함께 보기**: [ROAS](#roas), [Incrementality](/marketing-metrics-handbook-ep-12/#incrementality), [Holdout](/marketing-metrics-handbook-ep-10/#holdout)

---

## Blended CAC · 블렌디드 고객획득비용 {#blended-cac}

**① 정의**

*특정 채널에 귀속되지 않은* 전체 마케팅 비용을 *전체 신규 고객 수*로 나눈 값.

```
Blended CAC = 총 마케팅 비용 ÷ 신규 고객 수
```

채널별 CAC(*paid CAC*)와 대비됩니다. Blended는 오가닉까지 포함한 진짜 평균입니다.

**② 맥락**

- **회의에서**: *"Paid CAC 35,000원, Blended CAC 21,000원. 오가닉이 견인하고 있어요."* 라는 말은 오가닉 비율이 높을수록 Blended CAC가 낮아진다는 점을 짚습니다.
- **UI 위치**: 분기 KPI 보고와 투자자 자료에서 봅니다. 보통 *Paid CAC*와 *Blended CAC*를 함께 보고합니다.

**③ 액션**

- **개발**: Blended CAC 계산을 자동화하려면 *모든 채널의 사용자 유입을 한 ID 시스템에 통합*해야 합니다. 오가닉도 *referral source*로 추적합니다.
- **디자인**: Blended CAC를 낮추는 디자인으로는 *공유·추천 UI*, *SEO 친화 페이지*, *입소문 유도 기능* 등이 있습니다. [ep.09 만족과 추천](/marketing-metrics-handbook-ep-09/)의 K-factor·Viral Coefficient와 직결됩니다.
- **기획**: Paid 비중이 너무 높으면 Blended CAC가 Paid CAC에 수렴합니다. 오가닉 채널을 의도적으로 키워야 합니다.

**④ 사례**

- **센티**: Paid CAC는 24,000원, 친구 초대 CAC(인센티브 비용)는 9,000원, 오가닉 검색 CAC는 0에 가깝습니다. 신규 가입 비율을 4:3:3으로 가정하면 Blended CAC = (24,000×0.4 + 9,000×0.3 + 0×0.3) = 12,300원입니다.
- **실제 사례**: 토스뱅크는 2021년 출범 전 사전신청 페이지를 친구에게 공유하면 자신의 서비스 개시 순서가 빨라지게 했고, 사전신청자는 접수 사흘 만에 50만 명을 넘었습니다(토스 보도자료, 2021). 광고비를 더 쓰지 않고 기존 신청자의 공유로 신청자를 늘리는 구조라 Blended CAC를 낮추는 쪽으로 작용합니다.

**⑤ 비고**

- **흔한 함정**: 회사 규모가 커지면 *오가닉이 이미 광고에 흡수된 것*인지 *진짜 오가닉*인지 구분이 어려워집니다. 브랜드 광고가 검색 트래픽을 만드는 식입니다.
- **함께 보기**: [CAC](/marketing-metrics-handbook-ep-08/#cac), [Paid vs Organic](#paid-vs-organic), [MER](#mer)

---

## Paid vs Organic · 유료 대 유기 트래픽 {#paid-vs-organic}

**① 정의**

광고비를 직접 써서 데려온 트래픽(*paid*)과 자연적으로 들어온 트래픽(*organic*)의 구분.

- **Paid**: 검색 광고, 디스플레이, SNS 광고, 제휴 마케팅
- **Organic**: SEO 검색, 직접 방문, 자연 검색, 입소문, 친구 추천

**② 맥락**

- **회의에서**: *"전체 가입 중 Paid 비중이 1년 전 78%에서 52%로 떨어졌어요. 오가닉이 자랐습니다."* 라는 말은 브랜드가 성숙해진다는 신호입니다.
- **UI 위치**: GA4 *Default Channel Group*, Amplitude *Acquisition Source*, 자체 분석 대시보드의 *유입 채널* 보고서에서 봅니다.

**③ 액션**

- **개발**: UTM, referrer header, 첫 이벤트의 source 속성을 정확히 캡처해야 합니다. 이게 안 되면 Paid/Organic 구분 자체가 안 됩니다. [ep.11 트래킹과 데이터 수집](/marketing-metrics-handbook-ep-11/) 트래킹에서 자세히 다룹니다.
- **디자인**: 오가닉을 키우는 디자인으로는 *공유 가능성 높은 OG 이미지*, *공유하고 싶은 결과 화면*, *SEO 친화적 URL과 시맨틱 HTML* 등이 있습니다.
- **기획**: 두 트래픽의 *질적 차이*도 봐야 합니다. 오가닉이 일반적으로 활성화율과 LTV가 더 높습니다. *진짜 관심이 있어서 직접 찾아온 사용자*이기 때문입니다.

**④ 사례**

- **센티**: 1분기에는 Paid 78%, Organic 22%였고, 1년 뒤에는 Paid 52%, Organic 48%가 됐습니다. Organic의 60%는 친구 초대(referral), 30%는 자연 검색, 10%는 직접 방문이었습니다.
- **실제 사례**: 듀오링고는 2023년 초 기준 사용자의 약 80%를 소셜 미디어나 지인 추천 같은 오가닉 경로로 확보했다고 밝혔고, DAU 증가의 약 90%는 친구·가족·교사·동료에게 듣고 찾아온 신규 학습자에게서 나온다고 적었습니다(Duolingo 공식 블로그, 2023).

**⑤ 비고**

- **흔한 함정**: *Direct* 트래픽은 사실 *측정 실패한 트래픽* 인 경우가 많습니다. UTM이 빠진 채로 들어오면 Direct로 분류됩니다.
- **함께 보기**: [Blended CAC](#blended-cac), [Referral Rate](/marketing-metrics-handbook-ep-09/#referral-rate), [UTM](/marketing-metrics-handbook-ep-11/#utm)

---

## SaaS Magic Number · SaaS 영업 효율 지표 {#saas-magic-number}

**① 정의**

SaaS에서 *새로 확보한 ARR*을 *영업·마케팅 비용*으로 나눠 영업 효율을 보는 대표 지표입니다.

```
SaaS Magic Number = 분기 Net New ARR ÷ 직전 분기 S&M 비용
```

분자가 *매출*이 아니라 *연간 반복 매출 증가분(ARR)* 이라는 점에서 이커머스 MER과 다릅니다.

**② 맥락**

- **회의에서**: *"이번 분기 Magic Number가 0.7이에요. 건강한 수준이지만 1.0에는 못 미쳐요."* 처럼, SaaS 보드 미팅과 시리즈 B 이후 투자 협상에서 자주 나오는 지표입니다.
- **UI 위치**: SaaS 전용 BI 대시보드, 투자자 데이터 룸에서 봅니다.

**③ 액션**

- **개발**: ARR 산정 로직을 명확히 해야 합니다. 월결제·연결제·할인·환불·다운그레이드를 각각 어떻게 ARR에 반영할지 정의서가 필요합니다. 이게 흐트러지면 Magic Number도 흐트러집니다.
- **디자인**: SaaS 효율을 끌어올리는 디자인은 *셀프 서브(self-serve) 가입과 결제 흐름*입니다. 영업 개입을 줄이는 PLG(Product-Led Growth) 디자인이 여기에 해당합니다.
- **기획**: *비즈니스 모델 자체*의 지표입니다. 가격 정책, 패키지 구성, 영업 조직 구조 모두와 얽힙니다.

**④ 사례**

- **센티(B2B 확장 시나리오)**: 직전 분기 영업·마케팅 비용이 5,000만 원이고 이번 분기 Net New ARR이 6,500만 원이면 Magic Number는 1.3입니다. Scale Venture Partners는 0.7 안팎을 건강한 기준선으로 보고, 1.0 이상이면 *효율적인 성장*으로 봅니다. 여기서는 0.5 미만을 *비효율* 구간으로 잡았습니다.
- **실제 사례**: 줌은 상장 신고서 기준 영업·마케팅비 1달러가 다음 해 매출총이익 1.8달러를 만든 것으로 분석됐고, 비교한 상장 SaaS 가운데 아틀라시안 다음으로 높았습니다(Tunguz, 2019). 매출총이익 기준이라 ARR 기준 Magic Number와 계산법은 다르지만, 1.0을 크게 넘는 영업 효율의 예입니다.

**⑤ 비고**

- **흔한 함정**: SaaS 초기에는 *Burn Multiple* (현금 소진 비율)도 함께 봅니다. Magic Number가 좋아도 현금 소진이 심하면 위험합니다.
- **함께 보기**: [MRR](/marketing-metrics-handbook-ep-08/#mrr), [ARR](/marketing-metrics-handbook-ep-08/#arr), [CAC](/marketing-metrics-handbook-ep-08/#cac)

---

## Payback Window · 회수 기간 {#payback-window}

**① 정의**

광고비(또는 CAC)를 회수하는 데 걸리는 시간.

```
Payback Window = CAC ÷ 월평균 매출(또는 마진)
```

CAC 24,000원, 월평균 매출 4,900원이면 Payback = 4.9개월입니다. *5개월 만에 광고비를 회수한다*는 뜻입니다.

**② 맥락**

- **회의에서**: *"Payback Window가 14개월인데 평균 구독 유지가 9개월이라 적자예요."* 라는 말은 비용을 회수하기 전에 고객이 떠난다는 진단입니다.
- **UI 위치**: CFO 대시보드, SaaS 단위경제 보고서에서 봅니다. 보통 *마진 기준*으로 계산합니다.

**③ 액션**

- **개발**: 코호트별 누적 매출 곡선을 산출해 *N월차에 누적 매출이 CAC를 넘는가*를 시각화합니다. [ep.06 코호트와 리텐션 곡선](/marketing-metrics-handbook-ep-06/) 리텐션 곡선과 같은 도구로 그립니다.
- **디자인**: Payback을 줄이는 디자인은 *첫 결제까지의 시간 단축*을 노립니다. 가입 즉시 결제 유도, 첫 결제 할인, 무료 체험에서 자동 결제로 이어지는 UX 흐름 등이 있습니다.
- **기획**: Payback Window의 적정 길이는 산업과 수익 모델에 따라 다릅니다. SaaS는 CAC 회수가 12개월을 넘으면 수익성이 빈약해지고, 모바일 앱은 하이퍼캐주얼 D1\~D7, 부분 유료 게임 D90\~180, 구독 앱 D180\~365가 흔한 회수 기간으로 꼽힙니다.

**④ 사례**

- **센티**: CAC 24,000원, 월 4,900원 × 마진율 92% = 월 마진 4,508원이면 Payback은 5.3개월입니다. 평균 구독 유지 14.7개월이므로 회수 후 약 9.4개월의 순이익이 남습니다.
- **실제 사례**: Hims & Hers는 분기 신규 고객이 낸 누적 온라인 매출총이익이 그 고객을 모은 비용을 넘는 데 걸리는 시간을 Payback으로 정의하고, 목표를 1년 미만으로 둡니다. 2025년 4분기 주주서한에서는 이 기간이 최근 4년 동안 6\~7개월에 가까웠다고 밝혔습니다(Hims & Hers 주주서한).

**⑤ 비고**

- **흔한 함정**: Payback이 짧다고 무조건 좋은 건 아닙니다. LTV가 짧은 비즈니스(저가 일회성 구매)는 Payback이 짧을 수밖에 없습니다. *LTV ÷ Payback* 비율을 함께 봐야 합니다.
- **함께 보기**: [Payback Period](/marketing-metrics-handbook-ep-08/#payback-period), [LTV:CAC Ratio](/marketing-metrics-handbook-ep-08/#ltv-cac-ratio)

---

## Funnel Efficiency · 퍼널 효율성 {#funnel-efficiency}

**① 정의**

전체 퍼널을 통과해 최종 전환에 도달한 사용자의 비율, 또는 단계별 전환율의 곱.

```
Funnel Efficiency = 최종 전환 수 ÷ 진입 수
또는
= 단계 1 CVR × 단계 2 CVR × … × 단계 N CVR
```

5단계 퍼널에서 각 단계 CVR이 50%면 최종 Funnel Efficiency = 0.5⁵ = 3.1%. 단계가 많아질수록 급격히 떨어집니다.

**② 맥락**

- **회의에서**: *"가입 → 활성화 → 첫 결제까지 Funnel Efficiency가 1.8%예요. 같은 광고비라면 어디를 고쳐야 가장 효과가 클지 봅시다."* 처럼 *깔때기의 어느 구멍을 막을 것인가*를 정하는 회의입니다.
- **UI 위치**: GA4 *탐색 → 깔때기 탐색*, Amplitude *Funnel Analysis*, Mixpanel *Funnels*에서 봅니다.

**③ 액션**

- **개발**: 각 단계의 이벤트를 정확히 정의하고 동일 사용자 ID로 연결합니다. *동일 사용자가 한 단계를 여러 번 거치는 경우*의 카운팅 규칙도 명시해야 합니다.
- **디자인**: 가장 큰 누수가 있는 단계의 화면부터 개선합니다. *데이터의 핫스팟*을 디자인 우선순위로 삼습니다.
- **기획**: 단계 수 자체를 줄이는 것이 가장 좋은 효율화일 때가 많습니다. 단계 CVR이 80%라면 4단계를 3단계로 줄일 때 효율이 25% 오릅니다.

**④ 사례**

- **센티**: 광고 클릭 → 앱 설치 → 회원가입 → 계좌 연동 → 첫 거래 분류의 5단계를 통과하는 비율이 각각 60%, 55%, 70%, 80%, 65%면 최종 Funnel Efficiency는 약 12%입니다. 가장 약한 앱 설치 단계(55%)를 70%로 끌어올리면 약 15.3%(0.6×0.7×0.7×0.8×0.65)로 오릅니다.
- **실제 사례**: 토스는 기존 금융 서비스의 인증·입력 단계를 하나씩 뜯어보며 꼭 필요하지 않은 과정을 없앴고, 송금은 금액을 정하고 받을 사람을 고르면 '보내기' 버튼이 나타나는 흐름으로 짰습니다(토스피드, 2018). 카카오뱅크는 공동인증서와 OTP 없이 모바일로 계좌를 열게 했고, 은행업 인가 때 공개한 사업계획에서 계좌 개설에 7분이 걸린다고 밝혔습니다(카카오 서비스 소개, 아주경제 2017 보도).

**⑤ 비고**

- **함께 보기**: [Drop-off Rate](/marketing-metrics-handbook-ep-04/#drop-off-rate), [Conversion Funnel](/marketing-metrics-handbook-ep-04/#conversion-funnel), [Funnel Step](/marketing-metrics-handbook-ep-04/#funnel-step)

---

## 이번 편 한눈에 보기

| 용어 | 분자 | 분모 | 시선 |
|---|---|---|---|
| ROAS | 광고로 발생한 매출 | 광고비 | 광고 매니저 |
| ROI | 순이익 | 투자 비용 | 회계·경영진 |
| MER | 총 매출 | 총 마케팅 비용 | CFO·CMO |
| iROAS | 증분 매출 | 광고비 | 그로스 팀 |
| Blended CAC | 마케팅 비용 | 전체 신규 고객 | 단위경제 |
| SaaS Magic Number | Net New ARR | S&M 비용 | SaaS 보드·투자자 |
| Payback Window | CAC | 월 매출(마진) | CFO·투자자 |
| Funnel Efficiency | 최종 전환 | 진입 | 제품 PM |

---

## 자주 헷갈리는 쌍

### ROAS vs ROI

| | ROAS | ROI |
|---|---|---|
| **분자** | 매출 | 순이익 |
| **분모** | 광고비 | 투자 비용 |
| **마진 반영** | 없음 | 있음 |
| **누가 봄** | 마케터, 광고 매니저 | 경영진, 회계 |
| **위험** | 매출만 났지 적자일 수 있음 | 마진 구조 의존도 큼 |

### ROAS vs MER

![\"같은 매출, 두 가지 시선\"이라는 제목으로 ROAS와 MER을 위아래 두 패널로 비교하는 다이어그램. 위쪽 \"ROAS 시선: 매체 보고서\" 패널은 각 매체가 자기 광고에 귀속한 매출만 카운트하는 모습으로, Meta는 ROAS 380%(광고비 4,000,000·매출 15,200,000), Google은 ROAS 460%(광고비 3,000,000·매출 13,800,000), Kakao는 ROAS 320%(광고비 5,400,000·매출 17,280,000)의 막대로 나열된다. 단순 합산하면 광고비 12,400,000·매출 46,280,000·합산 ROAS 373%이다. 아래쪽 \"MER 시선: 회사 손익\" 패널은 매체 어트리뷰션과 무관하게 발생한 전체 매출을 큰 사각형 안에 담아, 광고 귀속 매출(Meta 15.2M·Google 13.8M·Kakao 17.3M)과 중복 어트리뷰션(−6,000,000, 동일 유저가 여러 매체를 클릭), Organic/Direct 매출(10,000,000, 검색·추천·재방문)을 함께 보여준다. 통합 손익은 마케팅 비용 12,400,000 + 도구·인건비 7,600,000 = 20,000,000, 총 매출 50,280,000, MER 2.5×이다. 맨 아래 해설은 ROAS 합산 373%와 MER 251% 사이의 격차가 어트리뷰션 중복과 오가닉 매출에서 비롯됨을 설명한다.](./mmh-02-03-roas-vs-mer.svg)

ROAS는 *광고 매니저가 자기 광고에 귀속한 매출만* 봅니다. MER은 *모든 매출 ÷ 모든 마케팅 비용*입니다. 채널이 많아질수록 ROAS 합산과 MER이 어긋납니다. 어트리뷰션 충돌의 신호입니다.

### ROAS vs iROAS

리타기팅 캠페인은 ROAS 800%, iROAS 120%처럼 6배 이상 차이가 나는 경우가 흔합니다. *광고를 안 봤어도 살 사람*이 그만큼 많기 때문입니다. 신규 획득 캠페인은 두 수치 차이가 작습니다.

### Payback Window vs LTV:CAC

Payback은 *시간*의 단위이고 LTV:CAC는 *비율*의 단위입니다. 둘은 같은 사실의 두 측면입니다.

```
Payback이 짧다 = 빠르게 회수한다
LTV:CAC가 크다 = 회수 후 많이 남는다
```

둘 다 본 후에야 단위경제 판단이 완성됩니다.

---

## 참고 자료

- Skok, D. *SaaS Metrics 2.0*. For Entrepreneurs.
- Agrawal, N. (2015). *The SaaS Adventure*. TechCrunch. https://techcrunch.com/2015/02/01/the-saas-travel-adventure/
- Chang, D. (2020). *SaaS Metrics: A History of the Magic Number*. Scale Venture Partners. https://www.scalevp.com/blog/saas-metrics-a-history-of-the-magic-number
- Blake, T., Nosko, C., & Tadelis, S. (2015). *Consumer Heterogeneity and Paid Search Effectiveness: A Large-Scale Field Experiment*. Econometrica, 83(1).
- Meta. *Lift Study*. https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lift-studies/
- Google Ads Help. *About Conversion Lift*. https://support.google.com/google-ads/answer/12003020
- Google. (2022). *2가지 세일즈 프로모션 전략으로 블프 매출을 극대화한 안다르 마케팅 사례*. Think with Google. https://business.google.com/kr/think/search-and-video/online-shopping-boom-two-promotion-strategies-to-maximize-profits/
- 컬리. (2026). *퍼포먼스 마케터 (4년 이상) 경력직 공고*. 리멤버. https://career.rememberapp.co.kr/job/posting/317788
- Wayfair. (2025). *Wayfair Announces Fourth Quarter and Full Year 2024 Results, Reports Positive Year-Over-Year Growth with Strong Profitability*. About Wayfair. https://www.aboutwayfair.com/category/company-news/wayfair-announces-fourth-quarter-and-full-year-2024-results-reports-positive-year-over-year-growth-with-strong-profitability
- 정재훤. (2025). *마케팅에 사활 건 K뷰티 신흥 강자 에이피알·달바… 아모레·생건 ‘맹추격’*. 조선비즈(Daum 뉴스). https://v.daum.net/v/20251123060205249
- Brooks, E. *Uber was swindled out of $100m in ad spend and no one is talking about it*. The Hustle. https://thehustle.co/01072021-uber-ad-spend
- Airbnb, Inc. (2020). *Form DRS/A* (Amendment No. 2 to the draft registration statement). SEC EDGAR. https://www.sec.gov/Archives/edgar/data/1559720/000095012320010484/filename1.htm
- 토스뱅크. (2021). *토스뱅크 사전신청 사흘만에 50만명 돌파* (보도자료). 토스 뉴스룸. https://toss.im/tossfeed/article/tossbank-500k
- Gustafson, E. (2023). *Meaningful metrics: How data sharpened the focus of product teams*. Duolingo Blog. https://blog.duolingo.com/growth-model-duolingo/
- Colombo, S. (2023). *How a sense of urgency leads to growth at Duolingo*. Duolingo Blog. https://blog.duolingo.com/growth-principles
- Hims & Hers Health, Inc. (2026). *Q4 FY 2025 Shareholder Letter*. https://s27.q4cdn.com/787306631/files/doc_financials/2025/q4/Hims-and-Hers_Q4-FY-2025-Shareholder-Letter_Final_SEC.pdf
- 남영철. (2018). *토스는 왜 단순함에 집착할까?* 토스피드. https://toss.im/tossfeed/article/importance-simplicity
- 카카오. *같지만 다른 은행, 카카오뱅크* (서비스 소개). https://www.kakaocorp.com/service/KakaoBank
- 임애신. (2017). *카카오뱅크, 7분만에 계좌 '뚝딱'...대출금리도 확 낮춘다*. 아주경제. https://www.ajunews.com/view/20170405133848219
- Tunguz, T. (2019). *Benchmarking Zoom's S-1: How 7 Key Metrics Stack Up*. https://tomtunguz.com/benchmarking-zoom-s-s-1-how-7-key-metrics-stack-up/

---

## 다음 편 예고

> [ep.03 - 유입과 클릭](/marketing-metrics-handbook-ep-03/)

광고비가 화면에 닿고 사용자가 서비스 안으로 넘어왔습니다. 이 첫 1분을 재는 클릭률, 전환율, 이탈, 스크롤 깊이 같은 지표까지 12개 용어를 다룹니다.
