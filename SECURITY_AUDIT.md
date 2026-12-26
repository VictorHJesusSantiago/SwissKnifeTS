# Security audit — SwissKnifeTS

Date: 2026-12-02  
Method: static review of source, configs and docs; per-file pattern scans; file hashes and coverage classification.

## Result

- No known CRITICAL findings.
- One HIGH finding was corrected in CSV export.
- No known CRITICAL/HIGH findings remain open in the reviewed scope.
- No credential-shaped values were found in application source, public assets or E2E fixtures.
- Build-time CSP limits scripts and connections to self. No external runtime fetches or unsafe HTML sinks were found; generated report values are escaped.
- The README explicitly describes the app as a synthetic frontend demo without production authentication or a backend.

## Corrected finding

### HIGH — spreadsheet formula injection bypass in CSV export

CSV export previously protected cells only when the formula character was the first character, and emitted header keys without escaping. A malicious value supplied through imported local data could place whitespace, control characters or a BOM before a formula prefix and execute when the downloaded CSV was opened in a spreadsheet.

The exporter now checks past leading BOM/control/whitespace, prefixes formula-like cells and headers as text, and continues to preserve ordinary negative numeric values.

## Remaining risks

- This is a client-only demo: the current-user and role state are stored in browser localStorage, and the idle lock is a visual overlay. Neither is authentication or server-side authorization. Do not use this app to protect real operational data or act as a production control plane.
- Demo records and user edits remain in localStorage without encryption. Anyone with access to the browser profile or developer tools can inspect or change them.
- The Vite development server is configured with host=true and listens on network interfaces. Run it only on a trusted network, or change the bind before exposing the development server.
- The dependency tree under node_modules was excluded as vendored dependency content; package-lock.json is included in the audit inventory. CI config includes a production npm audit step, but that step was not run in this review.
- GitHub Actions are referenced by version tags rather than immutable commit hashes, leaving the normal tag-movement supply-chain exposure.

## Coverage and limits

The initial non-vendor inventory contained 340 paths: 196 first-party project files and 144 ignored/generated artifacts. The final project contains 342 paths after adding this report and docs/AUDIT_FILE_COVERAGE.tsv. The index records every non-vendor path: 26 fully reviewed, 170 pattern-scanned, 145 generated/build/test-result files classified by metadata and one self-exclusion row. The metadata count includes the tracked test-results/.last-run.json; the original 144 count refers to ignored/generated paths only. node_modules contains 12,881 dependency files and is excluded under the workspace's vendor exclusion policy.

The review covered React/DOM sinks, generated HTML, CSV, local storage and backup import/export, service worker caching, CSP, runtime network access, source maps/configuration, secrets, dependencies and CI permissions. No tests, lint, typecheck, build, dependency install or npm audit were run. git diff --check completed without errors; Git only reported LF/CRLF normalization warnings.

Pre-existing changes in .github/workflows/ci.yml and README_ES.md and the untracked CLAUDE.md were preserved.
