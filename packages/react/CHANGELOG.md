# @cocso-ui/react

## 1.12.3

### Patch Changes

- a682e5e: Motion tokens take the rhythm MedicalDB settled on across its service site and admin, so the app can drop its own copy and use these.
  
  - `duration-fast` 0.15s → 0.12s: a press or hover answers the moment the hand lands.
  - `duration-slow` 0.25s → 0.28s: a change of height (an accordion, a dialog) has room to read as one motion.
  - `easing-entrance` `cubic-bezier(0.16, 1, 0.3, 1)` → `cubic-bezier(0.22, 1, 0.36, 1)`: still fast out and soft to rest, with a less abrupt first frame.
  - New `easing-in-out` `cubic-bezier(0.65, 0, 0.35, 1)`, for a shape changing in place (a height following its content).
  - New `easing-spring` `cubic-bezier(0.34, 1.56, 0.64, 1)`, a slight overshoot for one small thing such as an icon.
  
  `duration-normal`, `duration-decorative*`, `easing-default`, `easing-soft` and `easing-accordion` are unchanged. Components keep the tokens they use; buttons, checkboxes, links and inputs answer 30ms sooner, and dialogs and accordions take 30ms longer. Swift and Kotlin tokens carry the same values (`VERSION_NAME` 1.0.26).

## 1.12.2

### Patch Changes

- c3c29d0: Two new semantic tokens for text on `surface-inverse`: `text-on-inverse` (light `white`, dark `neutral-950`) and `text-on-inverse-secondary` (light `neutral-300`, dark `neutral-600`).
  
  `surface-inverse` flips with the theme, but nothing written on it did. The Tooltip painted its text with `surface-primary`, which is right by coincidence and wrong by role, and an app with a dark footer had to reach for raw `white` and `neutral-300`, which stay light when the inverse surface turns white in the dark theme. Both new tokens follow the surface: 18.43 / 9.19 on the light `neutral-950`, 18.43 / 6.30 on the dark `white`. `contrast.test.ts` checks both against `surface-inverse` in both themes.
  
  The Tooltip now uses `text-on-inverse`. It renders the same in both themes.

## 1.12.1

### Patch Changes

- 0502a74: Skeleton: drop the edge fade added in 1.11.0. Faded edges made thin placeholders (a 12–16px text line in a table) read as washed out, so a skeleton is a solid fill with its radius again. `--cocso-skeleton-edge-fade` is no longer read.

## 1.12.0

### Minor Changes

- d10fda0: New components ported from the COCSO web apps' internal UI package, rebuilt on cocso tokens with accessible names, keyboard support and contrast-checked colours:
  
  - `EmptyState`: a dashed frame for an empty, loading or failed region outside a table, with an optional title, description, leading content and action.
  - `SelectionChip`: a pill toggle above a multi-select list that selects or clears a group at once (`aria-pressed`).
  - `LoadingOverlay`: a fixed full-viewport layer with a spinner and message that blocks pointer input while a long task runs.
  - `CopyButton`: an icon button that copies `text` to the clipboard and briefly shows a check mark; overridable labels and success/error callbacks.
  - `SegmentedControl`: one choice among 2–3 options in a pill track, a radio group operable with Tab and the arrow keys.
  - `NumberInput`: an `Input` for amounts that groups thousands as you type, keeps the caret in place and reports `number | null`.
  - `FormField`: a label beside its control on one line, stacking on phones, with the label tied to the control (`FormField.Label`, `.Input`, `.InputTrigger`, `.Value`, `useFormField`).
  - `SectionHeader`: a section heading with actions on the same line that fold behind a toggle when the row gets narrow.
  - `InfoPopover`: an info icon that opens a labelled explanation in a Popover.
  - `SummaryCard`: a dashboard figure with icon, label and a value that can link to the list behind it.
  - `FileUploader`: a drag-and-drop or click-to-pick area on a real, keyboard-reachable file input; checks type, size and count and lists chosen files as removable `FileRow`s.
- d10fda0: Additive props so apps can drop their own copies:
  
  - `Skeleton`: `circle` (shorthand for `variant="circular"`) and `width` / `height` (a number is px).
  - `Card`: `gap` and `render` props, and `Card.Header` / `Card.Title` parts.
  - `Breadcrumb`: an `items` data API (the last step is `aria-current="page"`) and `renderLink` to render steps through a router link.

## 1.11.0

### Minor Changes

- 2ae6d29: DateTimePicker: press the year and month in the header to open the same year-and-month grid DayPicker has. Pick a month to return to its days with the time list; years page with the arrows, and months outside `minDate` / `maxDate` are disabled. Moving around does not change the value.
- 2ae6d29: Skeleton: the edges fade from transparent into the fill, so a placeholder blends into the surface it sits on instead of ending in a hard outline. Each side fades over `--cocso-skeleton-edge-fade` (12px, capped at a quarter of the side); a circle fades from its rim. Set `--cocso-skeleton-edge-fade: 0px` to restore hard edges.

## 1.10.1

### Patch Changes

- cd44f94: The Switch's off track is a solid gray fill, and neither the track nor the thumb draws an outline.
  
  The off track was a pale `surface-neutral` with two 1px rings: `border-control-muted` around the track and `border-on-control` around the thumb. Next to each other they read as one heavy dark outline, louder than the label beside it.
  
  It now uses `interactive-control-off`, a new semantic token: light `neutral-450` (3.75 on the page and the white thumb, 3.44 on a card), dark `neutral-400` (5.98 against the dark thumb and page, 5.25 on a card). Unchecked hover uses `interactive-control-off-hover` (light `neutral-500`, dark `neutral-300`), which moves away from the page in both themes. `contrast.test.ts` checks both fills against the page, a card and the thumb.
  
  `border-control-muted` and `border-on-control` stay exported; nothing in the library uses them any more.

## 1.10.0

### Minor Changes

- 15ba62f: DayPicker: press the year and month in the header to open a year-and-month grid in the same panel. Pick a month to return to its days; years page with the arrows, and months outside `minDate` / `maxDate` are disabled. Moving around does not change the value.

## 1.9.4

### Patch Changes

