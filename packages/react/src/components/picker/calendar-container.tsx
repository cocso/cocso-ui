import type { ReactNode } from "react";

interface CalendarContainerProps {
  children?: ReactNode;
  className?: string;
}

/**
 * react-datepicker's own container names itself "Choose Date" (or "Choose
 * Date and Time") in English, whatever the locale. Every picker here renders
 * it inline inside a `Popover` that already carries a localized name, so the
 * container is a plain box and names nothing.
 */
export function CalendarContainer({
  children,
  className,
}: CalendarContainerProps) {
  return (
    <div className={className} translate="no">
      {children}
    </div>
  );
}
