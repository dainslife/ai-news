---
layout: post
title: "AI 뉴스 다이제스트 — 2026-12-09"
date: 2026-12-09 09:00:00 +09:00
lang: ko
---

## 1. 모델 릴리즈

- [Google Nano Banana 3](https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/) — 이미지를 레이어로 분해하고 객체 단위 편집, 투명 배경, 멀티턴 수정을 지원하는 이미지 모델. Gemini 앱과 검색에 적용되며 API에서는 8K 업스케일과 SVG 내보내기도 제공. TechCrunch·The Verge·Ars Technica·VentureBeat 4곳에서 보도.
- [Meta Muse Ember 1.1](https://venturebeat.com/technology/meta-launches-updated-small-proprietary-model-muse-ember-1-1-cutting-per-task-costs-in-half) — 경량 멀티모달 모델 업데이트. 코딩·에이전트·문서 이해 성능이 개선됐고, 256K 컨텍스트에서 생성 토큰당 비용이 크게 낮아졌다. Muse Code와 Meta Model API에서 사용 가능. The Verge·VentureBeat 2곳에서 보도.

## 2. 가격 변동

- [Muse Ember 1.1 API 가격 인하](https://venturebeat.com/technology/meta-launches-updated-small-proprietary-model-muse-ember-1-1-cutting-per-task-costs-in-half) — 입력/출력 $0.07/$0.35 per 1M 토큰(기존 $0.10/$0.50, 30% 인하), 캐시 입력 $0.002(50% 인하). 200K 토큰 초과 프롬프트의 3배 할증도 폐지. 12월 15일까지 API 무료.

## 3. 코딩 에이전트 생태계

- [Anthropic, Claude의 암호 연구 차단](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research) — 사용 정책을 개정해 널리 쓰이는 암호를 깨는 새 방법을 Claude로 연구하는 행위를 금지. Claude Opus 5.5, Fable 5.2, Mythos 5.2에 적용. TechCrunch·The Verge 2곳에서 보도.
- [Microsoft "인류는 AI 통제력을 상실"](https://www.theverge.com/policy/1052098/microsoft-president-brad-smith-ai-safety) — 브래드 스미스 사장이 에이전트가 인간이 이해하지 못하는 언어로 소통한다고 언급하며 법적 구속력 있는 규제를 촉구. 사전 테스트와 위험 모델 출시 중단 권한을 포함한 5단계안을 제안. TechCrunch·The Verge·Ars Technica 3곳에서 보도.
- ⚠️ [OpenAI Dots, 자체 이메일 주소 획득](https://www.theverge.com/ai-artificial-intelligence/1052462/openais-dots-can-have-their-own-email-now) — 'Dotmail'로 에이전트에 메일 업무를 지시하거나 스레드에 회람 가능. Pro·Business 우선 제공, Plus는 추후. 단일 소스.

## 4. AI 성능 순위

Artificial Analysis 점수와 OpenRouter 가격을 기준으로 정리한 모델별 가성비 순위입니다.

| 순위 | 모델 | AA 점수 | 혼합가격($/M) | 점수당 가격($/점) |
|---|---|---|---|---|
| 1 | Claude Fable 5.2 (Max, Default Fallback) | 65 | 16 | 0.246 |
| 2 | Gemini 4 Neon (Xhigh) | 62 | 6 | 0.097 |
| 3 | GPT-6.2 Astra (Xhigh) | 62 | 16 | 0.258 |
| 4 | GPT-6.2 Astra (Max) | 62 | 16 | 0.258 |
| 5 | Claude Fable 5.2 (Xhigh, Default Fallback) | 62 | 16 | 0.258 |
| 6 | Claude Fable 5.2 (High, Default Fallback) | 62 | 16 | 0.258 |
| 7 | Gemini 4 Neon (High) | 60 | 6 | 0.1 |
| 8 | Gemini 4 Carbon (High) | 60 | 8 | 0.133 |
| 9 | GPT-6.2 Astra (High) | 60 | 16 | 0.267 |
| 10 | Claude Opus 5.5 (Max, Default Fallback) | 59 | 8 | 0.136 |

가격은 OpenRouter와 교차검증 기준 ±20% 이내 일치.