- a451be5: The DayPicker calendar fills its panel instead of leaving an empty band on the right.
  
  The panel has a 260px minimum width and the calendar inside it was the library's `inline-block`, sized to its own content, which is narrower. The calendar sat at the left of the panel and the difference showed as a wide blank strip to the right of Saturday. The calendar is now a full-width block, so the header and the week rows spread to both edges of the panel.

## 1.9.3

### Patch Changes

- b3a9290: The DayPicker and DateTimePicker panels no longer jump above its trigger while paging months.
  
  A month spans five or six weeks, so the calendar's height changed as you paged. When the taller month left too little room below the trigger, the Popover positioner flipped the panel above it — mid-interaction, under the pointer that had just pressed "next". The calendar now always draws six weeks (trailing days of the next month fill the sixth row, as leading and trailing days already do), so its height is constant and it stays where it opened. DateTimePicker draws the same calendar and gets the same fix.

## 1.9.2

### Patch Changes

- 914874b: The Switch's track draws a lighter edge, and a correct one in the dark theme.
  
  The track used `border-strong`, a token chosen by measuring a boundary against the page and a card. That is right for an `Input`, whose fill is the page's own colour, and wrong for a track, which encloses a fill of its own: the boundary has three neighbours, not two. Measured against all three, `border-strong` is 4.51 / 4.13 / 3.67 in the light theme — passing, and heavy enough that an 18px toggle read as loudly as the body text beside it, which on a screen for choosing between prices is the wrong thing to notice first.
  
  It now uses `border-control-muted`, the lightest value clearing 3:1 on all three: 3.75 / 3.44 / 3.06. Its light value is `neutral-450`, a new half step on the neutral ramp — the gap between 400 and 500 is the one place a boundary needs a value and cannot find one, since `neutral-400` is 2.71 against the track fill.
  
  In the dark theme this is a fix rather than a preference. `border-strong` is `neutral-500` in both themes and measures **2.68** against the dark track, so the track's own boundary has been under the bar there for as long as it has existed — nothing had measured a boundary against the thing it encloses. It flips to `neutral-400` at 3.92.
  
  `contrast.test.ts` now checks this token against the enclosed fill as well as the page and the card.

## 1.9.1

### Patch Changes

- 269c88c: A page number wider than two digits no longer overruns its box. `Pagination` drew every item as a fixed 32px square, so a four-digit page overflowed it: the labels ran together with no gap between them and the current page's filled pill clipped its own number. Any catalogue past a thousand pages rendered that way.
  
  The arrow keeps its fixed square, since it holds an icon. The number's box now has a minimum rather than a fixed width, with inline padding and no wrapping — a single digit stays the same 32px square it has always been, and only a wider number grows the box: 32px at one digit, about 45 at four.
- 269c88c: The Switch's off thumb draws a lighter edge. It used `text-secondary`, a text colour, which measured 5.13:1 against the off track — 1.7× what WCAG 1.4.11 asks of a boundary, so an 18px toggle read as heavy as the body text beside it and pulled the eye off the values it sat next to.
  
  It now uses `border-on-control`, a new semantic token for a boundary drawn on a control's own fill rather than on the page. It has to flip where `border-strong` does not, because the surface it sits on — the off track — is light in the light theme and dark in the dark one: `neutral-500` is 3.67:1 on the light track, `neutral-400` is 3.92:1 on the dark one. The inverse pairing fails both ways, which is why the existing `text-tertiary` could not serve it.
  
  The track's own border is unchanged. `neutral-500` is already the lightest step on the ramp that clears 3:1 against both the page and the grey band, so there is nothing lighter to move it to.

## 1.9.0

### Minor Changes

- 380f7f6: `FileRow`: one chosen or stored file, on the same line as the inputs around it. A name that truncates rather than wraps, and a slot for whatever controls the file needs — download, print, remove.
  
  Its height, inline padding, font size and corner come from the `input` recipe, the way `InputTrigger`'s do, so a file row and the field beside it start their text on the same line by construction. Two apps had already built this shape from numbers measured off a rendered field; those numbers drift the first time the input scale moves.
  
  No fill — a row shows something already decided, it is not a box to type in — and the edge is drawn with `border-strong`, the same token the input recipe defaults to, at 4.51:1 on the light page and 4.09:1 on the dark one. `error` draws that edge in `feedback-danger` (4.56:1 / 5.64:1). The invalid state and its message belong to `Field`, which already owns both.

## 1.8.1

### Patch Changes

- 12f3721: `DayPicker`, `MonthPicker` and `DateTimePicker` announce their calendar correctly. All three held it in a `Dropdown`, whose popup is a menu: `role="menu"`, whose required children are `menuitem`s, which a grid of days does not have. A screen reader was told a menu and found nothing in it, and axe called it a critical `aria-required-children`. The panel is a `Popover` now — a dialog with the label it already carried.
  
  Two more the same panel was hiding: the month and year arrows are icon-only buttons and had no accessible name, so they announced nothing; they are labelled now. And a day from the neighbouring month is still selectable, but was drawn at `opacity: 0.4`, which multiplied whatever colour the cell had and put the weekend red near 2:1 — it now takes a token that stays legible.
  
  Visually the panel is unchanged apart from those neighbouring-month days, which read grey rather than faded. Its padding, corners and overflow no longer depend on which stylesheet a consumer's bundle happens to load first.

## 1.8.0

### Minor Changes

- f9acb17: `DateTimePicker`: a date and a time from one trigger and one popover, beside `DayPicker` and `MonthPicker`. A date click keeps the popover open — a date alone is not a value — and `onValueChange` fires when the time is picked. `minDate`/`maxDate` bound the time list on their own day only, so a caller does not compute `minTime`/`maxTime` for every other day. Props follow `DayPicker`'s, plus `timeCaption`, `timeIntervals`, `minTime`, `maxTime` and `filterTime`.

## 1.7.0

### Minor Changes

- 9856f3e: A disabled button is drawn, not faded. `opacity: 0.4` over the whole control took the label down with the fill — a disabled primary button's label measured 1.76:1, on the two screens that open the mobile app. The `button` recipe gains a `disabled` state, and two semantic tokens carry it: `interactive-disabled` for the fill and `text-on-disabled` for the ink, 5.13 in light and 6.03 in dark. See-through variants keep their background and change only their ink.

## 1.6.0

### Minor Changes

