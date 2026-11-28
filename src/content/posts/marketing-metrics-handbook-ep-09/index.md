---
title: "만족과 추천 - 마케팅 지표 핸드북 ep.09"
description: "NPS, CSAT, CES, Viral Coefficient, K-factor처럼 만족한 사용자가 다른 사용자를 데려오는 구조의 10개 단어를 다룹니다."
summary: "만족도의 측정 방법은 하나가 아닙니다. 추천 의향을 묻는 NPS, 즉시 만족을 묻는 CSAT, 노력의 무게를 묻는 CES가 있습니다. 그리고 만족한 사용자가 추천을 통해 새 사용자를 만드는 바이럴 계수와 K-factor도 다룹니다. 사용자가 마케팅이 되는 구조의 어휘 10개를 정리합니다."
date: 2026-05-18
thumbnail: ./cover.svg
tags: [series, develop, design, marketing, metrics, nps, csat, viral, k-factor, referral]
draft: false
---

![](./cover.svg)

광고비로만 자라는 회사는 광고를 멈추면 자라지 않는다.

이 편의 단어들은 광고비 없이도 자라는 구조를 잰다. 만족한 사용자가 추천을 통해 다른 사용자를 데려오면 *CAC가 줄고 LTV가 늘어난다*. 단위경제의 양쪽 끝을 동시에 개선한다.

NPS·CSAT·CES는 *만족도의 측정*이고, K-factor와 Viral Coefficient는 *그 만족이 매출로 변환되는 비율*이다. 두 종류를 한 편에 묶는다.

---

## 이번 편에서 다룰 것

![마케팅 지표 핸드북 시리즈의 5단계 퍼널 지도. 위에서부터 획득(ep.01–02), 활성화(ep.03–04), 유지(ep.05–07), 수익(ep.08), 추천(ep.09) 카드가 화살표로 연결되고, 이번 편이 속한 추천 단계가 강조 표시되어 있으며 NPS·CSAT·K-factor 지표가 함께 적혀 있다. 맨 아래에는 측정 인프라(MEASUREMENT LAYER) 띠로 ep.10 실험·ep.11 트래킹·ep.12 어트리뷰션이 배치되어 있다.](./mmh-09-01-stage-map.svg)

10개 용어를 다룹니다. 만족도의 세 가지 척도(NPS, CSAT, CES), 바이럴 측정(Viral Coefficient, K-factor, Referral Rate, Word-of-Mouth), NPS 분류(Promoter, Detractor, Passive)입니다.

이번 편은 *광고와 무관한 마케팅*의 영역을 다룹니다. 결과 지표가 천천히 누적되는 만큼 *변화도 천천히* 나타납니다.

---

## NPS · Net Promoter Score · 순추천지수 {#nps}

**① 정의**

*"이 서비스를 친구에게 추천할 의향이 얼마나 되시나요?"* 를 0\~10점 척도로 묻고, *추천자 비율 − 비추천자 비율*로 계산.

```
NPS = % 추천자(9~10) − % 비추천자(0~6)
범위: −100 ~ +100
```

7\~8점은 *중립*으로 분류되어 계산에서 제외됩니다.

**② 맥락**

- **회의에서**: *"이번 분기 NPS 42. 작년 28에서 14점 상승."* 이라는 말처럼 NPS는 만족도의 가장 표준적인 단일 숫자입니다.
- **UI 위치**: 분기 보고와 제품 회의의 정성 평가에서 봅니다.

**③ 액션**

- **개발**: NPS 조사에는 Qualtrics, AskNicely 같은 도구나 자체 구현을 사용합니다. 응답률을 끌어올리는 *짧고 적절한 시점의* 인앱 설문이 핵심이라, 활성화 직후나 첫 결제 직후 같은 시점에 띄웁니다.
- **디자인**: NPS 설문 UI는 응답 경험에 영향을 줍니다. 11점 추천 의향 문항에서 슬라이더와 클릭형(라디오 버튼)의 평균 차이는 뚜렷하지 않았지만 응답자는 클릭형을 2배 넘게 선호했습니다(MeasuringU). 일반적으로 *클릭형 0\~10*을 사용합니다.
- **기획**: NPS는 *느린 변화*의 지표입니다. 분기 단위로 추적합니다. 매주 보면 노이즈가 큽니다.

