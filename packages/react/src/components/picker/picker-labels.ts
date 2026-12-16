import type { Locale } from "date-fns";

/**
 * Every word the three pickers say to a user that is not a formatted date:
 * the trigger's placeholder, the panel's name and the accessible names of the
 * header's buttons. A caller overrides any of them through `labels`.
 *
 * They follow the picker's date-fns `locale`, which already decides the
 * visible month names. Before, the panel said "2026년 10월" on screen and
 * "Previous month" to a screen reader — two languages in one control.
 */
export interface PickerLabels {
  /** The month grid's title button, which returns to the day grid. */
  backToDays?: string;
  /**
   * Read before a day's or a month cell's full date, e.g. "Choose Tuesday,
   * October 6th, 2026". Empty in Korean, where the date reads on its own.
   */
  choose?: string;
  /** The day grid's title button, which opens the month grid. */
  chooseYearMonth?: string;
  /** Read before the month grid's own date, e.g. "Month October, 2026". */
  month?: string;
  nextMonth?: string;
  nextYear?: string;
  previousMonth?: string;
  previousYear?: string;
  /** DayPicker's placeholder and panel name. */
  selectDate?: string;
  /** DateTimePicker's placeholder and panel name. */
  selectDateTime?: string;
  /** MonthPicker's placeholder and panel name. */
  selectMonth?: string;
  /** DateTimePicker's time list name, unless `timeCaption` is given. */
  time?: string;
  /** Read in place of `choose` before a day or month that cannot be picked. */
  unavailable?: string;
}

const EN: Required<PickerLabels> = {
  backToDays: "Back to days",
  chooseYearMonth: "Choose year and month",
  choose: "Choose",
  month: "Month",
  nextMonth: "Next month",
  nextYear: "Next year",
  previousMonth: "Previous month",
  previousYear: "Previous year",
  selectDate: "Select date",
  selectDateTime: "Select date and time",
  selectMonth: "Select month",
  time: "Time",
  unavailable: "Not available",
};

const KO: Required<PickerLabels> = {
  backToDays: "날짜로 돌아가기",
  chooseYearMonth: "연도와 월 선택",
  choose: "",
  month: "",
  nextMonth: "다음 달",
  nextYear: "다음 해",
  previousMonth: "이전 달",
  previousYear: "이전 해",
  selectDate: "날짜 선택",
  selectDateTime: "날짜와 시각 선택",
  selectMonth: "월 선택",
  time: "시각",
  unavailable: "선택할 수 없음",
};

/** The labels for `locale`, with the caller's `labels` laid over them. */
export function resolvePickerLabels(
  locale: Locale,
  labels?: PickerLabels
): Required<PickerLabels> {
  const resolved = { ...(locale.code?.startsWith("ko") ? KO : EN) };
  for (const [key, value] of Object.entries(labels ?? {})) {
    // An explicit `undefined` keeps the default rather than erasing it.
    if (value !== undefined) {
      resolved[key as keyof PickerLabels] = value;
    }
  }
  return resolved;
}
