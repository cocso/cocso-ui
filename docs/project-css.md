# project-css

## Goal

Provide a canonical set of design tokens as CSS custom properties and a Tailwind v4 configuration, so that all cocso apps and packages share a single visual language without JavaScript dependencies.

## Path

```
packages/css/
```

## Runtime and Language

Plain CSS. No build step required.

## Users

- `@cocso-ui/react` — consumes token variables in component stylesheets.
- `apps/storybook` — imports token CSS for accurate component rendering.
- `apps/website` — imports token CSS and Tailwind layer.
- Any external consumer of the `@cocso-ui/css` npm package.

## In Scope

- `token.css` — all design tokens as CSS custom properties (`--cocso-*` namespace).
- `tailwind4.css` — Tailwind v4 theme configuration referencing token variables.
- Token categories: color (primitive + semantic), spacing, typography, border radius, shadow.

`token.css` and `tailwind4.css` are **generated** from `packages/baseframe-sources`, never hand-edited. Add the token to the YAML and run:

```bash
pnpm --filter @cocso-ui/baseframe generate:css
```

`golden.test.ts` fails when either published file disagrees with the YAML. It did not always: twelve semantic tokens (`border-strong`, `text-on-success` and friends) were written into `token.css` directly and never made it back to the source, so they never reached `tailwind4.css` and were invisible to the Figma token export, which reads the YAML.

`theme-dark.css` is generated too. Semantic color tokens live in a `theme` collection with the modes `light` and `dark`; primitives stay in `global` with its single mode. `token.css` is `global.default` plus `theme.light`, both under `:root`; `theme-dark.css` is `theme.dark` under `[data-theme="dark"]` and nothing else, so the raw ramps are never re-emitted and a consumer's `--cocso-color-primary-*` override survives the flip.

A semantic token with no dark value is no longer expressible: the generator rejects a token missing a mode its collection declares. What is still expressible is a dark value written to equal the light one, which is correct for the fixed-hue fills and a defect for anything else. `packages/recipe/src/__tests__/theme-coverage.test.ts` draws that line — a token resolving to the same value in both themes must be listed with its reason. Twenty-three are listed today. The check was written when five tokens had no dark value at all and nothing said whether that was a decision or an oversight; tightening it to equal values then found two more that had been declared in the dark theme at their light value, which the presence check could not tell apart from a decision.

## Out of Scope

- Component-level styles — owned by `@cocso-ui/react`.
- JavaScript token exports — not provided; use CSS custom properties directly.

## Architecture

```
packages/css/
├── token.css        # All design tokens (--cocso-* CSS custom properties)
├── tailwind4.css    # Tailwind v4 theme layer
└── package.json     # Exports map
```

Token prefix convention: `--cocso-<category>-<scale>` (e.g. `--cocso-color-neutral-500`, `--cocso-color-white`).

The same tokens are published as data in `tokens.json` (resolved per mode, brand overrides inline, skipped tokens with reasons) for consumers that are programs rather than stylesheets — see the tokens.json section in `docs/project-mobile.md`.

### Semantic Token Naming Convention

Semantic tokens follow the pattern `--cocso-{category}-{role}` and map to exactly one primitive token or direct value in light mode. Color semantic tokens include `color` in the category (e.g. `--cocso-color-text-primary`). Non-color semantic tokens omit it (e.g. `--cocso-shadow-card`, `--cocso-duration-fast`).

**Categories and roles:**

| Category | Role examples | Purpose |
|---|---|---|
| `text` | `primary`, `secondary`, `tertiary`, `disabled`, `muted`, `on-primary`, `on-success`, `on-danger`, `on-info`, `on-warning`, `on-inverse`, `on-inverse-secondary` | Text and label colors; `on-inverse*` is text on `surface-inverse` (tooltips, inverted footers) and flips with it |
| `surface` | `primary`, `secondary`, `inverse`, `neutral`, `glass` | Background layer hierarchy; `glass` is the tint of a translucent pane over scrolling content (tab bars, floating cards) |
| `border` | `primary`, `secondary`, `strong`, `glass` | Container and separator strokes; `glass` is the edge of a glass pane |
| `overlay` | `subtle`, `muted`, `strong` | Translucent tints laid over an unknown background (hover fills, hairline washes) |
| `interactive` | `primary`, `primary-hover`, `primary-active`, `primary-muted`, `primary-subtle`, `primary-text`, `secondary`, `secondary-hover`, `neutral`, `neutral-hover`, `neutral-active`, `danger`, `danger-hover`, `danger-active`, `danger-hover-subtle`, `danger-subtle-hover`, `danger-subtle-active`, `success`/`warning`/`info` (same pattern) | Actionable element fills across state variants |
| `focus` | `ring` | Focus indicator colors |
| `feedback` | `danger`, `danger-subtle`, `danger-text`, `danger-border`, `success`/`warning`/`info` (same pattern), `success-muted` | Status communication (errors, warnings, confirmations) |
| `alpha` | `shadow1`, `shadow2`, `shadow3` | Semi-transparent overlay values |
| `shadow` | `thumb`, `card`, `dropdown`, `popover`, `dialog` | Surface elevation levels |
| `duration` | `fast`, `normal`, `slow`, `decorative`, `decorative-slow` | Transition/animation timing |
| `easing` | `default`, `soft`, `entrance`, `accordion`, `in-out`, `spring` | Transition/animation curves |