- 88cd4b0: `Button` gains `variant="surface"`: the outline's border with a `surface-primary` fill, for a button that has to sit above a page that is not white. `outline` and `ghost` are see-through, which reads as a white pill on a white page and as nothing on a tinted one, so a caller wanting the raised look had to paint a slab behind the button and size it to the pill by hand. Hover and pressed states match `outline`.

## 1.5.0

### Minor Changes

- b334542: `Button` gains `variant="error-outline"`: `error-ghost` with a 1px `feedback-danger-border` edge, for the entry to an action that cannot be undone, with the red fill left for the confirmation that follows. Hover and pressed states match `error-ghost`.

  `Spinner`'s `white` variant is white in both themes. It was `surface-primary`, which turns near-black in dark — invisible on the dark backgrounds the docs recommend it for, and a dark spinner on the red, green and blue buttons whose labels stay white. A new `on-primary` variant carries the old behaviour where it was right: the ink on a primary fill, which follows the fill between themes. A loading `primary` button now shows `on-primary`; `success`, `error` and `info` show `white`.

## 1.4.4

### Patch Changes

- 8c3aac4: Two colour fixes the mobile app found.

  `button`'s `ghost` variant is see-through. It filled `surface-primary`, which is invisible on a white page and a white pill on anything else — next to `error-ghost`, which is already `transparent`, the two read as different weights. The hover state still fills `surface-secondary`, so nothing changes on a white page.

  The cocso brand's `interactive.primary-muted` is `info-200` in light and `info-700` in dark. It was `info-500` in both, which is the same value the brand gives `interactive.primary` in light: a muted control was pixel-for-pixel a live one. The base tokens had the relationship right; only the brand overlay lost it.

- Updated dependencies [8c3aac4]
  - @cocso-ui/css@1.9.1

## 1.4.3

### Patch Changes

- 56b36fb: `button` and `badge` recipes carry the label weight (`medium`, 500). The web already drew both at 500 — the button from `button.tsx`'s `weight` default, the badge through `<Typography weight="medium">` — but neither value was in the recipe, so the SwiftUI and Compose views could not read it and drew the button at 400 and the badge at 600. The generated CSS gains `--cocso-button-font-weight` / `--cocso-badge-font-weight`; no visual change on the web.

## 1.4.2

### Patch Changes

- cf341f1: `radio` recipe: a selected radio keeps the page's fill and takes `interactive-primary` on its ring — what the web has always drawn through `[data-checked]`. The recipe had filled the whole circle with the primary, a value the web never read and the mobile views did, so a selected radio was a solid disc there. No visual change on the web.

## 1.4.1

### Patch Changes

- 9f69341: `dialog` recipe: drop the `height` values. The web never read `--cocso-dialog-height` (the module CSS caps at 85vh), and the mobile views did, so a two-line dialog came out 260 tall. No visual change on the web.

## 1.4.0

### Minor Changes

- d0ff69b: `Card` and `Button` gain `variant="glass"`: `surface-glass` over a 16px `backdrop-filter` blur with a `border-glass` edge, `text-primary` ink; the button thins to `surface-glass-active` on hover and press. The same variant reaches SwiftUI (on `.ultraThinMaterial`) and Compose (composited over the page surface, so it reads as a solid there) from the recipe.

### Patch Changes

- Updated dependencies [d0ff69b]
  - @cocso-ui/css@1.7.0

## 1.3.3

### Patch Changes

- 45be30f: 꺼진 스위치의 손잡이에 테두리가 생깁니다.

  손잡이가 어디 있는지가 이 컨트롤의 상태 자체인데, 꺼진 트랙(`surface-neutral`)
  위의 손잡이(`text-on-primary`)는 1.25:1 이라 경계가 보이지 않았습니다 — WCAG
  1.4.11 이 3:1 을 요구하는 대상이 그것입니다.

  색 하나로는 풀리지 않습니다. 켜진 트랙과 꺼진 트랙이 명도의 양 끝이라 둘 다에서
  3:1 을 넘는 중립색이 없습니다. 켜진 손잡이는 이미 18:1 이므로 테두리는 꺼진
  상태에만 붙고, 값은 레시피가 정합니다. 렌더 결과로 링 대 트랙 3.58, 링 대 손잡이
  4.47 입니다.

## 1.3.2

### Patch Changes

- ec600a7: `Input`과 `Select`의 쉬는 테두리 값을 레시피로 옮겼습니다.

  두 컴포넌트의 CSS 는 레시피가 주는 `border-primary`(흰 배경 1.54:1)를 무시하고
  `border-strong`(3.08:1)을 직접 그리고 있었습니다 — WCAG 1.4.11 근거 주석과 함께.
  레시피가 그 값을 갖게 했으므로 웹 렌더링은 그대로이고, 레시피에서 값을 받는
  Figma·iOS·Android 가 웹을 따라옵니다.

## 1.3.1

### Patch Changes

- 6edabbc: `ButtonSize` 타입에 `"x-large"` 가 빠져 있던 것을 고쳤습니다. 1.3.0 은 CSS 와
  CHANGELOG 로는 `size="x-large"` 를 내보내면서 타입은 `x-small` 에서 끝나, TypeScript
  에서는 릴리스 노트가 설명한 기능이 타입 에러였습니다. 레시피의 키를 손으로 옮긴
  union 이 레시피를 따라가지 않은 것이고, 이제 모든 레시피 컴포넌트의 inline union
  을 레시피와 대조하는 테스트가 있습니다 (이전에는 둘만 보고 있었습니다).

## 1.3.0

### Minor Changes

- 92997e4: Button 에 `size="x-large"` (56px) 를 추가했습니다. 화면 하단을 차지하는 전폭 CTA 를
  위한 크기로, `cocso/mobile` 이 손으로 그리던 높이입니다. 세 플랫폼이 같은
  레시피에서 받습니다.

### Patch Changes

- b95a5a6: `Button size="x-large"` 의 모서리 반경이 크기에 따라 16px 로 커집니다 (x-small 6, small–large 8 의 진행을 잇습니다).

## 1.2.5

### Patch Changes