**④ 사례**

- **센티**: 활성화 후 30일째 사용자 NPS는 38입니다. 결제 사용자만 보면 52, 무료 사용자는 24로 두 집단의 *만족도 격차*가 28점입니다.
- **실제 사례**: 애플은 NPS를 공개하지 않지만 외부 추정치는 2020년 평균 61입니다(CustomerGauge). Bain은 2011년 책에서 애플을 75\~85%로 소개했습니다. 국내에서는 2024년 은행 앱 조사에서 토스가 26.3점으로 7개 앱 중 가장 높았습니다(오픈서베이). NPS 50 이상이면 *강한 브랜드*로 봅니다.

**⑤ 비고**

- **흔한 함정**: *응답자 편향(response bias)* 이 생깁니다. NPS 응답자 자체가 일반 사용자와 다른 집단을 대변할 수 있습니다.
- **함께 보기**: [CSAT](#csat), [CES](#ces), [Promoter](#promoter), [Detractor](#detractor)

---

![NPS 계산 구조를 보여주는 다이어그램. "이 서비스를 친구에게 추천할 의향이 얼마나 되시나요?"라는 질문에 0(전혀)\~10(매우)으로 답한 응답을 세 그룹으로 나눈다. 0\~6점은 Detractor(불만 또는 무관심), 7\~8점은 Passive(중립, 계산 제외), 9\~10점은 Promoter(적극 추천)이다. 센티 D30 사용자의 실제 응답 분포 막대는 Detractor 12%, Passive 34%, Promoter 54%로 표시된다. NPS 계산: NPS = % Promoter − % Detractor = 54 − 12 = +42. 주석은 Passive 34%는 계산에서 제외되며 이들을 9\~10점으로 옮기는 것이 NPS 개선의 가장 큰 레버라는 설명.](./mmh-09-02-nps-distribution.svg)

---

## CSAT · Customer Satisfaction Score · 고객 만족도 {#csat}

**① 정의**

*"이번 경험에 만족하시나요?"* 를 보통 1\~5 또는 1\~7 척도로 묻고, *만족(4\~5 또는 6\~7)* 응답 비율로 계산.

```
CSAT = 만족한 응답 수 ÷ 전체 응답 수 × 100 (%)
```

CSAT는 NPS와 달리 *즉시 경험*의 평가입니다.

**② 맥락**

- **회의에서**: *"이번 달 CS 채팅 CSAT 87%, 작년 동월 81%."* 처럼, CSAT는 특정 접점·기능의 만족도를 봅니다.

**③ 액션**

- **개발**: CSAT는 CS 채팅 종료 직후, 결제 완료 직후, 기능 사용 직후처럼 *접점 직후*에 측정합니다.
- **디자인**: 별점·이모지·슬라이더 등 다양한 UI를 사용할 수 있습니다. 이모지·별점이 응답률을 높인다는 근거는 약합니다. Gallup 실험에서는 이모지·별점이 전통 척도보다 응답률을 높이지 못했고, 데이터 품질은 전통 숫자 척도가 같거나 더 좋았습니다.
- **기획**: CSAT는 *특정 접점의 즉시 평가*입니다. 전체 제품 평가에는 NPS가 더 적합합니다.

**④ 사례**

- **센티**: 자동 분류 결과 CSAT는 92%, 카드 연동 CSAT는 78%였습니다. 카드 연동의 *과정 자체*가 불편한 경험이라는 신호입니다.

**⑤ 비고**

- **함께 보기**: [NPS](#nps), [CES](#ces)

---

## CES · Customer Effort Score · 고객 노력 점수 {#ces}

**① 정의**

Dixon 외(2010)의 원래 CES는 *"요청을 처리하는 데 얼마나 노력을 들이셨나요?"* 를 1(매우 적은 노력)\~5(매우 큰 노력)로 묻습니다. 점수가 낮을수록 좋습니다. 이 글에서는 *적은 노력(1\~2)* 응답 비율로 계산합니다.

```
CES = 적은 노력 응답 비율 (%)
```

만족이 아니라 *노력의 무게*를 묻는 척도입니다. CSAT보다 *유지(retention)* 와 더 강한 상관이 있다는 연구(Dixon 외, 2010)가 있습니다.

**② 맥락**

- **회의에서**: *"가입 흐름 CES 64%. 카드 연동 41%. 가장 무거운 단계가 카드 연동."* 처럼, CES는 어디가 가장 힘든지 찾는 도구입니다.

**③ 액션**

- **개발**: 작업 완료 직후 보통 한 문장짜리 *짧은 CES 설문*을 띄웁니다.
- **디자인**: CES 점수가 낮은 단계가 *디자인 개선의 우선순위*입니다. 사용자가 *어렵다고 느낀 단계*에서 이탈이 생깁니다.
- **기획**: CES가 *고객 충성도 예측*에서 NPS보다 강하다는 Harvard Business Review 연구가 있습니다. *쉬운 경험*이 *기뻐하는 경험*보다 유지에 더 큰 영향을 줍니다.

**④ 사례**

- **센티**: 카드 연동 CES는 41%였는데, *연동 권한 동의 텍스트 단순화*와 *연동 진행 상태 시각화*를 추가한 뒤 64%로 개선됐습니다.
- **실제 사례**: 네덜란드 배전망 회사 Alliander는 2025년부터 고객 편의 KPI를 CES로 바꿔 연차 보고서에 싣습니다. 고객 흐름별로 일을 처리하기 어려웠다고 답한 비율을 재는데, 2025년 실적은 개인 고객 15%로 목표(17% 이하) 안에 들었고 기업 고객은 32%로 목표(22% 이하)를 넘었습니다(Alliander 연차 보고서 2024·2025). 토스도 인증을 '휴대폰 본인 확인도 3초만에 끝'이라고 소개하며 *간편함*을 앞세웁니다.

**⑤ 비고**

- **함께 보기**: [NPS](#nps), [CSAT](#csat)

---

## Viral Coefficient · 바이럴 계수 {#viral-coefficient}

**① 정의**

한 사용자가 *평균적으로 데려오는 신규 사용자 수*.

```
Viral Coefficient = 평균 초대 수 × 초대 수락률
또는
Viral Coefficient = 한 사용자가 가입시킨 신규 사용자 / 그 사용자 본인
```

Viral Coefficient가 1.0보다 크면 *바이럴 성장*(한 사용자가 한 명 이상 데려옴 → 광고 없이도 사용자가 증가)입니다. 1.0보다 작으면 *도움은 되지만 자체 성장은 아닙니다*.

**② 맥락**

- **회의에서**: *"Viral Coefficient 0.32. 가입자 3명당 1명이 새로 들어와요."* 처럼, *광고 없이 자라는 비율*을 측정합니다.

**③ 액션**

- **개발**: 사용자별 *초대 보낸 수*와 *초대로 가입한 사용자 수*를 추적하고, 초대 링크에 *referrer ID*를 넣습니다.
- **디자인**: 바이럴 계수에 영향을 주는 디자인으로는 *초대 버튼의 위치, 초대 인센티브, 초대 후 첫 화면, 받는 사람의 가입 흐름*이 있습니다.
- **기획**: 이 글의 판단으로는 Viral Coefficient > 1.0이 *현실에서 드뭅니다*. 1.0 미만이어도 광고와 함께 운영하면 CAC를 낮추는 데 충분히 도움이 됩니다.

**④ 사례**

- **센티**: 가족 공유 기능을 출시한 뒤 Viral Coefficient가 0.18에서 0.32로 올랐습니다. 가족 1팀당 평균 1.5명이 추가로 가입해, *친구 초대보다 가족 공유가 더 강력*했습니다.
- **실제 사례**: 페이팔은 초창기 가입하면 10달러, 친구를 추천할 때마다 10달러를 더 주는 보너스로 수십만 명을 모으며 기하급수적으로 성장했습니다(피터 틸, 『제로 투 원』). Dropbox는 친구 초대 1명당 Basic 계정에 500MB(최대 16GB)를 줍니다(Dropbox 도움말). 한국에서는 토스의 *송금지원금*(친구에게 3천원 보내기)이 유명합니다. 이틀 만에 송금지원금을 받은 전화번호가 천만 건이었습니다.

**⑤ 비고**

- **함께 보기**: [K-factor](#k-factor), [Referral Rate](#referral-rate)

---

![바이럴 루프 한 사이클을 보여주는 3단계 세로 흐름도. 기존 사용자 100명에서 출발해, 초대 보낸 비율 ×i = 0.8을 거쳐 초대장 발송 80건이 되고, 초대 수락률 ×c = 0.40을 거쳐 신규 가입자 32명이 된다. 신규 32명은 점선 피드백 화살표로 다시 위로 돌아 다음 라운드의 초대를 시작하고, 누적 사용자는 100 + 32 = 132명이 된다. K-factor 공식 박스: K-factor(= Viral Coefficient), K = i × c = 0.8 × 0.40 = 0.32: 한 사용자가 평균 0.32명의 신규 사용자를 데려와 100명당 32명이 늘며, K가 1.0 미만이므로 광고와 병행해야 한다. 하단 시뮬레이션: 광고 없이 5라운드를 돌리면 100 → 132 → 142 → 146 → 147 → 147(K=0.32 가정, 한 라운드는 약 한 분기)로 늘다 멈춘다. K가 1.0 미만이면 새 사용자가 라운드마다 줄어 약 147명에 수렴하고, K가 1.0을 넘어야 지수 성장이 된다.](./mmh-09-03-viral-loop.svg)

---

## K-factor · K값 {#k-factor}

**① 정의**

Viral Coefficient의 다른 이름. 의학·전염병학에서 빌려온 용어: *한 감염자가 평균 몇 명을 감염시키는가*.

```
K = i × c
i = 한 사용자당 평균 초대 수
c = 초대당 가입 전환율
```

K > 1.0이면 *지수 성장*이고, K = 1.0이면 사이클마다 같은 수가 늘고, K < 1.0이면 바이럴만으로는 증가 폭이 줄다가 멈춥니다.

**② 맥락**

- 두 용어가 *완전히 같은 개념*. 회사마다 선호하는 단어가 다를 뿐.
- 의학·정책 회의에서 자주 등장하는 *R0(기초감염재생산수)* 와 같은 수학 구조.

**③ 액션**

- **개발**: K의 두 인수(i, c)를 분리해 추적합니다. *초대 수가 적은 것*과 *초대 수락이 낮은 것*은 처방이 완전히 다릅니다.
- **디자인**: i를 끌어올리려면 *초대 UI*를, c를 끌어올리려면 *받는 사람의 가입 흐름*을 개선합니다.

**④ 사례**

- **센티**: i = 0.8(한 사용자당 0.8명 초대), c = 0.40(초대받은 사람의 40%가 가입)으로 K = 0.32입니다.

**⑤ 비고**

- **함께 보기**: [Viral Coefficient](#viral-coefficient)

---

## Referral Rate · 추천율 {#referral-rate}

**① 정의**

전체 신규 사용자 중 *친구 추천 경로로 들어온 비율*.

```
Referral Rate = 추천으로 가입한 신규 사용자 ÷ 전체 신규 사용자 × 100 (%)
```

**② 맥락**

- **회의에서**: *"이번 분기 신규의 30%가 친구 추천. 작년 18%에서 12%p 상승."* 처럼, 채널 믹스에서 *추천의 비중*을 봅니다.

**③ 액션**

- **개발**: 추천 경로를 명확히 트래킹합니다. 추천 코드나 *referrer query parameter*로 어트리뷰션하고, 추천자에게 *친구가 가입한 시점*을 꼭 알립니다.
- **디자인**: 결제 직후, 첫 성공 직후처럼 *기분 좋은 순간*에 초대 CTA를 두면 추천을 자연스럽게 유도할 수 있습니다.
- **기획**: Referral Rate가 30%를 넘으면 *추천이 핵심 채널*입니다. 광고 의존도가 낮아 단위경제에 우호적입니다.

**④ 사례**

- **센티**: Referral Rate는 30%입니다. 추천 가입자의 CAC는 *추천 보상비*(평균 3,000원)뿐이라 광고 CAC 24,000원의 12.5%입니다.
- **실제 사례**: 토스는 회원이 아니어도 송금을 받을 수 있는 *비회원 받기*를 둡니다. 송금을 받은 사람이 토스를 처음 접하는 경로라, 이 글은 이를 추천의 한 형태로 봅니다. 센티에서는 *가족 초대*가 같은 역할을 합니다.

**⑤ 비고**

- **함께 보기**: [Viral Coefficient](#viral-coefficient), [K-factor](#k-factor)

---

## Word-of-Mouth · 구전 {#word-of-mouth}

**① 정의**

*공식 추천 프로그램을 거치지 않은* 자발적 추천. 측정이 어렵지만 영향은 큽니다.

```
WoM 추정 = 신규 가입자 중 "친구 추천으로 알게 됐어요"라고 답한 비율 (가입 설문)
```

**② 맥락**

- **회의에서**: *"가입 설문에서 *'친구 추천으로 알게 됐다'* 응답이 28%. 공식 추천 30%와 비슷한 규모."* 처럼, 측정되지 않는 구전의 크기를 가늠합니다.

**③ 액션**

- **개발**: 가입 직후 *"우리 서비스를 어떻게 알게 됐어요?"* 설문을 띄우고, 다중 선택을 허용합니다. 광고와 친구 추천이 동시에 영향을 줄 수 있습니다.
- **기획**: WoM은 *NPS와 양의 상관*이 있습니다(Raassens·Haans, 2017). NPS가 높은 제품일수록 WoM이 큰 채널이 되기 쉽다는 것이 이 글의 판단입니다.

**⑤ 비고**

- **함께 보기**: [NPS](#nps), [Referral Rate](#referral-rate)

---

## Promoter · 추천자 {#promoter}

**① 정의**

NPS 설문에서 *9\~10점* 응답자. 적극 추천 의향.

```
% Promoter = 9~10점 응답자 ÷ 전체 응답자 × 100 (%)
```

**② 맥락**

- **회의에서**: *"Promoter 비율 54%, Detractor 12%, NPS 42."* 처럼, NPS를 분해해 봅니다.

**③ 액션**

- **기획**: Promoter는 *마케팅 자원*입니다. 후기·인터뷰·사례 연구를 요청할 첫 번째 대상입니다.

**⑤ 비고**

- **함께 보기**: [Detractor](#detractor), [Passive](#passive), [NPS](#nps)

---

## Detractor · 비추천자 {#detractor}

**① 정의**

NPS 설문에서 *0\~6점* 응답자. 불만 또는 무관심.

```
% Detractor = 0~6점 응답자 ÷ 전체 응답자 × 100 (%)
```

**② 맥락**

- **회의에서**: *"Detractor 12% 중 7점 이상으로 옮길 수 있는 비율을 분석합시다."* 처럼, 개선 가능성을 분석합니다.

**③ 액션**

- **개발**: Detractor 응답 직후 *자유 입력 사유*를 수집합니다. 그 사유가 제품 개선의 가장 강한 신호입니다.
- **기획**: Detractor의 자유 입력 분석이 *분기 우선순위*의 출발점입니다.

**⑤ 비고**

- **함께 보기**: [Promoter](#promoter), [NPS](#nps)

---

## Passive · 중립자 {#passive}

**① 정의**

NPS 설문에서 *7\~8점* 응답자. NPS 계산에서 제외.

```
% Passive = 7~8점 응답자 ÷ 전체 응답자 × 100 (%)
```

**② 맥락**

- **회의에서**: *"Passive 34%를 Promoter로 옮기는 것이 NPS 개선의 가장 큰 레버."* 라는 말처럼 Passive는 가장 *Promoter로 옮기기 쉬운* 집단입니다.

**③ 액션**

- **기획**: Passive는 *만족하지만 추천할 정도는 아닌* 사용자입니다. 이들을 9\~10점으로 끌어올리는 것이 NPS 점수를 빠르게 올리는 지름길입니다.

**⑤ 비고**

- **함께 보기**: [Promoter](#promoter), [Detractor](#detractor), [NPS](#nps)

---

## 이번 편 한눈에 보기

| 용어 | 정의 (한 줄) | 좋은 값 (참고) |
|---|---|---|
| NPS | 추천자 % − 비추천자 % | 30+ 좋음, 50+ 우수 |
| CSAT | 만족 응답 비율 | 80%+ |
| CES | 적은 노력 응답 비율 | 60%+ |
| Viral Coefficient | 한 사용자가 데려오는 신규 수 | 1.0+ 바이럴 |
| K-factor | Viral Coefficient의 동의어 | - |
| Referral Rate | 추천 경로 가입자 비율 | 20\~30% 강한 채널 |
| Word-of-Mouth | 비공식 구전 (설문 기반) | - |
| Promoter | NPS 9\~10점 | 비율 클수록 좋음 |
| Detractor | NPS 0\~6점 | 비율 작을수록 좋음 |
| Passive | NPS 7\~8점 | 움직일 수 있는 집단 |

---

## 자주 헷갈리는 쌍

### NPS vs CSAT vs CES

| | NPS | CSAT | CES |
|---|---|---|---|
| **질문** | 추천 의향 | 만족도 | 노력의 무게 |
| **시점** | 전체 경험 | 즉시 접점 | 작업 직후 |
| **척도** | 0\~10 | 1\~5 또는 1\~7 | 1\~5 |
| **계산** | %추천자 − %비추천자 | %만족 응답 | %적은 노력 |

세 척도는 *같이 봐야* 합니다. NPS만 보면 *왜*가 빠지고, CSAT만 보면 *추천으로 이어지는지* 모릅니다.

### Viral Coefficient vs Referral Rate

| | Viral Coefficient | Referral Rate |
|---|---|---|
| **단위** | 사용자당 가져오는 신규 수 | 신규 중 추천 비율 |
| **수치 의미** | 0.3 = 사용자 3명당 1명 신규 | 30% = 신규 10명 중 3명이 추천 |
| **관계** | 두 수치는 같은 데이터의 다른 단위 | |

---

## 참고 자료

- Reichheld, F. F. (2003). *The One Number You Need to Grow*. Harvard Business Review.
- Dixon, M., Freeman, K., & Toman, N. (2010). *Stop Trying to Delight Your Customers*. Harvard Business Review (CES).
- Skok, D. *Lessons Learned – Viral Marketing*. For Entrepreneurs.
- Bain & Company. *Net Promoter System*. https://www.netpromotersystem.com
- Qualtrics. *What is a Good Net Promoter Score (NPS)?* https://www.qualtrics.com/articles/customer-experience/good-net-promoter-score/
- Reforge. *Mastering Network Effects* (Sameer Singh). https://www.reforge.com/courses/mastering-network-effects
- Lewis, J., & Sauro, J. *Completion Times and Preference for Sliders vs. Numeric Scales*. MeasuringU. https://measuringu.com/time-and-preference-numeric-slider-desktop-mobile/
- CustomerGauge. (2026). *Apple NPS Score: 6 Benchmarks and CX Tactics [2025]*. https://customergauge.com/benchmarks/blog/4-key-ingredients-fuelling-apples-high-net-promoter-score
- 박수현. (2024). *추천 1위 은행 앱은? 5대 시중은행부터 토스·카뱅까지 NPS 비교*. 오픈서베이 블로그. https://blog.opensurvey.co.kr/article/ux-banking-app-2024-2/
- Alliander. *Annual Report 2024* (Objectives and results). https://annualreport.alliander.com/annual-reports/annual-report-2024/about-alliander-1/objectives-and-results
- Alliander. *Annual Report 2025* (Objectives and results). https://annualreport.alliander.com/annual-reports/annual-report-2025/about-alliander/objectives-and-results
- Thiel, P., & Masters, B. (2014). *Zero to One: Notes on Startups, or How to Build the Future*. Crown Business.
- Dropbox. *How to refer friends to Dropbox*. Dropbox Help. https://help.dropbox.com/storage-space/earn-space-referring-friends
- Raassens, N., & Haans, H. (2017). *NPS and online WOM investigating the relationship between customers’ promoter scores and eWOM behavior*. Journal of Service Research. https://research.tilburguniversity.edu/en/publications/nps-and-online-wom-investigating-the-relationship-between-custome/
- Reichheld, F. F., & Markey, R. (2011). *The Ultimate Question 2.0*. Harvard Business Review Press.

---

## 다음 편 예고

> [ep.10 - 실험과 통계](/marketing-metrics-handbook-ep-10/)

지금까지 본 지표 변화가 정말 제품 변경의 효과인지 가려내는 단어들입니다. A/B 테스트, 통계적 유의성, 표본 크기, p-value, 그리고 두 종류의 오류까지 12개 용어를 다룹니다.
