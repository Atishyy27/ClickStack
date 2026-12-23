---
"@hyperdx/app": patch
---

Fix a memory leak in the app server: `/api/*` requests now share one proxy instead of creating a new one each time