- cb5f977: 컨트롤의 테두리가 WCAG 1.4.11 의 3:1 을 넘도록 했습니다.

  `--cocso-color-border-strong` 이 `neutral-400` 에서 `neutral-500` 으로 한 단계
  내려갑니다. 이전 값은 페이지 위 3.08:1, 카드 위 2.82:1 로 — `strong` 이라는
  이름이 약속하는 기준을 넘지 못했습니다.

  입력·셀렉트·입력 트리거·OTP 슬롯·체크박스·라디오·스위치가 쉬는 상태에서
  `border-strong` 을 씁니다. 이전에는 `border-secondary`(흰 배경 1.23:1, 카드 위
  1.13:1)라 컨트롤의 경계가 보이지 않았고, 포커스를 받아야만 어디 있는지 알 수
  있었습니다.

  포커스는 `focus-ring` 으로 옮깁니다. 쉬는 상태가 `border-strong` 이 된 이상
  포커스도 같은 토큰이면 포커스 표시가 사라집니다(2.4.7).

  스위치는 꺼진 트랙이 `surface-neutral` 이라 페이지 위 1.23:1 이었습니다. 레시피가
  테두리를 갖게 되어 세 플랫폼이 같은 값을 그립니다.

  시각적으로 입력·체크박스·셀렉트·스위치의 외곽이 눈에 띄게 진해집니다.

- cb5f977: 단위를 받지 않는 CSS 속성에 붙던 `px`를 제거했습니다.

  `font-weight: 700px`는 유효하지 않은 선언이라 브라우저가 통째로 버립니다. 생성된
  `typography.css`·`pagination.css`가 그 값을 내보내고 있었고, `spinner.css`는 날
  개수를 `--cocso-spinner-blades: 10px`로 내보내고 있었습니다.

  **정정 (이 항목의 첫 판은 틀렸습니다):** 처음에는 이 때문에 배포된 제목과 활성
  페이지네이션 항목이 굵게 표시되지 않았다고 적었습니다. 사실이 아닙니다.
  `Typography`와 `Pagination`은 생성된 CSS를 import하지 않고 — 굵기는 `weight`
  prop이 인라인 변수로, 페이지네이션은 자체 모듈 CSS가 정합니다 — `Spinner`는
  생성 CSS를 import하지만 날 개수를 TS 지오메트리에서 읽습니다. 잘못된 선언은
  아무 컴포넌트도 소비하지 않는 아티팩트 안에만 있었고, 화면에 보이는 회귀는
  없었습니다. 생성기와 아티팩트가 잘못된 CSS를 내보내던 것을 고친 것이 이 변경의
  전부이며, 그 문장을 검증 없이 적은 것은 제 실수입니다.

  숫자를 길이로 바꾸는 것은 거의 모든 속성에서 맞지만 `font-weight`, `z-index`,
  `opacity`, `line-height`처럼 맨 숫자를 받는 속성에서는 틀립니다. 이제 속성 이름을
  보고 결정합니다.

  같은 레시피에서 나온 모바일 쪽 출력은 이 값들을 처음부터 맞게 다루고 있었고,
  두 출력을 대조하다가 드러났습니다.

- Updated dependencies [cb5f977]
- Updated dependencies [cb5f977]
  - @cocso-ui/css@1.5.2

## 1.2.4

### Patch Changes

- d527924: Give `OneTimePasswordField` an accessible name.

  Its hidden input is the control, and it had no name — a screen reader reached an
  unlabelled text field. It defaults to `"One-time code"` now, the way `Spinner`
  defaults to `"Loading"` and `Progress` to `"Progress"`; a caller passing
  `aria-label` overrides it. The component exists for one-time codes, so a default
  name is meaningful here where a generic one would not be.

  Found by running axe over every story in a real browser.

## 1.2.3

### Patch Changes

- ddf2417: Lift `Checkbox` and `Switch` to the minimum pointer target size.

  Measured in a browser: the row was 21px tall at the small size, under the 24px
  WCAG 2.2 SC 2.5.8 asks of a pointer target. The visual box is 14–18px and the
  label toggles the control, so the row is what a pointer has to hit.

  The wrapper takes a 24px minimum height, which lifts the target without
  touching the box — it stays the size it was drawn. Only the small size moves,
  by three pixels; medium was already 24 and large 27.

## 1.2.2

### Patch Changes

- 6540f5f: Honour `prefers-reduced-motion`, and mirror spacing in RTL.

  Seventeen CSS Modules animate; three respected the reduced-motion preference.
  The other fourteen ran their transitions and pulses regardless — including
  `Skeleton`, whose whole appearance is a loop. Motion here is decoration, so
  every one of them now stops when the preference is set.

  `Button` put its icon gap on `margin-right`, `Select` its chevron on `right`,
  `Input` its reveal button on `right`, `Field` its optional marker on
  `margin-left`, `Dialog` its close button on `right`. All of those land on the
  wrong side in an RTL document; they are logical properties now. Physical sides
  are kept where the side is a placement fact rather than a text one — a Popover
  arrow under `[data-side="left"]` stays physical.

## 1.2.1

### Patch Changes

- a418350: Give `Progress` an accessible name.

  It rendered `role="progressbar"` with nothing naming it, so a screen reader
  announced a bar and nothing about what it measures — the role is invalid
  without a name. A `label` prop now defaults to `"Progress"`, the way `Spinner`
  defaults to `"Loading"`, and the caller can override it.

  Found by adding an axe check over every exported component, which nothing had
  before: the guards here all measured colour, and this is a dimension none of
  them looked at.

## 1.2.0

### Minor Changes

- 8a651b6: Add an opt-in password reveal button to `Input`.

  `<Input type="password" passwordToggle />` renders a button that switches the
  field between `password` and `text`. It is opt-in rather than inferred from the
  type, so an existing password field does not grow a button on upgrade.

  - The `type` attribute is toggled, not a style. Browsers key password save and
    autofill off `autocomplete`, so switching between `password` and `text`
    leaves them alone.
  - The button is `type="button"` and does not submit a surrounding form.
  - It overlays the field rather than wrapping it, and the caller's `className`,
    `ref` and `style` still reach the `<input>`. The wrapper exists only when the
    toggle does, so nothing changes for an `Input` without it.
  - The icon uses `text-secondary` — 6.30:1 light, 5.98:1 dark.
  - `aria-label` reflects the current state and the button carries `aria-pressed`.
  - `padding-inline-end` reserves the button's column so a long value never runs
    underneath it.

  Proposed by a consumer who had rebuilt it outside the library to get the
  behaviour.

