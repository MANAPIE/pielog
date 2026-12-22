# 배포 되돌리기

## 되돌리는 기준

- 글이 열리지 않음
- 목록이나 검색이 동작하지 않음

글 하나의 오타나 깨진 링크는 되돌리지 않고 고쳐서 다시 배포한다.

## 되돌리는 방법

1. [Vercel 프로젝트](https://vercel.com/manapies-projects/pielog)의 Production Deployment 칸에서 **Instant Rollback**을 누른다.
2. 되돌릴 배포를 확인하고 **Continue**, **Confirm Rollback**을 차례로 누른다. Hobby 요금제에서는 바로 앞에 공개했던 배포만 고를 수 있다.
3. https://pielog.me 에서 이전 화면이 보이는지 확인한다.

## 되돌린 뒤 할 일

되돌리면 도메인 자동 연결이 꺼져서, 그 뒤에 병합한 변경이 공개되지 않는다.

1. 원인을 고친 PR을 병합하고 빌드가 끝나기를 기다린다.
2. 프로젝트 첫 화면의 노란 안내에서 **Manage**를 누르고, 새 배포를 골라 **Confirm**을 누른다.
3. Settings → Environments → Production의 Auto-assign Custom Production Domains가 `Enabled`인지 확인한다.

## 되돌려지지 않는 것

- Upstash Redis의 조회수와 방문자 수
- 환경 변수: 이전 배포는 만들 때의 값을 그대로 사용한다

## 연습 기록

| 날짜 | 되돌리기 | 최신 배포로 복구 |
|---|---|---|
| 2026-12-22 | 약 4초 | 약 4초 |
