---
name: feedback-full-viewport
description: 프로토타입은 너비 고정 금지 — 풀사이즈 디스플레이까지 꽉 차게 반응형으로
metadata:
  node_type: memory
  type: feedback
  originSessionId: 2a2efdc8-b629-45c0-af81-8c784d149530
  modified: 2026-12-17T10:21:03.255Z
---

HTML 프로토타입을 만들 때 너비를 고정하거나 고정 스테이지를 scale-to-fit하면 안 돼요. 1280부터 2560 이상 화면까지 꽉 차게 만들어요(vw/vh/clamp, 유동 타이포).

**Why:** 사용자가 T4 룸 시안을 큰 모니터로 보고 "풀사이즈 디바이스에서도 볼 수 있게, 너비 고정하지 말고"라고 지적했어요(2026-12-17).

**How to apply:** 시안을 만들거나 검수할 때 1280×800, 1440×900, 1920×1080, 2560×1440에서 빈 띠, 잘림, 겹침이 없는지 확인해요. [[feedback-conceptual-hifi]]와 함께 적용해요.