**Status:** 75 semantic tokens defined (61 color + 5 shadow + 5 duration + 6 easing). All 19 recipes reference semantic color tokens exclusively (primitive direct reference: 0). All CSS module shadow and motion values reference semantic tokens.

**Subtle fill vs. feedback surface:** `interactive-*-subtle` is the low-emphasis *fill* of an actionable element (subtle badge, text/ghost button hover). `feedback-*-subtle` is the *status surface* of a non-actionable element (alert background). They may resolve to the same primitive; do not merge them.

**Rules:**
- Roles must be descriptive: `primary`, `secondary`, `tertiary`, `inverse`, `hover`, `active`, `disabled`, `subtle`, `muted`, etc.
- Each semantic token maps to exactly one primitive token in light mode.
- Do not use numeric scales for semantic tokens (that is the primitive pattern).
- New recipes must use semantic tokens only — primitive direct references are not allowed.
- For a translucent tint over an unknown background — a hover fill, a hairline wash — use `overlay-subtle`/`-muted`/`-strong`, never `black-alpha-*` directly. The alpha primitives are raw scale: `theme-dark.css` leaves them black in both themes on purpose, because the Dialog scrim depends on staying black. A consumer that reached for `black-alpha-5` got a 5% black wash on a `#131416` surface, which is an invisible hover state and a border that is not there. `overlay-*` maps to `black-alpha-5/10/20` in light and `white-alpha-5/10/20` in dark; `hover` is `subtle`, `active` is `muted`.

### Contrast

Measured against the light theme's `surface-primary` (`#ffffff`) and `surface-secondary` (`#f4f5f6`), and the dark theme's equivalents (`#131416`, `#1e2124`):

| Token | Light on primary | Light on secondary | Dark on primary | Dark on secondary |
|---|---|---|---|---|
| `text-primary` | 18.43 | 16.89 | 16.89 | 14.82 |
| `text-secondary` | 6.30 | 5.77 | 5.98 | 5.25 |
| `text-tertiary` | 3.08 | 2.82 | 4.09 | 3.59 |
| `text-muted` | 4.51 | 4.13 | 4.09 | 3.59 |
| `text-on-inverse` / `-secondary` (on `surface-inverse`) | 18.43 / 9.19 | — | 18.43 / 6.30 | — |
| `feedback-*` base (fills only) | ~4.6 | ~4.2 | 5.36–5.96 | 4.70–5.23 |
| `feedback-*-text` | ~6.0 | ~5.5 | 6.59–10.14 | 6.59–8.90 |

