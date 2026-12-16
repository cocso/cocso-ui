"use client";

import {
  ArrowIOSBackwardIcon,
  ArrowIOSForwardIcon,
} from "@cocso-ui/react-icons";
import type { Locale } from "date-fns";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import type { ComponentProps, ReactElement } from "react";
import { useMemo, useState } from "react";
import DatePicker from "react-datepicker";
import { cn } from "../../cn";
import { Button } from "../button";
import { Popover } from "../popover";
import "../picker/picker-chrome.module.css";
import "../picker/picker-day-grid.module.css";
import { CalendarContainer } from "../picker/calendar-container";
import {
  type PickerLabels,
  resolvePickerLabels,
} from "../picker/picker-labels";
import {
  CalendarTitle,
  useYearMonthView,
  YearMonthView,
} from "../picker/year-month-view";
import styles from "./date-time-picker.module.css";

export interface DateTimePickerProps
  extends Omit<ComponentProps<"div">, "children"> {
  dateFormat?: string;
  disabled?: boolean;
  filterTime?: (date: Date) => boolean;
  /** Overrides the words the picker says; the rest follow `locale`. */
  labels?: PickerLabels;
  locale?: Locale;
  maxDate?: Date;
  /** The latest time of day. Taken from `maxDate` on the day it falls on. */
  maxTime?: Date;
  minDate?: Date;
  /** The earliest time of day. Taken from `minDate` on the day it falls on. */
  minTime?: Date;
  onValueChange?: (value: Date | null) => void;
  /** The time list's name. Defaults to `labels.time`. */
  timeCaption?: string;
  timeIntervals?: number;
  trigger?: ReactElement;
  value?: Date;
}

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const atTime = (day: Date, hours: number, minutes: number) => {
  const time = new Date(day);
  time.setHours(hours, minutes, 0, 0);
  return time;
};

const startOfDay = (day: Date) => atTime(day, 0, 0);
const endOfDay = (day: Date) => atTime(day, 23, 59);

/**
 * The time a day opens on when there is no value yet: the next interval on
 * today, midnight on any other day. Today at midnight is already past, and
 * `filterTime` would then reject the day's own default.
 */
const openingTime = (day: Date, intervals: number, now: Date) => {
  if (!isSameDay(day, now)) {
    return startOfDay(day);
  }
  const minutes = Math.ceil((now.getMinutes() + 1) / intervals) * intervals;
  return atTime(day, now.getHours(), 0).getTime() + minutes * 60_000 >
    endOfDay(day).getTime()
    ? endOfDay(day)
    : new Date(atTime(day, now.getHours(), 0).getTime() + minutes * 60_000);
};