### Patch Changes

- Updated dependencies [4af82b5]
  - @cocso-ui/css@1.5.1

## 1.1.6

### Patch Changes

- 144c7f0: Fail if a component or CSS Module lands where the component guards do not look.

  `module-css-tokens`, `module-css-contrast` and `component-tsx-colors` all scan
  `src/components`. Inside it they widen on their own; outside it they see
  nothing, and nothing said so. Nothing lives outside it today — this asserts
  that rather than assuming it, because the day something does is the day all
  three go quiet at once.

  No runtime change.

## 1.1.5

### Patch Changes

- 3248bbc: Paint StockQuantityStatus with the text-level status tokens.

  All three states used the `feedback-*` base — the fill level, which clears AA
  on white by under 0.1 and misses it everywhere else: 4.17–4.19 on a card and
  3.70–3.72 on `interactive-primary-subtle`. They now use `feedback-*-text`,
  which clears every surface in both themes. `Link` moves with them via
  `interactive-info-text`.

  With this, no recipe in either theme paints text below AA on any surface,
  `text-disabled` aside, which WCAG 1.4.3 exempts.

- 30e8738: Enforce the "no body text in `text-tertiary`" rule per use rather than per
  token.

  `module-css-contrast.test.ts` exempted `text-tertiary` and `text-muted`
  outright, which turned the rule off inside the check meant to enforce it: they
  are exempt precisely because they miss AA everywhere, so nothing stopped a new
  component painting body text with one. The two existing uses — the breadcrumb
  separator glyph and the Select chevron — are non-text graphics and stay exempt
  by name. Any new use has to justify itself.

  No runtime change.

- Updated dependencies [3248bbc]
  - @cocso-ui/css@1.5.0

## 1.1.4

### Patch Changes

- 739aefd: Stop StockQuantityStatus drawing a light grey track in the dark theme.

  Its indicator wrote `fill="#D9D9D9"` into the SVG six times — the unfilled part
  of the capsule, which resolved to `#dfdfdf` and stayed there when the theme
  flipped, leaving a bright track behind the status colour on a dark surface. It
  now reads `surface-neutral` from the CSS Module, within a shade of the old
  light value and correctly dark in the dark theme.

  Adds a guard so this class of defect stops reaching components: a component's
  `.tsx` may name a semantic token and nothing else — no raw ramp entry from
  `colors`, no colour literal, in an inline style or an SVG attribute. Checkbox,
  Switch and StockQuantityStatus had each done it, and all three were found by
  eye.

## 1.1.3

### Patch Changes

- 0d348ee: Make the documented override path reachable, and fix three foregrounds it hid.

  Generated variant rules carried two classes — `.cocso-button.cocso-button--variant-outline`,
  specificity (0,2,0) — while the `--cocso-<component>-<property>` custom
  properties they define are what the Component Override Contract points
  consumers at. A consumer's single class is (0,1,0) and lost, so the documented
  entry point required `!important`; and because a module paints its base and
  hover states with two separate `background-color` declarations, an `!important`
  fill also deleted the hover state. Modifier classes are now wrapped in
  `:where()`, so every generated rule sits at the component class's specificity
  and a single consumer class wins with no `!important` and no collateral loss.

  Auditing the CSS Modules — which no contrast check had ever looked at — turned
  up three foregrounds:

  - `Field` painted validation messages with `feedback-danger`, the fill level,
    at 4.18:1 on `surface-secondary` in the light theme. Now `feedback-danger-text`.
  - `DayPicker` and `MonthPicker` used `surface-primary` as the foreground on an
    `interactive-primary` fill. Correct in the stock themes by coincidence, but
    the pair a consumer rebrands is `interactive-primary`/`text-on-primary`, so a
    rebranded fill left the foreground tracking the page — 3.23:1 in the dark
    theme against a blue fill, where `text-on-primary` is 5.70:1.

## 1.1.2

### Patch Changes

- b766293: Fix Link disappearing on hover in the dark theme.

  Link painted its text with `interactive-info` and its hover state with
  `interactive-info-active`. Both are fill tokens the dark theme leaves alone by
  design, and as text on the dark `surface-primary` they measured 4.05:1 and
  1.74:1 — hovering a link nearly erased it. It now uses
  `interactive-info-text`/`-text-hover`, which flip: 8.35:1 and 11.49:1 in the
  dark theme, with the light theme's rendering unchanged.

  The contrast test that exists to catch this covered six of nineteen recipes and
  did not include Link. It now covers all nineteen.

- Updated dependencies [b766293]
  - @cocso-ui/css@1.4.0

## 1.1.1

### Patch Changes

- 1287ce0: Fix three colors that kept their light-theme value when the theme flipped.

  **Checkbox** pinned its glyph to `colors.white` in an inline style while its
  fill is `interactive-primary`, which the dark theme flips to `primary-50`. That
  is a white check on a near-white box — 1.09:1, so a checked box and an
  unchecked one looked the same. It now uses `text-on-primary`, which is white in
  the light theme (nothing moves there) and `neutral-950` in the dark one
  (16.89:1). Because the value was inline, a consumer could not override it from
  CSS.

  **Switch** pinned its unchecked track to `colors.neutral100`, a raw ramp value,
  so the track stayed bright on a dark page. It now uses `surface-neutral`, which
  is `neutral-100` in the light theme and `neutral-800` in the dark one.

  **StockQuantityStatus** painted its `normal` state with
  `feedback-success-muted`, which is `success-400` and 3.09:1 on white — below AA
  for body-size text in the _light_ theme. It now uses `feedback-success`:
  4.57:1 in light, 5.96:1 in dark.

  `colors` gains `textOnPrimary` and `surfaceNeutral`, the two semantic tokens
  these fixes needed.

- Updated dependencies [1287ce0]
- Updated dependencies [1287ce0]
  - @cocso-ui/css@1.3.0

## 1.1.0

### Minor Changes

