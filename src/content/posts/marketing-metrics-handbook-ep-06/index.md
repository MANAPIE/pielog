---
title: "코호트와 리텐션 곡선 - 마케팅 지표 핸드북 ep.06"
description: "Retention Curve, Cohort, N-day Retention, Power User Curve처럼 시간이 지나면서 사용자가 얼마나 남는지 재는 지표를 다룹니다."
summary: "DAU와 MAU가 현재 시점의 사진이라면, 리텐션은 시간을 따라 사용자가 얼마나 남는지의 영상입니다. 같은 날 가입한 사람을 묶어 따라가는 코호트, 그 코호트의 잔존을 그린 리텐션 곡선, 그리고 그 곡선이 평탄해지는 모양에서 PMF를 읽는 법까지 다룹니다. 10개 용어를 정리합니다."
date: 2026-05-17
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, retention, cohort, pmf, growth]
draft: false
---

![](./cover.svg)

DAU가 100K였다. 한 달 뒤에도 100K다.

같은 100K라도 한 달 사이에 *떠난 사람과 새로 들어온 사람*이 다르다. 같은 숫자 뒤에 두 가지 회사가 있을 수 있다: *떠나지 않는 사용자가 쌓이는 회사*와 *광고비로 떠난 자리를 메우는 회사*. 이 둘을 가르는 단어들이 이번 편의 주제다.

코호트와 리텐션은 *시간을 따라 같은 사람을 따라가는 기술*이다. 가장 정직한 거울이다.

---

## 이번 편에서 다룰 것

![마케팅 퍼널 5단계를 세로로 쌓은 지도 다이어그램. 위에 'FOCUS - 유지 · 코호트와 리텐션 곡선' 표시. 위에서 아래로 획득(ep.01–02), 활성화(ep.03–04), 유지(ep.05–07), 수익(ep.08), 추천(ep.09) 순서로 화살표로 연결되며, 세 번째 유지 단계가 강조되어 있고 'Cohort · Retention Curve · L28' 지표가 표기됨. 맨 아래에는 측정 인프라(MEASUREMENT LAYER) 띠로 ep.10 실험, ep.11 트래킹, ep.12 어트리뷰션이 놓임. 이번 편 ep.06이 유지 단계에 속함을 보여줌.](./mmh-06-01-stage-map.svg)

10개 용어를 다룹니다. 시간 곡선의 측정(Retention Curve, N-day Retention, Rolling Retention), 사용자 묶음의 분석(Cohort Analysis, Power User Curve, L7, L28), 사용자 상태의 라벨(New User, Returning User, Resurrected User)입니다.

이 편은 *그래프*의 편입니다. 리텐션 곡선의 모양을 읽는 능력이 PM·디자이너의 핵심 역량 중 하나가 되었습니다.

---

## Retention Curve · 리텐션 곡선 {#retention-curve}

**① 정의**

같은 날 가입한 사용자 집단의 *시간 경과에 따른 잔존율 곡선*. X축은 가입 이후 경과 시간(일·주·월), Y축은 잔존율(%).

```
Retention(N) = N일째에 활성인 사용자 수 ÷ 가입 사용자 수 × 100 (%)
```

가입자 1,000명 중 D7에 380명이 다시 들어왔다면 D7 Retention은 38%입니다.

**② 맥락**

- **회의에서**: *"신규 코호트 곡선이 D14 이후 평탄해졌어요. PMF 신호인 것 같습니다."* 라는 말처럼 곡선의 *모양*이 데이터의 핵심입니다.
- **UI 위치**: Amplitude, Mixpanel의 *Retention* 보고서, 자체 BI의 코호트 차트에서 봅니다.

**③ 액션**

