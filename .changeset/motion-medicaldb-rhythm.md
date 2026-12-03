---
"@cocso-ui/css": minor
"@cocso-ui/react": patch
---

Motion tokens take the rhythm MedicalDB settled on across its service site and admin, so the app can drop its own copy and use these.

- `duration-fast` 0.15s → 0.12s: a press or hover answers the moment the hand lands.
- `duration-slow` 0.25s → 0.28s: a change of height (an accordion, a dialog) has room to read as one motion.
- `easing-entrance` `cubic-bezier(0.16, 1, 0.3, 1)` → `cubic-bezier(0.22, 1, 0.36, 1)`: still fast out and soft to rest, with a less abrupt first frame.
- New `easing-in-out` `cubic-bezier(0.65, 0, 0.35, 1)`, for a shape changing in place (a height following its content).
- New `easing-spring` `cubic-bezier(0.34, 1.56, 0.64, 1)`, a slight overshoot for one small thing such as an icon.

`duration-normal`, `duration-decorative*`, `easing-default`, `easing-soft` and `easing-accordion` are unchanged. Components keep the tokens they use; buttons, checkboxes, links and inputs answer 30ms sooner, and dialogs and accordions take 30ms longer. Swift and Kotlin tokens carry the same values (`VERSION_NAME` 1.0.26).
