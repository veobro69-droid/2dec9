## QA Checklist

- **Build and Lint**
  - [ ] `npm install`
  - [ ] `npm run lint`
  - [ ] `npm run build`

- **Visual & Pixel Diffs**
  - [ ] Run `npm run dev` in one terminal.
  - [ ] In another terminal, run `bash meta/screenshot-tests.sh http://localhost:3000 comparisons`.
  - [ ] Use your diff tool (e.g., pixelmatch) against reference screenshots with tolerance 1–3px per section.

- **Motion & Animation**
  - [ ] Confirm preloader logo and progress bar run once on load with specified durations.
  - [ ] Verify hero eyebrow, heading lines, sub-copy, CTA, and visual follow delays, durations, easing, and staggers from `animation-map.json`.
  - [ ] Scroll to cards and features; ensure entrance animations trigger once on first viewport entry.
  - [ ] Confirm parallax layers move at different depths on desktop, reduced on tablet, disabled on mobile.
  - [ ] Inspect tooltip, toast, and modal open/close animations for correct timings and easings.

- **Behavior & Navigation**
  - [ ] Header hides when scrolling down and reappears when scrolling up.
  - [ ] Skip-to-content link focuses main content on activation.
  - [ ] All buttons and links are reachable and operable using keyboard only (Tab, Shift+Tab, Enter, Space).
  - [ ] Mobile nav opens/closes and traps focus within menu until dismissed.

- **Modal**
  - [ ] Open modal via primary CTA; focus should move into modal and be trapped inside.
  - [ ] Close modal via close button, backdrop click, and Escape key.
  - [ ] Focus returns to triggering element after modal closes.

- **Toast & Tooltip**
  - [ ] Confirm toast appears after modal action and auto-hides after 4 seconds.
  - [ ] Tooltip appears on hover/focus and is positioned above trigger.

- **A11y**
  - [ ] Run axe-core audit script (see `axe-report.html` instructions).
  - [ ] Verify all images have descriptive `alt` text.
  - [ ] Ensure focus outlines are visible and meet contrast requirements.

- **Tests**
  - [ ] Run `npm test` and confirm hero and modal snapshot tests pass.