**Rules:**
- Body-size text (anything under 24px, or under 18.66px bold) may only use `text-primary` or `text-secondary`. Those are the only tiers that clear WCAG AA (4.5:1) on every surface in both themes.
- `text-tertiary` and `text-muted` do not clear AA for body text on any surface. They are for large text (3:1) and for non-text graphics such as spinner blades and progress fills, where WCAG 1.4.11 asks for 3:1. Components MUST NOT use them for essential text.
- `text-disabled` is exempt: WCAG 1.4.3 excludes inactive components.
- A border token MUST NOT resolve to the same value as `surface-primary` or `surface-secondary` in either theme. Dividers are allowed to be subtle — the light theme's are around 1.13:1 — but a border that equals the surface it sits on is not subtle, it is absent. The dark theme had `border-secondary` and `surface-secondary` both on `neutral-900`, so every divider drawn on a card disappeared.
- The same rule reaches JavaScript. `@cocso-ui/react` exports `colors`, which mixes semantic tokens (`colors.textSecondary`, redefined by the dark theme) with raw ramp values (`colors.primary600`, deliberately not redefined) under one flat namespace. A ramp value passed as a text color keeps its lightness while the surface behind it flips, so it must not be used for text in a themed app.
- A fixed-hue `interactive-*` token is a fill, not a text color. The dark theme leaves `interactive-danger`, `-success`, `-warning` and `-info` alone on purpose — a saturated accent reads on either surface when it is a filled area. As a foreground the same values run backwards: on the dark `surface-primary`, `interactive-info` is 4.05:1 and `interactive-info-active`, the pressed-fill step, is 1.74:1. Link painted its text and its hover state with exactly those two, so hovering a link nearly erased it. The `-text` forms (`interactive-primary-text`, `interactive-info-text`, `interactive-info-text-hover`) carry the light theme's values and flip in the dark one; use those for text.
- `interactive-primary` and `text-on-primary` are a pair, and a consumer overriding one must override both. Checkbox draws its glyph with `text-on-primary` on an `interactive-primary` fill; an app that rebrands the fill without the glyph gets white-on-white. An app that rebrands both — fill and foreground together — stays correct in either theme.
- Status colors: use the 600-level token for text (`feedback-danger-text` and friends) and reserve the 500-level for filled surfaces, where the contrast that matters is against the white foreground on top. The 500 level clears AA on white by a margin under 0.1 and drops below it on every other surface — 4.17 on `surface-secondary` and 3.70 on `interactive-primary-subtle`, the worst of the tints. `Link` and `StockQuantityStatus` both painted body text with it and now use the text level.
- Contrast is measured against every surface text lands on, not just the page and the cards: the tints a component paints and then writes on (`feedback-*-subtle` behind an Alert or Badge, `interactive-primary-subtle`) are darker than a card in the light theme, and checking only the page understated the floor by 0.47.
- The `feedback-*` base tokens step one level up the ramp in the dark theme (500 → 400). The 500 level is tuned against white and lands at 3.96–4.05 on the dark `surface-primary`, under AA, which is what `StockQuantityStatus` hit — it paints body-size text directly with `feedback-info`, `feedback-danger` and `feedback-success-muted`. The 400 level clears AA on both dark surfaces without shifting hue; the 300 level clears it too but washes out to pastel, and a pastel red does not read as danger. In the dark theme `feedback-success` and `feedback-success-muted` therefore resolve to the same primitive: the ramp has no quieter green that still clears AA at body size, and no surface renders the two together.
- A foreground for a fill MUST NOT flip with the theme unless its fill flips too. `text-on-primary` flips because `interactive-primary` flips; the fixed-hue fills (`interactive-success`, `-danger`, `-info`, `-warning`) keep their value in both themes, so they have their own `text-on-*` foregrounds that are identical in light and dark. Pairing a flipping foreground with a fixed fill put near-white text on bright amber at 1.67:1.
- An interactive state that darkens a fill without moving its foreground walks the pairing toward the threshold. `button` `secondary` crossed it on hover and again when pressed, so its label steps to `text-primary` for both.
- There is no third AA-conformant text tier, and adding primitives would not create one. The lightest grey clearing AA on white and on the worst tint is `#686868`; `text-secondary` is `#58616a`. Nothing perceptibly different fits between them. Body text has two tiers, `text-primary` and `text-secondary`, and that is the whole set — see Roadmap.
### Radius Scale

`tailwind4.css` exports `--radius-1` … `--radius-6` and `--radius-full`, aliased to the `--cocso-radius-*` tokens. Tailwind's own `--radius-xs` … `--radius-4xl` defaults are **not** cleared, so both namespaces resolve in consumer apps and the first six steps land on the same pixel values at a 16px root font size:

| cocso | value | Tailwind default | value |
|---|---|---|---|
| `rounded-1` | `2px` | `rounded-xs` | `0.125rem` |
| `rounded-2` | `4px` | `rounded-sm` | `0.25rem` |
| `rounded-3` | `6px` | `rounded-md` | `0.375rem` |
| `rounded-4` | `8px` | `rounded-lg` | `0.5rem` |
| `rounded-5` | `12px` | `rounded-xl` | `0.75rem` |
| `rounded-6` | `16px` | `rounded-2xl` | `1rem` |

They are not interchangeable:

