---
"@cocso-ui/react": minor
---

Localize the accessible names of the pickers and the password reveal button, and widen that button's press target to 24px.

- `DayPicker`, `MonthPicker` and `DateTimePicker` now name their panel, placeholder and header buttons in the language of their date-fns `locale` (Korean by default, as the month names already were), and also replace react-datepicker's English "Choose …" / "Not available" day names and "Choose Date" container label. A new `labels` prop (`PickerLabels`) overrides any of them. `DateTimePicker`'s `timeCaption` now defaults to the locale's word ("시각" / "Time").
- `Input` takes `locale?: "en" | "ko"` (default `"en"`) and `labels?: { showPassword?, hidePassword? }` for the reveal button.
- The reveal button's press target is 24×24px around its icon (WCAG 2.5.8); the icon and the field's layout do not move.

Picker tests or code that queried the English names ("Previous month", "Choose year and month", "Select date") under the default Korean locale need the Korean names, or `locale={enUS}`.
