# 📜 Antigravity UI Project Constitution

> **Status:** Active & Enforced  
> **Target:** All AI Agents & Human Contributors  

---

## 🏛️ Non-Negotiable Invariants

### 1. Zero IDE Crash Invariant (ASAR Integrity)
- `bin/payload.js` runs in the main/renderer execution context of Google Antigravity IDE.
- Any syntax or unhandled runtime error inside `payload.js` will cause a blank screen or boot loop for the user's IDE.
- **Mandate:** `node -c bin/payload.js` and `npm test` MUST pass with exit code 0 before any patch or release.

### 2. Scoped CSS & Anti-Pollution Mandate
- Antigravity IDE updates frequently change DOM structures, class names, and layout containers.
- Injected CSS must never override broad selectors like `div`, `span`, `button`, or `input` globally.
- All styles must be scoped under `#agy-ui-custom-style` or specific container selectors with fallbacks.

### 3. Graceful Fallbacks for Dynamic DOM
- Antigravity IDE uses React/Electron with obfuscated or frequently mutating class names.
- Always implement structural and attribute-based fallbacks:
  - If `.user-message-row` is not found, check `[data-message-author="user"]`, `[aria-label*="user"]`, etc.
  - Never throw unhandled exceptions if a selector fails to resolve. Log a diagnostic debug trace instead.

### 4. Continuous Playbook Codification
- Whenever an Antigravity IDE update introduces a new selector or layout quirk, document it immediately in `system-map.md`.
- Never rely on trial-and-error in subsequent turns.
