---
"@cocso-ui/react": patch
"@cocso-ui/css": minor
---

Two new semantic tokens for text on `surface-inverse`: `text-on-inverse` (light `white`, dark `neutral-950`) and `text-on-inverse-secondary` (light `neutral-300`, dark `neutral-600`).

`surface-inverse` flips with the theme, but nothing written on it did. The Tooltip painted its text with `surface-primary`, which is right by coincidence and wrong by role, and an app with a dark footer had to reach for raw `white` and `neutral-300`, which stay light when the inverse surface turns white in the dark theme. Both new tokens follow the surface: 18.43 / 9.19 on the light `neutral-950`, 18.43 / 6.30 on the dark `white`. `contrast.test.ts` checks both against `surface-inverse` in both themes.

The Tooltip now uses `text-on-inverse`. It renders the same in both themes.
