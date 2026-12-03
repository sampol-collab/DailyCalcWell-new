"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { DatePicker } from "@/components/ui/DatePicker";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  calculateDaysBetween,
  DaysBetweenResult,
} from "@/lib/calculations/everyday";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseISODateUTC,
} from "@/lib/validation/inputs";

export function DaysBetweenDatesCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.daysBetweenDates;

  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");
  const [includeEndDate, setIncludeEndDate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DaysBetweenResult | null>(() => {
    const start = parseISODateUTC("2026-01-01", c.startDateLabel, ui.validation);
    const end = parseISODateUTC("2026-12-31", c.endDateLabel, ui.validation);
    return start.ok && end.ok
      ? calculateDaysBetween(start.value, end.value, false)
      : null;
  });

  const runCalculation = (
    nextStart = startDate,
    nextEnd = endDate,
    nextInc = includeEndDate
  ) => {
    trackEvent("calculator_used", {
      calculator: "days-between-dates-calculator",
    });
    const start = parseISODateUTC(nextStart, c.startDateLabel, ui.validation);
    if (!start.ok) {
      setError(start.error);
      setResult(null);
      return;
    }
    const end = parseISODateUTC(nextEnd, c.endDateLabel, ui.validation);
    if (!end.ok) {
      setError(end.error);
      setResult(null);
      return;
    }
    const res = calculateDaysBetween(start.value, end.value, nextInc);
    setError(null);
    setResult(res);
    trackEvent("calculation_completed", {
      calculator: "days-between-dates-calculator",
    });
  };

  const handleReset = () => {
    setStartDate("2026-01-01");
    setEndDate("2026-12-31");
    setIncludeEndDate(false);
    runCalculation("2026-01-01", "2026-12-31", false);
  };

  const totalDaysFormatted = result
    ? formatLocalizedNumber(result.totalDays, intlLocale, 0)
    : "";
  const weeksFormatted = result
    ? formatLocalizedNumber(result.weeks, intlLocale, 0)
    : "";
  const remDaysFormatted = result
    ? formatLocalizedNumber(result.remainingDays, intlLocale, 0)
    : "";

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result
          ? formatTemplate(c.shareTemplate, {
              totalDays: totalDaysFormatted,
              weeks: weeksFormatted,
              days: remDaysFormatted,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.totalSpanHeading}
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {totalDaysFormatted} {s.daysUnit}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {formatTemplate(c.weeksAndDays, {
                  weeks: weeksFormatted,
                  days: remDaysFormatted,
                })}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-sky-200 pt-3 text-sm">
              <div>
                <span className="text-slate-600">{c.approxMonths} </span>
                <span className="font-semibold text-slate-900">
                  {formatLocalizedNumber(result.approximateMonths, intlLocale, 2)}
                </span>
              </div>
              <div>
                <span className="text-slate-600">{c.approxYears} </span>
                <span className="font-semibold text-slate-900">
                  {formatLocalizedNumber(result.approximateYears, intlLocale, 2)}
                </span>
              </div>
            </div>
            {result.reversedOrder && (
              <p className="text-xs text-slate-600">{c.reversedNote}</p>
            )}
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dbd-start"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.startDateLabel}
          </label>
          <DatePicker
            id="dbd-start"
            ariaLabel={c.startDateLabel}
            value={startDate}
            minYear={1900}
            maxYear={2100}
            onChange={(nextStart) => {
              setStartDate(nextStart);
              runCalculation(nextStart, endDate, includeEndDate);
            }}
          />
        </div>
        <div>
          <label
            htmlFor="dbd-end"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.endDateLabel}
          </label>
          <DatePicker
            id="dbd-end"
            ariaLabel={c.endDateLabel}
            value={endDate}
            minYear={1900}
            maxYear={2100}
            onChange={(nextEnd) => {
              setEndDate(nextEnd);
              runCalculation(startDate, nextEnd, includeEndDate);
            }}
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={includeEndDate}
          onChange={(e) => {
            setIncludeEndDate(e.target.checked);
            runCalculation(startDate, endDate, e.target.checked);
          }}
          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
        />
        <span>{c.includeEndDate}</span>
      </label>
    </CalculatorShell>
  );
}