- 947e154: Make selection and focus colors themable, and add the Button/Badge/Typography variants that consumers were reproducing with `!important` utilities.

  **RadioGroup / Checkbox — tokens now actually reach the component**

  `RadioGroup.Item`, `RadioGroup.Indicator`, and the Checkbox focus ring hardcoded `--cocso-color-primary-950` inside CSS Modules, so a `--cocso-color-primary-*` override in a consumer `:root` did not reach them. The values now come from component-scoped custom properties emitted by the recipe:

  - `--cocso-radio-checked-color`, `--cocso-radio-border-color`, `--cocso-radio-bg-color`, `--cocso-radio-focus-ring-color`
  - `--cocso-checkbox-focus-ring-color`

  Both components also expose stable override hooks per the Component Override Contract: `data-cocso-component="radio-item"`, `"radio-indicator"`, `"checkbox"`, `"checkbox-control"`. Consumers matching content-hashed class names (`[class*='radio-group-module_item']`) can drop those selectors.

  Button, Link, Switch, and Pagination focus outlines now read `--cocso-color-focus-ring` instead of `--cocso-color-primary-950`. Same value in the light theme; the dark theme now gets a visible ring.

  **Button**

  - New `variant="neutral"` — filled neutral surface for quiet actions.
  - New `variant="error-ghost"` — destructive text/ghost action (transparent fill, danger text, tinted hover).
  - New `shape="sharp"` — square corners for menu rows and list items.
  - New `align` prop (`"center" | "start" | "between"`, default `"center"`) controlling label alignment.

  **Badge**

  - New `variant="primary-subtle"` — tinted background with primary-toned text, for lists where the filled primary badge is too loud.

  **Typography**

  - New `level` prop on `type="heading"` (`1`–`6`, default `2`) that selects the rendered `h1`–`h6` independently of the visual `size`, replacing `render={<h1>{title}</h1>}` for the common case.
  - `type="heading"` now accepts any size from the font scale in addition to the named steps, so `size={18}` is a heading rather than a reason to fall back to `type="custom"`. The named steps are unchanged. The scale has no section-heading step — `small` is 16, the same size as `body` `medium` — so consumers were reaching for `type="custom" size={18} weight="bold"`, which renders a `<p>` and drops the text out of the document outline.
  - Documented that Typography sets no colour of its own: without `color`, every mode inherits from the nearest ancestor that sets one. A consumer adding a dark theme found hardcoded ancestor colours surviving the switch at 1.14:1.

  **Tokens (`@cocso-ui/css`)**

  Added semantic tokens with light and dark values: `interactive-primary-subtle`, `interactive-primary-text`, `interactive-neutral`, `interactive-neutral-hover`, `interactive-neutral-active`, `interactive-danger-subtle-hover`, `interactive-danger-subtle-active`.

  The `--cocso-color-primary-*` ramp keeps its default alias to `neutral-*` — this release documents it as the supported theming entry point rather than changing it.

  **Floating positioner override hooks**

  `Dropdown`, `Popover`, and `Tooltip` now set `data-cocso-component="dropdown-positioner"`, `"popover-positioner"`, and `"tooltip-positioner"` on their `Positioner`. The positioner owns the stacking context, so a `z-index` on the popup alone is ignored — previously the only way to escape the z-index scale was matching a content-hashed class name (`[class*='_positioner__']`).

### Patch Changes

- 1f0ba5c: Fix text that ships below WCAG AA.

  **Dark theme**

  `text-on-primary` and `text-primary` are redefined by the dark theme, because `interactive-primary` is. The status fills are not — `interactive-success`, `-danger`, `-info`, and `-warning` keep their hue in both themes — so pairing a foreground that flips with a fill that does not put a near-white label on bright amber. `Button variant="warning"` rendered at **1.67:1** in dark mode; `success`, `error`, and `info` sat at ~4.0:1, and `Avatar` initials at 3.92:1.

  Fixed-hue fills now have foregrounds that do not flip: new `--cocso-color-text-on-success`, `-danger`, `-info` (white) and `-warning` (`neutral-950`), defined identically in both themes. `Avatar` initials move to `text-primary`.

  **Interactive states**

  A state that darkens a fill without moving its label walks the pairing toward the threshold. `Button` `secondary` crossed AA on hover (3.92:1 in dark) and when pressed (4.10:1 in light), so its label now steps to `text-primary` for both. `Button` `warning`'s pressed fill stops at the hover step: `interactive-warning-active` under the dark label is 3.96:1 and the amber ramp has no darker step that keeps the label readable.

  **Light theme**

  - `Field` rendered the "optional" marker in `text-tertiary` — 12px text at 3.08:1 on white, 2.82:1 on `surface-secondary`. Now `text-secondary`.
  - `Breadcrumb` rendered crumbs in `text-muted` — 4.09:1 on the dark theme's surface and 4.13:1 on the light theme's `surface-secondary`, at 12/14/16px. Now `text-secondary`.
  - `Breadcrumb` hardcoded `neutral-950` for the current crumb. That is the dark theme's own background colour, so the current page rendered at 1.0:1 and was invisible in dark mode. Now `text-primary`, which resolves to the same value in the light theme. Its separator moves off a hardcoded `neutral-300` to `text-tertiary` so it follows the theme, rendering slightly darker in the light theme.

  **Tokens keep their values**

  `text-tertiary` and `text-muted` are unchanged. Remapping them does not reach AA — the neutral ramp has no step that clears 4.5:1 in both themes without collapsing into `text-secondary` — so `docs/project-css.md` documents what each tier may carry, and a genuine third text tier is recorded as a ramp change on the roadmap.

  A test resolves every recipe pairing of a fill and a foreground through both themes and asserts AA, so these cannot come back silently.

  **`colors` export**

  The `colors` map was documented as "keyed by semantic name", which is only true of part of it: it mixes semantic tokens the dark theme redefines (`colors.textSecondary`) with raw ramp values it deliberately does not (`colors.primary600`), under one flat namespace. A consumer adding a dark theme found ramp values passed as text colours sitting at 2.7–3.1:1 against the flipped surface. Documented, no behaviour change.