- **개발**: 코호트별 *N일째 활성 여부*를 행으로 가진 데이터가 필요합니다. 사용자 ID, 가입일, 활성일을 조합하고, SQL로는 `DATEDIFF(active_date, signup_date)` 그룹별로 셉니다.
- **디자인**: 리텐션 곡선의 *세 구간*마다 다른 디자인 개입이 필요합니다. D0\~D3에는 활성화 디자인, D3\~D14에는 습관 형성, D14\~D90에는 가치 강화·재발견이 맞습니다. 같은 곡선이라도 어느 구간이 약한지에 따라 처방이 다릅니다.
- **기획**: *곡선이 평탄해지는 높이(점근선, asymptote)* 가 가장 중요합니다. 평탄한 라인이 *바닥에 가까우면* 거의 다 떠나는 제품이고, *바닥에서 높이 떨어진 위치*면 PMF가 있는 제품입니다.

**④ 사례**

- **센티**: D1 64%, D7 41%, D14 35%, D30 32%, D60 30%, D90 29%로 D30 이후 평탄해져 30% 수준에서 안정됐습니다. *가입자의 30%가 영구 사용자*라는 의미로, 가계부 앱으로는 양호합니다.
- **실제 사례**: 페이스북의 초기 *10일 내 친구 7명 추가* 가설은 *D7\~D14 곡선의 평탄화 위치*를 끌어올리는 데 결정적이었습니다. 센티의 곡선이 30% 수준에서 평탄해진 것도 *카드 자동 분류*가 매달 앱을 다시 열 이유를 만들었기 때문입니다.
- **시각화**

![리텐션 곡선의 세 가지 모양을 비교한 꺾은선그래프. Y축은 잔존율 0\~100%, X축은 가입 후 경과 시간 D0·D1·D7·D14·D30·D60·D90. 세 곡선이 모두 D0 100%에서 시작함. PMF가 있는 곡선(실선)은 100→64→41→35→32→30→29%로 D30 이후 30% 수준에서 평탄해지며 '평탄화 30%: PMF 신호'로 표시됨. 개선된 곡선은 100→72→55→48→45→43→42%로 평탄화 위치가 42%로 더 높게 올라감(온보딩 개선 후). PMF 없는 곡선(점선)은 100→55→25→12→5→2→1%로 0에 가깝게 수렴해 광고비로만 유지됨. 곡선이 떨어지는 속도가 아니라 어디에서 멈추는가, 즉 절대값이 아니라 모양을 읽는 것이 핵심임을 보여줌.](./mmh-06-02-retention-curve.svg)

**⑤ 비고**

