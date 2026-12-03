"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  calculateTimeArithmetic,
  TimeArithmeticResult,
} from "@/lib/calculations/everyday";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function TimeCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.time;

  const [h1, setH1] = useState("4");
  const [m1, setM1] = useState("45");
  const [h2, setH2] = useState("3");
  const [m2, setM2] = useState("35");
  const [op, setOp] = useState<"add" | "subtract">("add");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TimeArithmeticResult | null>(() =>
    calculateTimeArithmetic(4, 45, 3, 35, "add")
  );

  const runCalculation = (
    rh1 = h1,
    rm1 = m1,
    rh2 = h2,
    rm2 = m2,
    nextOp = op
  ) => {
    trackEvent("calculator_used", { calculator: "time-calculator" });
    const ph1 = parseNumberInput(rh1 === "" ? "0" : rh1, c.time1Hours, {
      allowNegative: false,
      integer: true,
      locale,
      messages: ui.validation,
    });
    const pm1 = parseNumberInput(rm1 === "" ? "0" : rm1, c.time1Minutes, {
      allowNegative: false,
      integer: true,
      locale,
      messages: ui.validation,
    });
    const ph2 = parseNumberInput(rh2 === "" ? "0" : rh2, c.time2Hours, {
      allowNegative: false,
      integer: true,
      locale,
      messages: ui.validation,
    });
    const pm2 = parseNumberInput(rm2 === "" ? "0" : rm2, c.time2Minutes, {
      allowNegative: false,
      integer: true,
      locale,
      messages: ui.validation,
    });
    for (const check of [ph1, pm1, ph2, pm2]) {
      if (!check.ok) {
        setError(check.error);
        setResult(null);
        return;
      }
    }
    if (!ph1.ok || !pm1.ok || !ph2.ok || !pm2.ok) return;

    const res = calculateTimeArithmetic(
      ph1.value,
      pm1.value,
      ph2.value,
      pm2.value,
      nextOp
    );
    setError(null);
    setResult(res);
    trackEvent("calculation_completed", { calculator: "time-calculator" });
  };

  const handleReset = () => {
    setH1("4");
    setM1("45");
    setH2("3");
    setM2("35");
    setOp("add");
    runCalculation("4", "45", "3", "35", "add");
  };

  const formattedDuration = result
    ? `${result.isNegative ? "-" : ""}${formatLocalizedNumber(result.hours, intlLocale, 0)}${s.hoursShort} ${formatLocalizedNumber(result.minutes, intlLocale, 0)}${s.minutesShort}`
    : "";
  const formattedTotalMinutes = result
    ? formatLocalizedNumber(result.totalMinutes, intlLocale, 0)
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
              totalMinutes: formattedTotalMinutes,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 tabular-nums">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.resultingTime}
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {formattedDuration}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.totalMinutes}
              </p>
              <p className="text-xl font-bold text-slate-900">
                {formattedTotalMinutes} {s.minutesUnit}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.daysEquivalent}
              </p>
              <p className="text-xl font-bold text-slate-900">
                {formatLocalizedNumber(result.daysEquivalent, intlLocale, 2)} {s.daysUnit}
              </p>
            </div>
          </div>
        )
      }
    >
      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
        <button
          type="button"
          onClick={() => {
            setOp("add");
            runCalculation(h1, m1, h2, m2, "add");
          }}
          className={`rounded-md px-4 py-1.5 text-sm font-medium ${
            op === "add"
              ? "bg-white text-slate-900 shadow-xs font-semibold"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {c.addOption}
        </button>
        <button
          type="button"
          onClick={() => {
            setOp("subtract");
            runCalculation(h1, m1, h2, m2, "subtract");
          }}
          className={`rounded-md px-4 py-1.5 text-sm font-medium ${
            op === "subtract"
              ? "bg-white text-slate-900 shadow-xs font-semibold"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {c.subtractOption}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <label htmlFor="tc-h1" className="block text-xs font-semibold text-slate-700">
            {c.time1Hours}
          </label>
          <input
            id="tc-h1"
            type="text"
            inputMode="numeric"
            value={h1}
            onChange={(e) => {
              setH1(e.target.value);
              runCalculation(e.target.value, m1, h2, m2, op);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="tc-m1" className="block text-xs font-semibold text-slate-700">
            {c.time1Minutes}
          </label>
          <input
            id="tc-m1"
            type="text"
            inputMode="numeric"
            value={m1}
            onChange={(e) => {
              setM1(e.target.value);
              runCalculation(h1, e.target.value, h2, m2, op);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="tc-h2" className="block text-xs font-semibold text-slate-700">
            {c.time2Hours}
          </label>
          <input
            id="tc-h2"
            type="text"
            inputMode="numeric"
            value={h2}
            onChange={(e) => {
              setH2(e.target.value);
              runCalculation(h1, m1, e.target.value, m2, op);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="tc-m2" className="block text-xs font-semibold text-slate-700">
            {c.time2Minutes}
          </label>
          <input
            id="tc-m2"
            type="text"
            inputMode="numeric"
            value={m2}
            onChange={(e) => {
              setM2(e.target.value);
              runCalculation(h1, m1, h2, e.target.value, op);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