- 16d0d73: Make component surfaces follow the theme.

  `theme-dark.css` redefines the semantic layer and deliberately leaves the raw scale alone, so a primitive color written into a CSS Module keeps its value when the theme flips. Six components did that, and two of them broke outright in the dark theme:

  - **`Dialog`** painted its panel `--cocso-color-white` with a `neutral-100` border. The panel stayed white on a dark page while its text followed the theme to near-white, leaving the content unreadable.
  - **`Switch`** painted its knob `--cocso-color-white`. The dark theme's checked track is near-white, so the knob sat at **1.09:1** and disappeared when the switch was on. It now uses `text-on-primary` — the foreground that belongs on a fill — which is 18.43:1 in light and 16.89:1 in dark.
  - **`Input`**, **`Select`**, and **`InputTrigger`** painted a white field background, a `neutral-950` value, `neutral-100` and `danger-500` rings and a `neutral-50` read-only fill.
  - **`Pagination`** hardcoded the active page's white label on a `primary-950` fill, overriding what its own recipe already declared semantically, plus `neutral-50`/`neutral-100` hover and pressed fills.
  - **`DayPicker`** hardcoded `info-600` and `danger-600`.

  Every one moves to the semantic token that resolves to the same value in the light theme, so light rendering is unchanged.

  Two placeholders were also below WCAG AA in the light theme: `Input` and `InputTrigger` rendered placeholder text in `neutral-400`, which is 3.08:1 on white. Both now use `text-secondary` (6.30:1 light, 5.98:1 dark).

  New `--cocso-color-border-strong` carries the field focus ring, which had no semantic token at its value. It is `neutral-400` in the light theme and `neutral-500` in the dark one — `neutral-600` would be 2.93:1 against the dark surface, under the 3:1 WCAG 1.4.11 asks of a focus indicator.

  A test now scans every CSS Module for primitive colors — no exceptions — so this class of defect cannot be reintroduced silently.

- Updated dependencies [1f0ba5c]
- Updated dependencies [947e154]
- Updated dependencies [16d0d73]
  - @cocso-ui/css@1.2.0

## 1.0.2

### Patch Changes

- 17504b4: Add a dedicated floating layer to the z-index scale so popups always render above modals.

  - Add `popover` (300) and `tooltip` (400) z-index tokens, above `dialog` (200).
  - Dropdown and Popover positioners now use `--cocso-z-index-popover`; Tooltip uses `--cocso-z-index-tooltip`. DayPicker/MonthPicker inherit the dropdown layer.
  - Fixes tooltips and dropdowns (incl. DayPicker/MonthPicker) being hidden behind dialog content when opened inside a Dialog.
  - Remove the redundant `z-index` on the Dropdown popup; the layer belongs on the Positioner per the floating component contract.

- Updated dependencies [17504b4]
  - @cocso-ui/css@1.1.0

## 1.0.1

### Patch Changes

- 65512ff: Fix `Dropdown` / `Popover` stacking and add positioning props.

  - Move the overlay `z-index` onto the floating `Positioner` (the element that
    owns the stacking context via its `transform`). Previously `z-index` lived on
    the inner popup, so a `position: fixed` sidebar could render on top of an open
    `Dropdown` and the popup could appear transparent.
  - `Dropdown.Content` now forwards `side`, `sideOffset`, `align`, `alignOffset`,
    and `arrowPadding` to its positioner, matching `Popover.Content`. Per-instance
    placement no longer needs global CSS overrides.

- a0d80ac: Add `InputTrigger` — a native `<button>` styled to look like an `Input`. Use it
  as the trigger for `Dropdown`, `DayPicker`, `MonthPicker`, etc. Because it is a
  real button, it avoids Base UI's `nativeButton` warning that fires when a plain
  `Input` is used as a trigger, while still presenting an input-like surface with
  a value/placeholder and optional `prefix`/`suffix` affix icons.
- df7317e: `Pagination` now accepts a `locale` prop (`"en" | "ko"`, default `"en"`) that
  supplies built-in accessible labels, so Korean apps no longer need to pass a
  full `labels` object on every instance. The `labels` prop still overrides
  individual strings.
- 0534c93: Add stable `data-cocso-component` attributes to themable surfaces (`Dropdown`,
  `Popover`, `Dialog`, `Tooltip`, `Select`, `Input`, `InputTrigger`) so global CSS
  overrides can target them without depending on content-hashed CSS Module class
  names. Also move the `Tooltip` overlay `z-index` onto its positioner, fixing the
  same stacking-context issue addressed for `Dropdown`/`Popover`.
- 4f3c468: Expose first-class prop types so consumers no longer need to import from
  `@base-ui/react`:

  - `Tab` now exports `TabProps`, `TabListProps`, `TabTriggerProps`, and
    `TabContentProps`.
  - A `RenderProp` type alias is re-exported from the package root for typing the
    `render` prop of polymorphic components (`Button`, `Link`, `Typography`).

- Updated dependencies [b108361]
  - @cocso-ui/css@1.0.1

## 1.0.0

### Major Changes

- 0ee7777: BREAKING: first stable v1 release.

  - Component primitives migrated from `@radix-ui/*` to `@base-ui/react`.
  - `Modal` removed and replaced by `Dialog`.
  - Design tokens rebased via `@cocso-ui/css@1` (primary now derives from neutral;
    `--ds-*` custom properties renamed to `--cocso-*`).
  - New components: alert, avatar, breadcrumb, card, field, input, progress,
    skeleton, tooltip.

  Migration:

  - Replace `Modal` imports/usages with `Dialog`.
  - Upgrade `@cocso-ui/css` and `@cocso-ui/react-icons` to v1 together with this
    package; mixing with 0.2.x is not supported.
  - Update any custom CSS referencing `--ds-*` tokens to `--cocso-*`.

### Patch Changes

- Updated dependencies [0ee7777]
- Updated dependencies [0ee7777]
  - @cocso-ui/css@1.0.0
  - @cocso-ui/react-icons@1.0.0

## 0.2.21

### Patch Changes

- Updated dependencies [6e35752]
  - @cocso-ui/react-icons@0.2.0

## 0.2.20

### Patch Changes

- 71725f6: - Badge 컴포넌트의 패딩값을 조정합니다.

## 0.2.19

### Patch Changes

- 9919aaf: - 모달 컴포넌트의 Title, Description 크기를 변경합니다.
  - 모달 컴포넌트의 Close 버튼에 `asChild` 속성을 추가합니다.
  - 패키지 의존성 버전을 업데이트합니다.
- Updated dependencies [9919aaf]
  - @cocso-ui/react-icons@0.1.6

## 0.2.18

