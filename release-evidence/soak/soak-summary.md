# Soak Test Summary

- Commit: `b16033b871198cf6ac2c98524822d03f6e6c5305`
- Generated: 2026-12-15T07:11:08.636Z
- Duration: **604.4s** (minimum 600s)
- Workload cycles: **106**
- Heap samples: 212
- Post-warm-up baseline minimum heap: 28.5 MiB
- Trailing minimum heap: 36.9 MiB
- Trailing-minimum growth ratio: **1.293** (limit 1.5)
- Uncaught errors: 0
- Console errors: 0
- Failed requests: 0
- WebGL context loss / restore: 0 / 0
- Final interaction latency: 21 ms (limit 3000 ms, measured in-page from a trusted click)
- Same interaction observed through the driver's actionability protocol: 96 ms (harness protocol overhead on a continuously rendering page; not a user-visible number)
- Crashed: false

Result: **PASS**

Pass criteria were fixed before the run in `tools/soak/run-soak.ts` and were not
adjusted afterwards. Raw samples are in `heap-samples.csv`; all console and
error events are in `console-events.json`.