- `rounded-3` resolves to `var(--cocso-radius-3)`, so a consumer or theme override of the token reaches it. `rounded-md` is a frozen `rem` literal that no token override can reach.
- Recipes address radius as `radius-1` … `radius-6`, so component corners already follow the cocso scale. App surfaces authored with Tailwind defaults drift from component corners whenever the root font size changes.

**Rule:** app and consumer code uses the cocso scale (`rounded-1` … `rounded-6`, `rounded-full`). Do not mix the two names on one element — `rounded-4 rounded-full` leaves the winner to stylesheet order.

Aliasing Tailwind's radius names onto the cocso tokens so both spellings track the same variable would remove the divergence at the source. That is a change to `@cocso-ui/baseframe` codegen (`tailwind4.css` is generated from `baseframe-sources`, with a golden snapshot test), not a hand edit — tracked in Roadmap.

### Theming Entry Point

`--cocso-color-primary-50` … `--cocso-color-primary-950` is the supported entry point for rebranding. The primitive `primary-*` ramp is aliased to the `neutral-*` ramp by default, which is a deliberate monochrome default — not a placeholder. Consumers that want a branded accent redefine the ramp in their own `:root` **after** importing `@cocso-ui/css/token.css`:

```css
@import "@cocso-ui/css/token.css";

:root {
  --cocso-color-primary-50: var(--cocso-color-info-50);
  /* … through 950 */
}
```

Every semantic `interactive-primary*`, `focus-ring`, and component-scoped custom property derives from that ramp, so a single override propagates to Button, Badge, Checkbox, RadioGroup, Pagination, and focus rings without touching component class names.

**Contract:** no component may hardcode a primitive `primary-*` value in a CSS Module. A themable value must be emitted as a component-scoped custom property from the recipe (`--cocso-<component>-<property>`) and read by the CSS Module, so the ramp override reaches it. See the Component Override Contract in `AGENTS.md`.

## Interfaces

Package exports:

| Export path | File | Description |
|---|---|---|
| `@cocso-ui/css/token.css` | `token.css` | Design token custom properties |
| `@cocso-ui/css/tailwind4.css` | `tailwind4.css` | Tailwind v4 theme |
| `@cocso-ui/css/*.css` | `*.css` | Any CSS file in package root |

## Storage

Static CSS files only. No runtime state.

## Security

No scripts or network access. Pure CSS file distribution.

## Logging

Not applicable.

## Build and Test

No build step. Files are published as-is.

```sh
# Lint
pnpm --filter @cocso-ui/css lint
```

## Roadmap

- ~~Semantic color token layer~~ — Complete. 52 semantic color tokens, all 19 recipes migrated.
- ~~Semantic shadow + motion token layer~~ — Complete. 5 shadow tokens + 11 motion tokens (5 duration + 6 easing). All CSS modules migrated.
- Typography semantic tokens — requires recipe type system changes (`fontSize: TypographyTokenRef | number`). Separate PR.
- Document token inventory in `apps/website`.
- Add dark mode overrides for semantic tokens via `light-dark()` CSS function or `[data-theme="dark"]` attribute.
- Input/select/OTP ring+elevation composite shadow patterns — needs dedicated semantic tokens (follow-up).
- Remove `--cocso-z-index-dialog-content` (250). No component uses it, it is absent from the documented z-index scale, and it reads as the layer to reach for when a floating surface needs lifting — which drops tooltips below popovers. Removing a published token is breaking, so it waits for the next major.
- ~~A third AA-conformant text tier.~~ **Not achievable — closed.** The band is too narrow to hold one. Measured against the surfaces text actually lands on, the lightest grey that clears AA on both white and `interactive-primary-subtle` (the worst tint, `neutral-100`) is `#686868` — 5.57 and 4.54. `text-secondary` is `#58616a` at 6.30 and 5.13. A third tier would have to live between those two, and they are not visually distinguishable, so it would duplicate `text-secondary` rather than sit below it. This is not a matter of the ramp lacking a step; there is no room for the step. `text-tertiary` and `text-muted` stay non-text tokens, and `packages/react/src/test/module-css-contrast.test.ts` now enforces that per use rather than exempting the tokens wholesale.
- Alias Tailwind's `--radius-xs`…`--radius-4xl` onto the `--cocso-radius-*` tokens in `baseframe` codegen, so both spellings resolve to one variable. Removes the duplicate radius namespace at the source; changes what `rounded-md` resolves to for existing consumers (identical at a 16px root font size), so it needs a minor release and a consumer note.

## Open Questions

- None at this time.
