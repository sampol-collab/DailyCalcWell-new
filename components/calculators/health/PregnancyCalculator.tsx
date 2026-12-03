"use client";

import { useEffect, useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { DatePicker } from "@/components/ui/DatePicker";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculatePregnancyDueDate,
  calculatePregnancyFromDueDate,
  PregnancyEstimateResult,
} from "@/lib/calculations/health";
import { LAST_EDITORIAL_REVIEW } from "@/lib/constants/calculators";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatISODateUTC,
  formatLocalizedNumber,
  formatTemplate,
  parseISODateUTC,
} from "@/lib/validation/inputs";

const STATIC_BASE_DATE = parseISODateUTC(LAST_EDITORIAL_REVIEW).ok
  ? (parseISODateUTC(LAST_EDITORIAL_REVIEW) as { ok: true; value: Date }).value
  : new Date(Date.UTC(2026, 10, 24));

function todayUTC(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

function lmpFromBase(base: Date): string {
  return formatISODateUTC(new Date(base.getTime() - 100 * 86_400_000));
}

function dueFromBase(base: Date): string {
  return formatISODateUTC(new Date(base.getTime() + 180 * 86_400_000));
}

function defaultLmpISO(): string {
  return lmpFromBase(todayUTC());
}

function defaultDueISO(): string {
  return dueFromBase(todayUTC());
}

const STATIC_LMP_ISO = lmpFromBase(STATIC_BASE_DATE);
const STATIC_DUE_ISO = dueFromBase(STATIC_BASE_DATE);

export function PregnancyCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.pregnancy;

  const [method, setMethod] = useState<"lmp" | "dueDate">("lmp");
  const [lmpDate, setLmpDate] = useState(STATIC_LMP_ISO);
  const [dueDate, setDueDate] = useState(STATIC_DUE_ISO);
  const [baseYear, setBaseYear] = useState(STATIC_BASE_DATE.getUTCFullYear());
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PregnancyEstimateResult | null>(() => {
    const p = parseISODateUTC(STATIC_LMP_ISO, c.lmpValidation, ui.validation);
    return p.ok
      ? calculatePregnancyDueDate(p.value, STATIC_BASE_DATE, 28, intlLocale)
      : null;
  });

  useEffect(() => {
    const today = todayUTC();
    const nextLmp = lmpFromBase(today);
    const nextDue = dueFromBase(today);
    setLmpDate(nextLmp);
    setDueDate(nextDue);
    setBaseYear(today.getUTCFullYear());
    const p = parseISODateUTC(nextLmp, c.lmpValidation, ui.validation);
    if (p.ok) {
      setResult(calculatePregnancyDueDate(p.value, today, 28, intlLocale));
    }
  }, [c.lmpValidation, intlLocale, ui.validation]);

  const runCalculation = (
    nextMethod = method,
    nextLmp = lmpDate,
    nextDue = dueDate
  ) => {
    trackEvent("calculator_used", { calculator: "pregnancy-calculator" });
    try {
      if (nextMethod === "lmp") {
        const p = parseISODateUTC(nextLmp, c.lmpValidation, ui.validation);
        if (!p.ok) {
          setError(p.error);
          setResult(null);
          return;
        }
        setResult(calculatePregnancyDueDate(p.value, todayUTC(), 28, intlLocale));
      } else {
        const p = parseISODateUTC(nextDue, c.dueDateValidation, ui.validation);
        if (!p.ok) {
          setError(p.error);
          setResult(null);
          return;
        }
        setResult(calculatePregnancyFromDueDate(p.value, todayUTC(), intlLocale));
      }
      setError(null);
      trackEvent("calculation_completed", { calculator: "pregnancy-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidDateInput));
      setResult(null);
    }
  };

  const handleReset = () => {
    const defLmp = defaultLmpISO();
    const defDue = defaultDueISO();
    setLmpDate(defLmp);
    setDueDate(defDue);
    runCalculation(method, defLmp, defDue);
  };

  const trimesterLabel = result
    ? s.trimesters[String(result.trimester) as "1" | "2" | "3"]
    : "";
  const weeksFormatted = result
    ? formatLocalizedNumber(result.gestationalWeeks, intlLocale, 0)
    : "";
  const daysFormatted = result
    ? formatLocalizedNumber(result.gestationalDays, intlLocale, 0)
    : "";
  const progressFormatted = result
    ? formatLocalizedNumber(result.progressPercent, intlLocale, 1)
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
              weeks: weeksFormatted,
              days: daysFormatted,
              progress: progressFormatted,
              dueDate: result.dueDateReadable,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.gestationalAgeHeading}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {formatTemplate(c.gestationalShort, {
                    weeks: weeksFormatted,
                    days: daysFormatted,
                  })}
                </p>
                <p className="text-xs text-slate-600">{trimesterLabel}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.progressHeading}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {progressFormatted}%
                </p>
                <div
                  className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#38BDF8]"
                    style={{ width: `${Math.min(100, result.progressPercent)}%` }}
                  />
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.dueDateHeading}
                </p>
                <p className="text-xl font-bold text-slate-900">
                  {result.dueDateReadable}
                </p>
                <p className="text-xs text-slate-600">
                  {formatTemplate(c.daysRemainingFormatted, {
                    days: formatLocalizedNumber(result.daysRemaining, intlLocale, 0),
                  })}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">{c.disclaimer}</p>
          </div>
        )
      }
    >
      <div>
        <span className="block text-sm font-semibold text-slate-800 mb-1.5">
          {c.methodLabel}
        </span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => {
              setMethod("lmp");
              runCalculation("lmp", lmpDate, dueDate);
            }}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
              method === "lmp"
                ? "bg-white text-slate-900 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {c.lmpMethod}
          </button>
          <button
            type="button"
            onClick={() => {
              setMethod("dueDate");
              runCalculation("dueDate", lmpDate, dueDate);
            }}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
              method === "dueDate"
                ? "bg-white text-slate-900 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {c.dueDateMethod}
          </button>
        </div>
      </div>

      {method === "lmp" ? (
        <div className="max-w-xs">
          <label htmlFor="preg-lmp" className="block text-sm font-semibold text-slate-800">
            {c.lmpFieldLabel}
          </label>
          <DatePicker
            id="preg-lmp"
            ariaLabel={c.lmpFieldLabel}
            value={lmpDate}
            minYear={baseYear - 2}
            maxYear={baseYear + 1}
            onChange={(nextLmp) => {
              setLmpDate(nextLmp);
              runCalculation("lmp", nextLmp, dueDate);
            }}
          />
        </div>
      ) : (
        <div className="max-w-xs">
          <label htmlFor="preg-due" className="block text-sm font-semibold text-slate-800">
            {c.dueDateFieldLabel}
          </label>
          <DatePicker
            id="preg-due"
            ariaLabel={c.dueDateFieldLabel}
            value={dueDate}
            minYear={baseYear - 1}
            maxYear={baseYear + 2}
            onChange={(nextDue) => {
              setDueDate(nextDue);
              runCalculation("dueDate", lmpDate, nextDue);
            }}
          />
        </div>
      )}
    </CalculatorShell>
  );
}
