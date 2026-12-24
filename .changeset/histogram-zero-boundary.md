---
'@hyperdx/common-utils': patch
---

Fix histogram percentiles that were too high when a bucket boundary is 0, which
is the first default boundary in OpenTelemetry SDKs
