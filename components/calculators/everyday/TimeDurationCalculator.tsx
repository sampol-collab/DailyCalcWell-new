"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculateTimeDuration,
  TimeDurationResult,
} from "@/lib/calculations/everyday";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
} from "@/lib/validation/inputs";

export function TimeDurationCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.timeDuration;

  const [startTime, setStartTime] = useState("22:15");
  const [endTime, setEndTime] = useState("06:45");
  const [allowOvernight, setAllowOvernight] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TimeDurationResult | null>(() =>
    calculateTimeDuration("22:15", "06:45", true)
  );

  const runCalculation = (
    nextStart = startTime,
    nextEnd = endTime,
    nextOvernight = allowOvernight
  ) => {
    trackEvent("calculator_used", { calculator: "time-duration-calculator" });
    try {
      const res = calculateTimeDuration(nextStart, nextEnd, nextOvernight);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "time-duration-calculator",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setStartTime("22:15");
    setEndTime("06:45");
    setAllowOvernight(true);
    runCalculation("22:15", "06:45", true);
  };

  const formattedDuration = result
    ? `${formatLocalizedNumber(result.hours, intlLocale, 0)}${s.hoursShort} ${formatLocalizedNumber(result.minutes, intlLocale, 0)}${s.minutesShort}`
    : "";
  const decimalHoursFormatted = result
    ? formatLocalizedNumber(result.decimalHours, intlLocale, 2)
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
              formatted: formattedDuration,
              decimalHours: decimalHoursFormatted,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.elapsedDuration}
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {formattedDuration}
              </p>
              {result.isOvernight && (
                <p className="mt-1 text-xs font-medium text-sky-900">
                  {c.overnightNote}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-sky-200 pt-3">
              <div>
                <p className="text-xs font-medium text-slate-600">
                  {c.decimalHours}
                </p>
                <p className="text-lg font-bold text-slate-900">
                  {decimalHoursFormatted} {s.hoursUnit}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600">
                  {c.totalMinutes}
                </p>
                <p className="text-lg font-bold text-slate-900">
                  {formatLocalizedNumber(result.totalMinutes, intlLocale, 0)} {s.minutesUnit}
                </p>
              </div>
            </div>
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="td-start"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.startTime}
          </label>
          <input
            id="td-start"
            type="time"
            value={startTime}
            onChange={(e) => {
              setStartTime(e.target.value);
              runCalculation(e.target.value, endTime, allowOvernight);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-2 focus:outline-sky-500"
          />
        </div>
        <div>
          <label
            htmlFor="td-end"
            className="block text-sm font-semibold text-slate-800"
          >
            {c.endTime}
          </label>
          <input
            id="td-end"
            type="time"
            value={endTime}
            onChange={(e) => {
              setEndTime(e.target.value);
              runCalculation(startTime, e.target.value, allowOvernight);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-2 focus:outline-sky-500"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={allowOvernight}
          onChange={(e) => {
            setAllowOvernight(e.target.checked);
            runCalculation(startTime, endTime, e.target.checked);
          }}
          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
        />
        <span>{c.allowOvernight}</span>
      </label>
    </CalculatorShell>
  );
}
