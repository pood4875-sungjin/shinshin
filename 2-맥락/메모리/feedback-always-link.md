---
name: feedback-always-link
description: 작업이 끝나면 보고 끝에 항상 바로 열 수 있는 링크(로컬 서빙 주소)를 준다
metadata:
  node_type: memory
  type: feedback
  originSessionId: f135756a-27a3-4522-91a5-6f4008ce514a
  modified: 2026-12-21T03:17:06.882Z
---

시안 작업을 마치고 보고할 때마다 바로 열어 볼 수 있는 링크를 꼭 붙여요. 예: `http://127.0.0.1:8740/결과표-인수인계-repo/1-작업물/sheetN/index.html`

**Why:** 사용자가 12/21 sheet17 작업 뒤 "다 하면 늘 링크 주세요"라고 직접 요청했어요. 보고만 있고 링크가 없으면 다시 찾아야 해서 불편해요.

**How to apply:** 작업이 끝나는 모든 턴의 마지막 메시지에 열 수 있는 주소를 넣어요. 로컬 서빙 주소를 먼저 쓰고, 아티팩트로 올렸으면 그 링크도 같이 줘요. [[feedback-korean-only]]