### Patch Changes

- 13a2052: - `RadioGroup` 컴포넌트를 추가합니다.
  - `MonthPicker`, `DayPicker`에서 발생하던 Arrow Rotate 문제를 해결합니다.
  - `Pagination` 컴포넌트 버튼에 scale transform을 추가합니다.
- Updated dependencies [13a2052]
  - @cocso-ui/react-icons@0.1.5

## 0.2.17

### Patch Changes

- 5cc3012: - 버튼 컴포넌트가 Active 상태일 때 Scale이 0.98로 축소되는 애니메이션 효과를 추가합니다.
- `textSecondary` 색상을 약간 더 어둡게 조정해 가독성을 향상합니다. (`neutral-500` → `neutral-600`)

## 0.2.16

### Patch Changes

- 795bdef: `Checkbox` 컴포넌트의 아이콘 svg 스타일이 적용되지 않는 오류를 해결합니다.

## 0.2.15

### Patch Changes

- fb03cd2: `Checkbox` 컴포넌트의 토큰 오류를 수정합니다.

## 0.2.14

### Patch Changes

- 05928a1: DayPicker 컴포넌트에 day disabled 속성을 추가합니다.

## 0.2.13

### Patch Changes

- 135a868: `react-datepicker` 기반으로 Date Picker, Month Picker 컴포넌트를 개선합니다.

## 0.2.12

### Patch Changes

- f951318: Modal 컴포넌트의 `z-index`가 적용되지 않는 문제를 해결합니다.

## 0.2.11

### Patch Changes

- 875f462: MonthPicker 컴포넌트를 추가합니다.

## 0.2.10

### Patch Changes

- 9da5132: Switch 컴포넌트의 size 옵션을 sm, md로 변경합니다.

## 0.2.9

### Patch Changes

- 34cc4ab: Pagination 컴포넌트의 크기, 텍스트 토큰을 변경합니다.

## 0.2.8

### Patch Changes

- f1a14c8: README.md 파일을 업데이트 합니다.

## 0.2.7

### Patch Changes

- 01b6aac: Select 컴포넌트에 `stretch` prop을 추가하여 전체 너비(`width: 100%`) 설정을 지원합니다.
- 01b6aac: Select 컴포넌트의 `disabled` 상태 관리를 Button 컴포넌트와 동일한 패턴으로 `cx`를 통해 클래스 기반으로 변경합니다.

## 0.2.6

### Patch Changes

- 01b6aac: select 컴포넌트의 classname 값을 wrapper와 병합합니다.

## 0.2.5

### Patch Changes

- f622205: 버튼 컴포넌트에서 prefix, suffix를 포함하는 패딩 값을 수정합니다.

## 0.2.4

### Patch Changes

- 45e5e49: 버튼 컴포넌트 개선: `xs` 사이즈 버튼의 내부 콘텐츠 패딩을 제거하고, 가로 패딩을 2px에서 6px로 조정합니다. 또한, 모든 버튼 사이즈에서 prefix/suffix 요소의 `min-width` 속성을 제거합니다.

## 0.2.3

### Patch Changes

- 9113f15: Popover 컴포넌트의 디자인 토큰을 최신 명명 규칙에 맞게 업데이트하고, 그림자 스타일을 조정합니다.

## 0.2.2

### Patch Changes

- 0453d0d: 일부(Spinner) 컴포넌트의 토큰 값을 변경합니다.
- c385ce1: Badge 컴포넌트 추가

## 0.2.1

### Patch Changes

- 52672d5: 모달에 사용된 디자인 토큰을 변경합니다.

## 0.2.0

### Minor Changes

- 1e77fb6: 텍스트 색상 토큰을 추가합니다.

  버튼 컴포넌트 xs의 사이즈 토큰을 변경합니다.

  Settler 페이지에서 사용되는 `react-icons`을 추가합니다.

### Patch Changes

- Updated dependencies [1e77fb6]
  - @cocso-ui/react-icons@0.1.0

## 0.1.13

### Patch Changes

- 4b884b6: SettingsBackupRestore, SupervisedUserCircle, OutpatientMed, Medication 아이콘을 추가합니다.

  `react-icons` 패키지 빌드 전 `index.tsx` 생성 스크립트를 추가합니다.

- Updated dependencies [4b884b6]
  - @cocso-ui/react-icons@0.0.16

## 0.1.12

### Patch Changes

- 17387b0: `@cocso-ui/react` 패키지에 스타일 export 옵션을 추가합니다.
- Updated dependencies [17387b0]
  - @cocso-ui/react-icons@0.0.15

## 0.1.11

### Patch Changes

- 79e9f6d: 번들 툴링을 Rollup 기반으로 변경합니다.
- e9a3e0a: spacing 토큰을 추가합니다.

  Body, Heading, Display 컴포넌트를 Typography 컴포넌트와 연결합니다.

- Updated dependencies [79e9f6d]
  - @cocso-ui/react-icons@0.0.14

## 0.1.10

### Patch Changes

- b0e3f2a: 사용되지 않는 디자인 토큰을 제거합니다.

## 0.1.8

### Patch Changes

- 4bfd4e2: - 브랜드 로고를 추가하고, Horizontal Logo를 Text Logo로 변경합니다.
  - Button 컴포넌트에 asChild 옵션을 추가합니다.
- Updated dependencies [4bfd4e2]
  - @cocso-ui/react-icons@0.0.13

## 0.1.6

### Patch Changes

- 52fd725: `cocso-ui/react/button` 컴포넌트에 `xl` 사이즈를 추가합니다.

## 0.1.5

### Patch Changes

- c41daad: - `@cocso-ui/react`의 의존성 패키지를 변경합니다.
  - 빌드 생성 폴더를 변경합니다.
    - `lib` → `dist`
- Updated dependencies [c41daad]
  - @cocso-ui/react-icons@0.0.11

## 0.1.3

### Patch Changes

- bee35ae: - Add icons related to `cocso-ui`
  - Change variant of button component
- Updated dependencies [bee35ae]
  - @cocso-ui/react-icons@0.0.9

## 0.1.2

### Patch Changes

- 661270c: - Add icons related to `cocso-ui`
  - Change variant of button component
- Updated dependencies [661270c]
  - @cocso-ui/react-icons@0.0.8
