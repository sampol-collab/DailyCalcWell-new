"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  BmiResult,
  calculateBmi,
  feetInchesToCm,
  poundsToKg,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function BmiCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.bmi;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [heightCm, setHeightCm] = useState("172");
  const [weightKg, setWeightKg] = useState("70");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("8");
  const [weightLb, setWeightLb] = useState("154");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(() =>
    calculateBmi(70, 172)
  );

  const runCalculation = (
    nextUnit = unit,
    cmStr = heightCm,
    kgStr = weightKg,
    ftStr = heightFt,
    inStr = heightIn,
    lbStr = weightLb
  ) => {
    trackEvent("calculator_used", { calculator: "bmi-calculator" });
    let hCm = 0;
    let wKg = 0;

    if (nextUnit === "metric") {
      const h = parseNumberInput(cmStr, s.heightCm, {
        min: 50,
        max: 275,
        locale,
        messages: ui.validation,
      });
      if (!h.ok) {
        setError(h.error);
        setResult(null);
        return;
      }
      const w = parseNumberInput(kgStr, s.weightKg, {
        min: 15,
        max: 400,
        locale,
        messages: ui.validation,
      });
      if (!w.ok) {
        setError(w.error);
        setResult(null);
        return;
      }
      hCm = h.value;
      wKg = w.value;
    } else {
      const ft = parseNumberInput(ftStr, c.heightFeetValidation, {
        min: 1,
        max: 8,
        integer: true,
        locale,
        messages: ui.validation,
      });
      if (!ft.ok) {
        setError(ft.error);
        setResult(null);
        return;
      }
      const inc = parseNumberInput(
        inStr === "" ? "0" : inStr,
        c.heightInchesValidation,
        {
          min: 0,
          max: 11.99,
          locale,
          messages: ui.validation,
        }
      );
      if (!inc.ok) {
        setError(inc.error);
        setResult(null);
        return;
      }
      const lb = parseNumberInput(lbStr, s.weightLb, {
        min: 30,
        max: 900,
        locale,
        messages: ui.validation,
      });
      if (!lb.ok) {
        setError(lb.error);
        setResult(null);
        return;
      }
      hCm = feetInchesToCm(ft.value, inc.value);
      wKg = poundsToKg(lb.value);
    }

    try {
      const res = calculateBmi(wKg, hCm);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "bmi-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setHeightCm("172");
    setWeightKg("70");
    setHeightFt("5");
    setHeightIn("8");
    setWeightLb("154");
    runCalculation(unit, "172", "70", "5", "8", "154");
  };

  const bmiFormatted = result
    ? formatLocalizedNumber(result.bmi, intlLocale, 1)
    : "";
  const categoryLabel = result ? c.categories[result.category] : "";

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result
          ? formatTemplate(c.shareTemplate, {
              bmi: bmiFormatted,
              category: categoryLabel,
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.adultBmiHeading}
                </p>
                <p className="text-3xl font-bold text-slate-900">
                  {bmiFormatted} kg/m²
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {c.categoryHeading}
                </p>
                <p className="text-xl font-bold text-slate-900">
                  {categoryLabel}
                </p>
              </div>
            </div>

            <div className="border-t border-sky-200 pt-3 text-sm text-slate-700 space-y-1.5">
              <p>
                <span className="font-semibold text-slate-900">
                  {c.healthyRangeLabel}
                </span>{" "}
                {formatLocalizedNumber(result.healthyWeightRangeKg.min, intlLocale, 1)}–
                {formatLocalizedNumber(result.healthyWeightRangeKg.max, intlLocale, 1)} kg (
                {formatLocalizedNumber(result.healthyWeightRangeLb.min, intlLocale, 1)}–
                {formatLocalizedNumber(result.healthyWeightRangeLb.max, intlLocale, 1)} lb)
              </p>
              <p className="text-xs text-slate-600">{c.disclaimer}</p>
            </div>
          </div>
        )
      }
    >
      <div>
        <span className="block text-sm font-semibold text-slate-800 mb-1.5">
          {s.measurementSystem}
        </span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => {
              setUnit("metric");
              runCalculation("metric", heightCm, weightKg, heightFt, heightIn, weightLb);
            }}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
              unit === "metric"
                ? "bg-white text-slate-900 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {s.metricCmKg}
          </button>
          <button
            type="button"
            onClick={() => {
              setUnit("imperial");
              runCalculation("imperial", heightCm, weightKg, heightFt, heightIn, weightLb);
            }}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
              unit === "imperial"
                ? "bg-white text-slate-900 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {s.imperialFtInLb}
          </button>
        </div>
      </div>

      {unit === "metric" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bmi-cm"
              className="block text-sm font-semibold text-slate-800"
            >
              {s.heightCm}
            </label>
            <input
              id="bmi-cm"
              type="text"
              inputMode="decimal"
              value={heightCm}
              onChange={(e) => {
                setHeightCm(e.target.value);
                runCalculation("metric", e.target.value, weightKg, heightFt, heightIn, weightLb);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-kg"
              className="block text-sm font-semibold text-slate-800"
            >
              {s.weightKg}
            </label>
            <input
              id="bmi-kg"
              type="text"
              inputMode="decimal"
              value={weightKg}
              onChange={(e) => {
                setWeightKg(e.target.value);
                runCalculation("metric", heightCm, e.target.value, heightFt, heightIn, weightLb);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="bmi-ft"
              className="block text-sm font-semibold text-slate-800"
            >
              {s.heightFeet}
            </label>
            <input
              id="bmi-ft"
              type="text"
              inputMode="numeric"
              value={heightFt}
              onChange={(e) => {
                setHeightFt(e.target.value);
                runCalculation("imperial", heightCm, weightKg, e.target.value, heightIn, weightLb);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-in"
              className="block text-sm font-semibold text-slate-800"
            >
              {s.heightInches}
            </label>
            <input
              id="bmi-in"
              type="text"
              inputMode="decimal"
              value={heightIn}
              onChange={(e) => {
                setHeightIn(e.target.value);
                runCalculation("imperial", heightCm, weightKg, heightFt, e.target.value, weightLb);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-lb"
              className="block text-sm font-semibold text-slate-800"
            >
              {c.weightLbLabel}
            </label>
            <input
              id="bmi-lb"
              type="text"
              inputMode="decimal"
              value={weightLb}
              onChange={(e) => {
                setWeightLb(e.target.value);
                runCalculation("imperial", heightCm, weightKg, heightFt, heightIn, e.target.value);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
        </div>
      )}
    </CalculatorShell>
  );
}