- **흔한 함정**: D1만 보고 좋다고 판단하면 위험합니다. *떨어지는 속도*가 아니라 *어디서 평탄해지는가*가 PMF의 신호입니다.
- **함께 보기**: [N-day Retention](#n-day-retention), [Power User Curve](#power-user-curve), [Churn Rate](/marketing-metrics-handbook-ep-07/#churn-rate)

---

## N-day Retention · N일 잔존율 {#n-day-retention}

**① 정의**

가입 후 *정확히 N일째*에 활성인 사용자의 비율.

```
N-day Retention = 가입 후 N일째에 활성인 사용자 수 ÷ 가입 사용자 수
```

D1, D7, D14, D30, D90 등으로 표기합니다. 리텐션 곡선의 *특정 점*입니다.

**② 맥락**

- **회의에서**: *"D7이 38%, D30이 21%예요. 모바일 컨슈머 앱으로는 평균 수준."* 처럼, 단일 숫자로 빠르게 비교할 때 N-day Retention을 봅니다.

**③ 액션**

- **개발**: *정확히 N일째*의 의미를 정의서에 명시합니다. *그 날 한 번이라도 활성*인지, *그 시각 정확히 활성*인지 정하고, 보통 *날짜 단위로 한 번이라도 활성*으로 정의합니다.
- **디자인**: D1, D7, D30 각각의 잔존을 끌어올리는 디자인이 다릅니다. D1은 *온보딩 다음 날 알림*, D7은 *주간 요약*, D30은 *월간 인사이트*로 끌어올립니다.
- **기획**: *어느 D를 KPI로 삼을지*가 첫 결정입니다. 사용 주기가 일 단위면 D1·D7, 주 단위면 W1·W4, 월 단위면 M1·M3을 봅니다.

**④ 사례**

- **센티**: D1 64%, D7 41%, D30 32%입니다. 금융 앱 업계 D1이 12.5%(2025년 상반기, Adjust)인 것에 비하면 크게 양호합니다.
- **실제 사례**: 모바일 게임은 중앙값이 D1 22% 안팎, D7 4% 미만, D30 1% 미만이고, 상위 10%도 D1 40%·D7 11\~12% 수준입니다(GameAnalytics 2026 벤치마크, 2025년 데이터). Pendo 집계에서 소프트웨어 제품의 1개월 사용자 잔존은 평균 39%, 상위 10%는 그 1.7배입니다.

**⑤ 비고**

- **함께 보기**: [Retention Curve](#retention-curve), [Rolling Retention](#rolling-retention)

---

## Rolling Retention · 롤링 잔존율 {#rolling-retention}

**① 정의**

가입 후 *N일 또는 그 이후 어느 시점*에 활성인 사용자의 비율.

```
Rolling Retention(N) = N일째 이후 어느 시점에라도 활성인 사용자 수 ÷ 가입 사용자 수
```

N-day Retention보다 *너그러운* 측정입니다. 사용자가 *N일에 정확히 들어오지 않아도* 그 이후 어느 시점에라도 들어오면 카운트합니다.

**② 맥락**

- **회의에서**: *"D7 Retention 38%, D7 Rolling Retention 52%예요. 14%p 차이가 가끔씩 들어오는 사용자예요."* 라는 말처럼 두 정의의 격차 자체가 정보입니다.

**③ 액션**

- **개발**: Rolling은 *N일 이후 last_active_date >= N*의 조건입니다. 사용자의 마지막 활성 날짜를 빠르게 조회할 수 있는 컬럼이 필요합니다.
- **디자인**: Rolling Retention은 *간헐적 사용*이 자연스러운 제품에서 N-day보다 의미가 있습니다. 여행, 항공, 부동산, 헬스케어 등이 있습니다.
- **기획**: 일반적으로는 *N-day Retention이 기본*이고, Rolling은 사용 주기가 긴 제품에서 보조 지표로 봅니다.

**④ 사례**

- **센티**: D7 Retention은 41%, D7 Rolling은 58%였습니다. 가계부는 *바쁠 때 며칠 안 들어왔다가 카드값 시점에 다시 들어오는* 패턴이 흔해서 Rolling이 더 호의적으로 나옵니다.

**⑤ 비고**

- **흔한 함정**: Rolling Retention만 보면 *실제 활성도*가 부풀려져 보입니다. 두 정의를 같이 봐야 합니다.
- **함께 보기**: [N-day Retention](#n-day-retention)

---

## Cohort Analysis · 코호트 분석 {#cohort-analysis}

**① 정의**

*같은 특성으로 묶인 사용자 집단(cohort)* 을 시간에 따라 추적하는 분석. 가장 흔한 코호트는 *가입 주차*.

표 형태로 시각화합니다. 행이 코호트(가입 주차), 열이 경과 시간(W0, W1, W2, ...), 셀이 잔존율입니다.

**② 맥락**

- **회의에서**: *"이번 분기 가입 코호트가 직전 분기보다 D7에서 6%p 개선됐어요. 온보딩 변경 효과로 보입니다."* 처럼, 코호트 분석은 시간에 따른 *제품 변화의 효과*를 보는 가장 강한 도구입니다.

**③ 액션**

- **개발**: 코호트 분석 쿼리는 *가입 주차 × 경과 시간*의 2차원입니다. SQL로는 가입 주차로 한 번, 경과 주차로 한 번 group by를 합니다. 데이터 양이 많으면 마테리얼라이즈드 뷰(materialized view)를 권장합니다.
- **디자인**: 코호트 분석 결과를 *읽기 쉬운 표*로 시각화하는 것도 디자인의 영역입니다. 히트맵 형태가 표준입니다.
- **기획**: *제품 변경 전후 코호트 비교*가 핵심입니다. 변경 시점 표시(annotation)를 코호트 표에 함께 넣습니다.

**④ 사례**

- **센티**: 2025년 4분기 코호트와 2026년 1분기 코호트를 비교하니 D7은 38%에서 44%로, D30은 28%에서 34%로 올랐습니다. 1분기 초 *카카오 로그인 도입과 첫 분류 자동 안내*의 효과입니다.
- **실제 사례**: 페이스북 성장팀은 신규·이탈·복귀 사용자를 나눠 보는 성장 회계로, 이탈과 복귀 규모가 신규 가입보다 훨씬 크다는 것을 발견했습니다(Naomi Gleit 회고). 코호트를 나눠 보면 신규 숫자만 볼 때와 다른 결정이 나옵니다.
- **시각화**

![가입 주차별 잔존율을 보여주는 코호트 분석 히트맵 표(8주 분석). 행은 가입 주차, 열은 가입 후 경과 주차(W0\~W8), 셀은 그 시점에 활성인 비율이며 셀이 진할수록 잔존율이 높음. 2026 W14 코호트는 100·52·38·32·28·27·26·25·25, W15 코호트는 100·55·41·34·30·28·27·26, W16 코호트는 100·58·43·36·32·30·28, W17 코호트는 100·68·52·44·40·38, W18 코호트는 100·71·55·47·42, W19 코호트는 100·72·56·48. W17 코호트부터 카카오 로그인이 도입되어 그 행부터 강조 표시되며 잔존율이 눈에 띄게 높아짐. W17 코호트부터 W2 잔존율이 38%(W14 코호트)에서 52%로 14%p 상승해 카카오 로그인 도입 효과가 코호트 표에 그대로 드러남을 보여줌.](./mmh-06-03-cohort-analysis.svg)

**⑤ 비고**

- **함께 보기**: [Retention Curve](#retention-curve), [N-day Retention](#n-day-retention)

---

## Power User Curve · 파워 유저 곡선 {#power-user-curve}

**① 정의**

기간(보통 28일)에서 *활성 일수 분포*를 X축에 두고 사용자 수를 Y축에 그린 곡선. *사용자가 얼마나 자주 들어오는가*의 분포.

X축은 28일 중 활성 일수(1\~28), Y축은 그 활성 일수에 해당하는 사용자 수입니다.

**② 맥락**

- **회의에서**: *"파워 유저 곡선이 좌측 편향에서 *스마일(미소) 모양*으로 변했어요. 자주 들어오는 사용자가 늘었습니다."* 처럼, Power User Curve는 *분포의 형태*가 의미를 갖습니다.

**③ 액션**

- **개발**: 사용자별 *28일 중 활성 일수*를 세어 히스토그램을 그립니다. 분포가 U자형(스마일)이면 *바벨 패턴*, 단조 감소면 *대부분 라이트 유저*입니다.
- **디자인**: U자형 분포에서 *왼쪽 봉우리(라이트)를 오른쪽으로 끌어올리는* 디자인이 그로스의 핵심입니다. 푸시, 알림, 재방문 트리거 등이 있습니다.
- **기획**: 곡선의 *오른쪽 끝(28일 모두 활성)* 사용자가 *파워 유저*입니다. 이들의 행동 패턴을 분석해 다른 사용자도 그렇게 사용하도록 디자인합니다.

**④ 사례**

- **센티**: 28일 활성 분포에서 *1\~3일 활성*이 가장 많고 *25\~28일 활성*에도 봉우리가 있는 U자형입니다. 평균은 5.2일이지만 분포는 양극화돼 있고, 파워 유저(20일+) 비율이 12%에 닿는 시점을 PMF에 가까운 신호로 봅니다.
- **실제 사례**: 페이스북은 MAU의 60% 이상이 매일 돌아오는 아주 오른쪽으로 기운 스마일 곡선일 것으로 알려져 있고(a16z), 인스타그램도 설치 기기의 약 39%가 매일 사용하는 파워 유저였습니다(Sensor Tower, 2022년 2분기). 사용 빈도가 낮은 제품은 월 1일 활동이 가장 많은, 왼쪽으로 쏠린 곡선을 보입니다.
- **시각화**

![L28 분포를 보여주는 파워 유저 곡선 세로 막대 히스토그램. X축은 28일 중 활성 일수(1\~28일), Y축은 사용자 수(0\~120K). 막대 28개가 X축을 세 구간으로 나눈 배경 밴드 위에 놓임: LIGHT 구간(1\~7일), MID 구간(8\~19일), HEAVY 구간(20\~28일). 막대 높이는 활성 일수 1일에서 가장 높고 7일 쪽으로 감소했다가, MID 구간에서 가장 낮게 바닥을 찍은 뒤, HEAVY 구간에서 다시 올라가 28일에서 다시 높아지는 U자형(스마일) 분포. 좌측 봉우리는 가입 직후 1\~3일만 보고 떠난 사용자, 우측 봉우리는 매일 들어오는 파워 유저로, 둘이 공존하는 것이 자연스러운 패턴. 전략의 핵심은 가운데 미드 사용자를 우측으로 끌어올리거나 좌측 봉우리를 줄이는 것임을 보여줌.](./mmh-06-04-power-user-curve.svg)

**⑤ 비고**

- **함께 보기**: [Active Days](/marketing-metrics-handbook-ep-05/#active-days), [L7](#l7), [L28](#l28)

---

## L7 · 지난 7일 중 활성 일수 {#l7}

**① 정의**

*Last 7 days*의 줄임말. 사용자가 지난 7일 중 며칠 활성이었는지.

```
L7 = (사용자 X의 지난 7일 중 활성 일수)
범위: 0~7
```

사용자 단위 지표입니다. L7=7이면 매일 활성, L7=1이면 일주일에 한 번 활성입니다.

**② 맥락**

- **회의에서**: *"L7≥3 사용자 비율이 첫 분기 18%에서 이번 분기 27%로 올랐어요."* 처럼, L7로 사용 강도의 변화를 측정합니다.

**③ 액션**

- **개발**: 사용자별 *지난 7일 distinct date count*를 매일 갱신합니다.
- **디자인**: L7을 끌어올리는 디자인은 *스트릭(streak) 메커니즘*입니다. 연속 사용 일수를 보여주고 끊기지 않게 유도합니다. 듀오링고는 7일 스트릭에 도달한 학습자가 스트릭이 없는 학습자보다 다음 날에도 계속 사용할 가능성이 2.4배 높다고 밝혔습니다(2020).
- **기획**: L7 분포로 *라이트·미디엄·헤비 유저*를 정의합니다. L7=0\~1은 라이트, 2\~4는 미디엄, 5\~7은 헤비입니다.

**⑤ 비고**

- **함께 보기**: [L28](#l28), [Power User Curve](#power-user-curve)

---

## L28 · 지난 28일 중 활성 일수 {#l28}

**① 정의**

*Last 28 days*. 28일 중 활성 일수. L7의 4주 버전.

```
L28 = (사용자 X의 지난 28일 중 활성 일수)
범위: 0~28
```

**② 맥락**

- **회의에서**: *"L28≥20 = 한 달에 20일 이상 들어오는 파워 유저. 이 비율이 13%예요."* 처럼, L28은 파워 유저를 정의하는 기준이 됩니다.

**③ 액션**

- **개발**: L28 분포가 파워 유저 곡선의 데이터입니다. L7보다 노이즈에 강해서 *제품의 진짜 사용 패턴*을 보여줍니다.
- **기획**: L28 = 28인 사용자가 *진짜 파워 유저*입니다. 이들의 행동을 일반 사용자가 따라가게 만드는 것이 그로스 디자인입니다.

**⑤ 비고**

- **함께 보기**: [L7](#l7), [Power User Curve](#power-user-curve)

---

## New User · 신규 사용자 {#new-user}

**① 정의**

*특정 기간에 처음으로 활성이 된 사용자*. 기간 정의에 따라 *오늘 신규*, *이번 주 신규*, *이번 달 신규*.

```
New User (이번 달) = 가입일이 이번 달 안에 있는 사용자
```

**② 맥락**

- **회의에서**: *"이번 달 신규 12K, 그중 활성화 도달 4.8K."* 처럼, 신규의 절대 수와 질을 함께 봅니다.

**③ 액션**

- **개발**: *첫 활성 이벤트의 타임스탬프*를 사용자 프로파일에 *first_seen_at*으로 저장합니다. 이게 New User의 기준이 됩니다.
- **디자인**: 신규 사용자만 보는 화면(*온보딩, 첫 사용 가이드*)과 *기존 사용자 화면*을 분리해 디자인합니다.

**⑤ 비고**

- **함께 보기**: [Returning User](#returning-user), [Activation Rate](/marketing-metrics-handbook-ep-04/#activation-rate)

---

## Returning User · 재방문 사용자 {#returning-user}

**① 정의**

*기간 안에 다시 들어온 기존 사용자*. New User의 보완 개념.

```
Returning User (이번 달) = 가입일이 이전 달 이전이고 이번 달에 활성인 사용자
```

기간 내 활성 사용자 = New User + Returning User입니다.

**② 맥락**

- **회의에서**: *"신규 비중 32%, 재방문 비중 68%. 작년 동기 신규 비중 51%였으니 사용자 기반이 두꺼워지고 있어요."* 라는 말은 *기존 사용자가 쌓이는가*를 보여주는 신호입니다.

**③ 액션**

- **디자인**: 재방문 사용자에게 *온보딩이 다시 보이는 실수*를 피해야 합니다. 사용자 상태에 따라 분기 처리합니다.

**⑤ 비고**

- **함께 보기**: [New User](#new-user), [Resurrected User](#resurrected-user)

---

## Resurrected User · 부활 사용자 {#resurrected-user}

**① 정의**

*오래 안 들어오다가 다시 들어온 사용자*. 보통 *30일 이상 휴면 후 다시 활성* 인 경우.

```
Resurrected User = (30일 이상 비활성 후) 이번 기간에 활성
```

**② 맥락**

- **회의에서**: *"이번 달 부활 사용자 4.2K. 윈백 캠페인 효과로 보입니다."* 처럼, 부활 사용자 수는 휴면 마케팅의 직접 결과입니다.

**③ 액션**

- **개발**: 사용자 상태를 *Active → Dormant → Resurrected → Active*의 상태 머신으로 관리하고, 매일 batch로 업데이트합니다.
- **디자인**: 부활 사용자는 *왜 떠났는지 잊었거나 새로 알게 된 이유로 돌아온* 사용자입니다. 다시 떠나기 쉬우므로 *복귀 직후 가치 재경험* 디자인이 중요합니다.
- **기획**: 부활률(*Resurrected ÷ 휴면 사용자*) 자체를 KPI로 삼아 윈백 캠페인 효과를 측정합니다.

**④ 사례**

- **센티**: 휴면 90일 사용자에게 *"이번 달 카드값이 지난 달보다 12% 많아요"* 푸시를 보내자 부활률이 4.8%였습니다. 일반 푸시(0.8%)의 6배입니다.

**⑤ 비고**

- **함께 보기**: [Reactivation](/marketing-metrics-handbook-ep-07/#reactivation), [Win-back](/marketing-metrics-handbook-ep-07/#win-back), [Dormant User](/marketing-metrics-handbook-ep-07/#dormant-user)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 좋은 값 (참고) |
|---|---|---|
| Retention Curve | 시간 경과 잔존율 곡선 | 평탄화 위치가 핵심 |
| N-day Retention | 정확히 N일째 활성 비율 | D30 모바일 약 7%(전 업종, Adjust) |
| Rolling Retention | N일 이후 어느 시점 활성 | N-day보다 너그러움 |
| Cohort Analysis | 시간×코호트 2차원 분석 | 변경 전후 비교 |
| Power User Curve | 활성 일수 분포 곡선 | U자형이 자연 |
| L7 | 지난 7일 중 활성 일수 (0\~7) | L7≥5 = 헤비 |
| L28 | 지난 28일 중 활성 일수 (0\~28) | L28≥20 = 파워 |
| New User | 기간 내 처음 활성 사용자 | - |
| Returning User | 기간 내 다시 들어온 기존 사용자 | - |
| Resurrected User | 휴면 후 다시 들어온 사용자 | - |

---

## 자주 헷갈리는 쌍

### N-day vs Rolling Retention

| | N-day | Rolling |
|---|---|---|
| **조건** | 정확히 N일에 활성 | N일 이후 어느 시점이라도 활성 |
| **수치** | 보수적 | 너그러움 |
| **언제 사용** | 일·주 단위 제품 | 월·분기 단위 제품 |

### Retention Curve vs Power User Curve

| | Retention Curve | Power User Curve |
|---|---|---|
| **X축** | 가입 후 경과 시간 | 활성 일수 |
| **무엇 측정** | 시간이 지나며 얼마나 남나 | 얼마나 자주 들어오나 |
| **모양 의미** | 평탄화 위치가 PMF | U자형이 건강 |

### New vs Returning vs Resurrected

세 상태는 *마지막 활성으로부터의 시간*으로 구분합니다.

- **New**: 첫 활성 = 이번 기간
- **Returning**: 마지막 활성이 N일(보통 30일) 이내
- **Resurrected**: 마지막 활성이 N일 이상 전

같은 사용자가 시간에 따라 세 상태 사이를 이동합니다.

---

## 참고 자료

- Ellis, S. *Hacking Growth*. Currency.
- Jordan, J., Hariharan, A., Chen, F., & Kasireddy, P. (2015). *16 Startup Metrics*. Andreessen Horowitz.
- Amplitude. *Retention Lifecycle*. https://amplitude.com/blog
- Mixpanel. *Cohort Analysis Guide*. https://mixpanel.com/blog
- Reforge. *Retention Engagement Growth Program*. https://www.reforge.com
- Jin, L., & Chen, A. (2018). *The Power User Curve: The Best Way to Understand Your Most Engaged Users*. Andreessen Horowitz.
- Adjust. (2025). *The finance app insights report: 2025 edition*. https://a.storyblok.com/f/47007/x/43a6386c4b/finance-app-insights-report-2025.pdf
- GameAnalytics. (2026). *2026 Mobile & PC Gaming Benchmarks*. https://www.gameanalytics.com/reports/2026-mobile-pc-gaming-benchmarks
- Growth.Talent. (2026). *Naomi Gleit on Meta's Early Growth Playbook and the Power of Disagreeability*. https://www.growthtalent.org/insights/naomi-gleit-on-meta-s-early-growth-playbook-and-the-power-of-disagre
- Chan, S. (2022). *Nearly One-Third of TikTok’s Installed Base Uses the App Every Day*. Sensor Tower. https://sensortower.com/blog/tiktok-power-user-curve
- Yu, A. (2020). *Improving the streak: Forming habits one lesson at a time*. Duolingo Blog. https://blog.duolingo.com/improving-the-streak
- Adjust. *Insights into what makes a good mobile app retention rate*. https://www.adjust.com/blog/what-makes-a-good-retention-rate/
- Pendo. (2025). *SaaS churn and user retention rates: 2025 global benchmarks*. Pendo Blog. https://pendo.io/pendo-blog/user-retention-rate-benchmarks/

---

## 다음 편 예고

> [ep.07 - 이탈(Churn)](/marketing-metrics-handbook-ep-07/)

리텐션의 반대편, 떠난 사람을 묘사하는 단어들입니다. Churn Rate, Logo vs Revenue Churn, NRR과 GRR, 윈백과 부활까지 11개 용어와 SaaS 핵심 지표를 다룹니다.
