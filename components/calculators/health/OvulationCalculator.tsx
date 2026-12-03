"use client";

import { useEffect, useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { DatePicker } from "@/components/ui/DatePicker";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import { calculateOvulation, OvulationResult } from "@/lib/calculations/health";
import { LAST_EDITORIAL_REVIEW } from "@/lib/constants/calculators";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatISODateUTC,
  formatTemplate,
  parseISODateUTC,
  parseNumberInput,
} from "@/lib/validation/inputs";

const STATIC_BASE_DATE = parseISODateUTC(LAST_EDITORIAL_REVIEW).ok
  ? (parseISODateUTC(LAST_EDITORIAL_REVIEW) as { ok: true; value: Date }).value
  : new Date(Date.UTC(2026, 10, 24));

function periodFromBase(base: Date): string {
  return formatISODateUTC(new Date(base.getTime() - 10 * 86_400_000));
}

function defaultPeriodISO(): string {
  const now = new Date();
  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  return periodFromBase(today);
}

const STATIC_PERIOD_ISO = periodFromBase(STATIC_BASE_DATE);

export function OvulationCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.ovulation;

  const [lmpDate, setLmpDate] = useState(STATIC_PERIOD_ISO);
  const [cycleLength, setCycleLength] = useState("28");
  const [baseYear, setBaseYear] = useState(STATIC_BASE_DATE.getUTCFullYear());
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OvulationResult | null>(() => {
    const p = parseISODateUTC(STATIC_PERIOD_ISO, c.lmpValidation, ui.validation);
    return p.ok ? calculateOvulation(p.value, 28, intlLocale) : null;
  });

  useEffect(() => {
    const nextPeriod = defaultPeriodISO();
    setLmpDate(nextPeriod);
    setBaseYear(new Date().getUTCFullYear());
    const p = parseISODateUTC(nextPeriod, c.lmpValidation, ui.validation);
    if (p.ok) {
      setResult(calculateOvulation(p.value, 28, intlLocale));
    }
  }, [c.lmpValidation, intlLocale, ui.validation]);

  const runCalculation = (nextLmp = lmpDate, nextCycle = cycleLength) => {
    trackEvent("calculator_used", { calculator: "ovulation-calculator" });
    const pDate = parseISODateUTC(nextLmp, c.lmpValidation, ui.validation);
    if (!pDate.ok) {
      setError(pDate.error);
      setResult(null);
      return;
    }
    const pCycle = parseNumberInput(nextCycle, c.cycleLengthValidation, {
      min: 21,
      max: 45,
      integer: true,
      locale,
      messages: ui.validation,
    });
    if (!pCycle.ok) {
      setError(pCycle.error);
      setResult(null);
      return;
    }
    try {
      const res = calculateOvulation(pDate.value, pCycle.value, intlLocale);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "ovulation-calculator",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    const def = defaultPeriodISO();
    setLmpDate(def);
    setCycleLength("28");
    runCalculation(def, "28");
  };

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result
          ? formatTemplate(c.shareTemplate, {
              ovulation: result.estimatedOvulationReadable,
              start: result.fertileWindowStartReadable,
              end: result.fertileWindowEndReadable,
              nextPeriod: result.nextPeriodReadable,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.ovulationDateHeading}
                </p>
                <p className="text-xl font-bold text-slate-900">
                  {result.estimatedOvulationReadable}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.fertileWindowHeading}
                </p>
                <p className="text-lg font-bold text-slate-900">
                  {result.fertileWindowStartReadable} –{" "}
                  {result.fertileWindowEndReadable}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.nextPeriodHeading}
                </p>
                <p className="text-xl font-bold text-slate-900">
                  {result.nextPeriodReadable}
                </p>
              </div>
            </div>
            <p className="text-xs font-medium text-amber-900">
              {c.contraceptionWarning}
            </p>
          </div>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ovu-lmp" className="block text-sm font-semibold text-slate-800">
            {c.lmpFieldLabel}
          </label>
          <DatePicker
            id="ovu-lmp"
            ariaLabel={c.lmpFieldLabel}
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
          <label htmlFor="ovu-cycle" className="block text-sm font-semibold text-slate-800">
            {c.cycleLengthLabel}
          </label>
          <input
            id="ovu-cycle"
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
