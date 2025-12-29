import {CalendarDay} from "./CalendarDay.model";

export interface MonthCalendar {
  year: number;
  month: number;
  days: CalendarDay[];
}