export function DateTimePicker({
  ref,
  className,
  value,
  onValueChange,
  disabled,
  trigger,
  locale = ko,
  labels,
  dateFormat = "yyyy년 MM월 dd일 HH:mm",
  timeCaption,
  timeIntervals = 30,
  minDate,
  maxDate,
  minTime,
  maxTime,
  filterTime,
  ...props
}: DateTimePickerProps) {
  const [open, setOpen] = useState<boolean>(false);
  const text = resolvePickerLabels(locale, labels);
  // The day the reader is working on before they have picked a time. A date
  // click leaves the popover open, so this is what the calendar shows and what
  // the time list is bounded against.
  const [draft, setDraft] = useState<Date | null>(null);
  const selected = value ?? draft;

  // The month to open on: the selection's, else `minDate`'s if it is still
  // ahead of today, else today's.
  const openingMonth = () => {
    if (selected) {
      return selected;
    }
    const now = new Date();
    return minDate && minDate.getTime() > now.getTime() ? minDate : now;
  };
  // The header opens a year-and-month grid, as in DayPicker — a date years
  // away is a few clicks instead of one per month.
  const calendar = useYearMonthView(openingMonth);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      calendar.reset(openingMonth());
    }
  };

  // A bound that only applies on the day it falls on: on any other day the
  // whole day is open. Without this a `minDate` of 3pm today would also cut
  // every morning off every later day.
  const bounds = useMemo(() => {
    const day = selected ?? minDate ?? new Date();
    const lower =
      minTime ??
      (minDate && isSameDay(day, minDate) ? minDate : startOfDay(day));
    const upper =
      maxTime ?? (maxDate && isSameDay(day, maxDate) ? maxDate : endOfDay(day));
    return { maxTime: upper, minTime: lower };
  }, [selected, minDate, maxDate, minTime, maxTime]);

  const handleChange = (next: Date | null) => {
    if (!next) {
      setDraft(null);
      onValueChange?.(null);
      setOpen(false);
      return;
    }
    // react-datepicker reports a date click and a time click through the same
    // callback. A date click keeps the day's current time, so "the time moved"
    // is what tells the two apart — and what closes the popover.
    const previous = selected;
    const dayChanged = !(previous && isSameDay(previous, next));
    if (dayChanged) {
      const now = new Date();
      const withTime = previous
        ? atTime(next, previous.getHours(), previous.getMinutes())
        : openingTime(next, timeIntervals, now);
      setDraft(withTime);
      return;
    }
    setDraft(null);
    onValueChange?.(next);
    setOpen(false);
  };

  return (
    <div className={cn(styles.root, className)} ref={ref} {...props}>
      <Popover onOpenChange={handleOpenChange} open={open}>
        <Popover.Trigger
          render={
            trigger ?? (
              <Button disabled={disabled} size="small" variant="outline">
                {value
                  ? format(value, dateFormat, { locale })
                  : text.selectDateTime}
              </Button>
            )
          }
        />
        <Popover.Content
          aria-label={text.selectDateTime}
          className={styles.content}
        >
          {/* Both views stay mounted and only `hidden` flips, so the pressed
              button is never detached mid-press — a detached target can read
              as a press outside the panel and close it. */}
          <YearMonthView
            currentMonthRef={calendar.currentMonthRef}
            hidden={calendar.view !== "month"}
            labels={text}
            locale={locale}
            maxDate={maxDate}
            minDate={minDate}
            minHeight={calendar.dayViewHeight}
            onBack={() => calendar.changeView("day")}
            onPick={calendar.jumpTo}
            onYearChange={calendar.setViewDate}
            selected={selected}
            viewDate={calendar.viewDate}
          />
          <div hidden={calendar.view !== "day"}>
            <DatePicker
              calendarContainer={CalendarContainer}
              chooseDayAriaLabelPrefix={text.choose}
              dateFormat={dateFormat}
              dayClassName={(date) => {
                const day = date.getDay();
                if (day === 0) {
                  return styles.sunday;
                }
                if (day === 6) {
                  return styles.saturday;
                }
                return "";
              }}
              disabled={disabled}
              disabledDayAriaLabelPrefix={text.unavailable}
              filterTime={filterTime}
              // Six weeks always, for the same reason as DayPicker: a five-week month made
              // the panel shorter, and paging into a six-week one could flip it above the trigger.
              fixedHeight
              inline
              key={calendar.calendarKey}
              locale={locale}
              maxDate={maxDate}
              maxTime={bounds.maxTime}
              minDate={minDate}
              minTime={bounds.minTime}
              monthAriaLabelPrefix={text.month}
              onChange={handleChange}
              onMonthChange={calendar.setViewDate}
              openToDate={calendar.viewDate}
              renderCustomHeader={({
                date,
                decreaseMonth,
                increaseMonth,
                prevMonthButtonDisabled,
                nextMonthButtonDisabled,
              }) => (
                <>
                  <CalendarTitle
                    date={date}
                    label={text.chooseYearMonth}
                    locale={locale}
                    onPress={(panel) => calendar.openMonths(date, panel)}
                    ref={calendar.titleRef}
                  />

                  <div className={styles.menu}>
                    <Button
                      aria-label={text.previousMonth}
                      className={styles.arrow}
                      disabled={prevMonthButtonDisabled}
                      onClick={decreaseMonth}
                      size="x-small"
                      svgOnly
                      type="button"
                      variant="outline"
                    >
                      <ArrowIOSBackwardIcon />
                    </Button>
                    <Button
                      aria-label={text.nextMonth}
                      className={styles.arrow}
                      disabled={nextMonthButtonDisabled}
                      onClick={increaseMonth}
                      size="x-small"
                      svgOnly
                      type="button"
                      variant="outline"
                    >
                      <ArrowIOSForwardIcon />
                    </Button>
                  </div>
                </>
              )}
              selected={selected ?? undefined}
              showPopperArrow={false}
              showTimeSelect
              timeCaption={timeCaption ?? text.time}
              timeIntervals={timeIntervals}
            />
          </div>
        </Popover.Content>
      </Popover>
    </div>
  );
}
