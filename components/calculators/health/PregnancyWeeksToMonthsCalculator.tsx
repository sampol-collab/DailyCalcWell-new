"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  convertPregnancyWeeksToMonths,
  PregnancyWeeksMonthsResult,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function PregnancyWeeksToMonthsCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.pregnancyWeeksToMonths;

  const [weeks, setWeeks] = useState("24");
  const [days, setDays] = useState("3");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PregnancyWeeksMonthsResult | null>(() =>
    convertPregnancyWeeksToMonths(24, 3)
  );

  const runCalculation = (wStr = weeks, dStr = days) => {
    trackEvent("calculator_used", { calculator: "pregnancy-weeks-to-months" });
    const pW = parseNumberInput(wStr, c.weeksValidation, {
      min: 0,
      max: 42,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!pW.ok) {
      setError(pW.error);
      setResult(null);
      return;
    }
    const pD = parseNumberInput(dStr === "" ? "0" : dStr, c.daysValidation, {
      min: 0,
      max: 6,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!pD.ok) {
      setError(pD.error);
      setResult(null);
      return;
    }
    try {
      const res = convertPregnancyWeeksToMonths(pW.value, pD.value);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "pregnancy-weeks-to-months",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setWeeks("24");
    setDays("3");
    runCalculation("24", "3");
  };

  const monthNum = result
    ? formatLocalizedNumber(result.approximateMonth, intlLocale, 0)
    : "";
  const trimesterLabel = result
    ? s.trimesters[String(result.trimester) as "1" | "2" | "3"]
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
              weeks,
              days: days || "0",
              month: monthNum,
              trimester: trimesterLabel,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.approxMonthHeading}
                </p>
                <p className="text-3xl font-bold text-slate-900">
                  {formatTemplate(c.monthFormatted, { month: monthNum })}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.trimesterHeading}
                </p>
                <p className="text-lg font-bold text-slate-900">
                  {trimesterLabel}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.progressHeading}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatLocalizedNumber(result.progressPercent, intlLocale, 1)}%
                </p>
                <p className="text-xs text-slate-600">
                  {formatTemplate(c.daysTotalFormatted, {
                    days: formatLocalizedNumber(result.totalDays, intlLocale, 0),
                  })}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">{c.disclaimer}</p>
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pwm-weeks" className="block text-sm font-semibold text-slate-800">
            {c.weeksLabel}
          </label>
          <input
            id="pwm-weeks"
            type="text"
            inputMode="numeric"
            value={weeks}
            onChange={(e) => {
              setWeeks(e.target.value);
              runCalculation(e.target.value, days);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="pwm-days" className="block text-sm font-semibold text-slate-800">
            {c.daysLabel}
          </label>
          <input
            id="pwm-days"
            type="text"
            inputMode="numeric"
            value={days}
            onChange={(e) => {
              setDays(e.target.value);
              runCalculation(weeks, e.target.value);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
