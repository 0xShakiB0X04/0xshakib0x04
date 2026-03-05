import * as React from "react";

// simple placeholder component – the original implementation used react-day-picker
// which isn't installed in this workspace. Keeping a stub avoids build errors and
// allows other parts of the UI to import Calendar without depending on the
// external library.

interface CalendarProps extends React.HTMLAttributes<HTMLDivElement> {}

function Calendar({ className, ...props }: CalendarProps) {
  return <div className={className} {...props} />;
}
Calendar.displayName = "Calendar";

export { Calendar };
