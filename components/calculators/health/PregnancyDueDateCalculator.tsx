"use client";

import { useEffect, useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { DatePicker } from "@/components/ui/DatePicker";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculatePregnancyDueDate,
  PregnancyEstimateResult,
} from "@/lib/calculations/health";
import { LAST_EDITORIAL_REVIEW } from "@/lib/constants/calculators";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatISODateUTC,
  formatLocalizedNumber,
  formatTemplate,
  parseISODateUTC,
  parseNumberInput,
} from "@/lib/validation/inputs";

const STATIC_BASE_DATE = parseISODateUTC(LAST_EDITORIAL_REVIEW).ok
  ? (parseISODateUTC(LAST_EDITORIAL_REVIEW) as { ok: true; value: Date }).value
  : new Date(Date.UTC(2026, 10, 24));

function todayUTC(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

function lmpFromBase(base: Date): string {
  return formatISODateUTC(new Date(base.getTime() - 70 * 86_400_000));
}

function defaultLmpISO(): string {
  return lmpFromBase(todayUTC());
}

const STATIC_LMP_ISO = lmpFromBase(STATIC_BASE_DATE);

export function PregnancyDueDateCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.pregnancyDueDate;

  const [lmpDate, setLmpDate] = useState(STATIC_LMP_ISO);
  const [cycleLength, setCycleLength] = useState("28");
  const [baseYear, setBaseYear] = useState(STATIC_BASE_DATE.getUTCFullYear());
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PregnancyEstimateResult | null>(() => {
    const parsed = parseISODateUTC(STATIC_LMP_ISO, c.lmpValidation, ui.validation);
    return parsed.ok
      ? calculatePregnancyDueDate(parsed.value, STATIC_BASE_DATE, 28, intlLocale)
      : null;
  });

  useEffect(() => {
    const today = todayUTC();
    const nextLmp = lmpFromBase(today);
    setLmpDate(nextLmp);
    setBaseYear(today.getUTCFullYear());
    const parsed = parseISODateUTC(nextLmp, c.lmpValidation, ui.validation);
    if (parsed.ok) {
      setResult(calculatePregnancyDueDate(parsed.value, today, 28, intlLocale));
    }
  }, [c.lmpValidation, intlLocale, ui.validation]);

  const runCalculation = (nextLmp = lmpDate, nextCycle = cycleLength) => {
    trackEvent("calculator_used", {
      calculator: "pregnancy-due-date-calculator",
    });
    const parsedLmp = parseISODateUTC(nextLmp, c.lmpValidation, ui.validation);
    if (!parsedLmp.ok) {
      setError(parsedLmp.error);
      setResult(null);
      return;
    }
    const parsedCycle = parseNumberInput(nextCycle, c.cycleLengthValidation, {
      min: 21,
      max: 35,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!parsedCycle.ok) {
      setError(parsedCycle.error);
      setResult(null);
      return;
    }
    try {
      const res = calculatePregnancyDueDate(
        parsedLmp.value,
        todayUTC(),
        parsedCycle.value,
        intlLocale
      );
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "pregnancy-due-date-calculator",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    const def = defaultLmpISO();
    setLmpDate(def);
    setCycleLength("28");
    runCalculation(def, "28");
  };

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
              dueDate: result.dueDateReadable,
              weeks: formatLocalizedNumber(result.gestationalWeeks, intlLocale, 0),
              days: formatLocalizedNumber(result.gestationalDays, intlLocale, 0),
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.dueDateHeading}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {result.dueDateReadable}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.gestationalAgeHeading}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatTemplate(c.gestationalAgeFormatted, {
                    weeks: formatLocalizedNumber(result.gestationalWeeks, intlLocale, 0),
                    days: formatLocalizedNumber(result.gestationalDays, intlLocale, 0),
                  })}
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
            </div>
            <p className="text-xs text-slate-600">{c.disclaimer}</p>
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pdd-lmp" className="block text-sm font-semibold text-slate-800">
            {c.lmpLabel}
          </label>
          <DatePicker
            id="pdd-lmp"
            ariaLabel={c.lmpAria}
            value={lmpDate}
            minYear={baseYear - 2}
            maxYear={baseYear + 1}
            onChange={(nextLmp) => {
              setLmpDate(nextLmp);
              runCalculation(nextLmp, cycleLength);
            }}
          />
        </div>
        <div>
          <label htmlFor="pdd-cycle" className="block text-sm font-semibold text-slate-800">
            {c.cycleLengthLabel}
          </label>
          <input
            id="pdd-cycle"
            type="text"
            inputMode="numeric"
            value={cycleLength}
            onChange={(e) => {
              setCycleLength(e.target.value);
              runCalculation(lmpDate, e.target.value);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
