"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  BodyFatResult,
  calculateBodyFatNavy,
  FormulaSex,
  kgToPounds,
  poundsToKg,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function BodyFatCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.bodyFat;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<FormulaSex>("male");
  const [height, setHeight] = useState("178");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("86");
  const [hip, setHip] = useState("96");
  const [weight, setWeight] = useState("76");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BodyFatResult | null>(() =>
    calculateBodyFatNavy("male", 178, 38, 86, undefined, 76)
  );

  const toCm = (val: number, currentUnit: UnitSystem) =>
    currentUnit === "metric" ? val : val * 2.54;

  const runCalculation = (
    nUnit = unit,
    nSex = sex,
    nH = height,
    nN = neck,
    nW = waist,
    nHip = hip,
    nWt = weight
  ) => {
    trackEvent("calculator_used", { calculator: "body-fat-calculator" });
    const unitLabel = nUnit === "metric" ? "cm" : "in";
    const wtUnit = nUnit === "metric" ? "kg" : "lb";

    const pH = parseNumberInput(
      nH,
      formatTemplate(c.heightLabel, { unit: unitLabel }),
      { allowNegative: false, allowZero: false, locale, messages: ui.validation }
    );
    const pN = parseNumberInput(
      nN,
      formatTemplate(c.neckLabel, { unit: unitLabel }),
      { allowNegative: false, allowZero: false, locale, messages: ui.validation }
    );
    const pW = parseNumberInput(
      nW,
      formatTemplate(c.waistLabel, { unit: unitLabel }),
      { allowNegative: false, allowZero: false, locale, messages: ui.validation }
    );
    for (const check of [pH, pN, pW]) {
      if (!check.ok) {
        setError(check.error);
        setResult(null);
        return;
      }
    }
    if (!pH.ok || !pN.ok || !pW.ok) return;

    let hipCm: number | undefined;
    if (nSex === "female") {
      const pHip = parseNumberInput(
        nHip,
        formatTemplate(c.hipLabel, { unit: unitLabel }),
        { allowNegative: false, allowZero: false, locale, messages: ui.validation }
      );
      if (!pHip.ok) {
        setError(pHip.error);
        setResult(null);
        return;
      }
      hipCm = toCm(pHip.value, nUnit);
    }

    let weightKg: number | undefined;
    if (nWt.trim() !== "") {
      const pWt = parseNumberInput(
        nWt,
        formatTemplate(c.weightValidation, { unit: wtUnit }),
        { allowNegative: false, allowZero: false, locale, messages: ui.validation }
      );
      if (!pWt.ok) {
        setError(pWt.error);
        setResult(null);
        return;
      }
      weightKg = nUnit === "metric" ? pWt.value : poundsToKg(pWt.value);
    }

    try {
      const res = calculateBodyFatNavy(
        nSex,
        toCm(pH.value, nUnit),
        toCm(pN.value, nUnit),
        toCm(pW.value, nUnit),
        hipCm,
        weightKg
      );
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "body-fat-calculator" });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, c.invalidMeasurements));
      setResult(null);
    }
  };

  const switchUnit = (nextUnit: UnitSystem) => {
    setUnit(nextUnit);
    if (nextUnit === "imperial") {
      setHeight("70");
      setNeck("15");
      setWaist("34");
      setHip("38");
      setWeight("168");
      runCalculation("imperial", sex, "70", "15", "34", "38", "168");
    } else {
      setHeight("178");
      setNeck("38");
      setWaist("86");
      setHip("96");
      setWeight("76");
      runCalculation("metric", sex, "178", "38", "86", "96", "76");
    }
  };

  const handleReset = () => {
    switchUnit(unit);
  };

  const pctFormatted = result
    ? formatLocalizedNumber(result.bodyFatPercent, intlLocale, 1)
    : "";
  const lenUnit = unit === "metric" ? "cm" : "in";
  const wtUnit = unit === "metric" ? "kg" : "lb";

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={
        result ? formatTemplate(c.shareTemplate, { pct: pctFormatted }) : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-3 tabular-nums">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {c.resultHeading}
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {pctFormatted}%
              </p>
            </div>
            {result.fatMassKg > 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-sky-200 pt-3 text-sm">
                <div>
                  <span className="text-slate-600">{c.fatMassLabel} </span>
                  <span className="font-bold text-slate-900">
                    {formatLocalizedNumber(result.fatMassKg, intlLocale, 1)} kg (
                    {formatLocalizedNumber(kgToPounds(result.fatMassKg), intlLocale, 1)} lb)
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">{c.leanMassLabel} </span>
                  <span className="font-bold text-slate-900">
                    {formatLocalizedNumber(result.leanMassKg, intlLocale, 1)} kg (
                    {formatLocalizedNumber(kgToPounds(result.leanMassKg), intlLocale, 1)} lb)
                  </span>
                </div>
              </div>
            )}
            <p className="text-xs text-slate-600">
              {sex === "male" ? c.aceMaleNote : c.aceFemaleNote}
            </p>
          </div>
        )
      }
    >
      <div className="flex flex-wrap gap-6">
        <div>
          <span className="block text-sm font-semibold text-slate-800 mb-1.5">
            {s.unitsLabel}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["metric", "imperial"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => switchUnit(u)}
                className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                  unit === u
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {u === "metric" ? s.metricCmKg : s.imperialInLb}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-800 mb-1.5">
            {s.formulaSex}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["male", "female"] as const).map((sexOpt) => (
              <button
                key={sexOpt}
                type="button"
                onClick={() => {
                  setSex(sexOpt);
                  runCalculation(unit, sexOpt, height, neck, waist, hip, weight);
                }}
                className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                  sex === sexOpt
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {sexOpt === "male" ? s.male : s.female}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="bf-h" className="block text-xs font-semibold text-slate-700">
            {formatTemplate(c.heightLabel, { unit: lenUnit })}
          </label>
          <input
            id="bf-h"
            type="text"
            inputMode="decimal"
            value={height}
            onChange={(e) => {
              setHeight(e.target.value);
              runCalculation(unit, sex, e.target.value, neck, waist, hip, weight);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="bf-n" className="block text-xs font-semibold text-slate-700">
            {formatTemplate(c.neckLabel, { unit: lenUnit })}
          </label>
          <input
            id="bf-n"
            type="text"
            inputMode="decimal"
            value={neck}
            onChange={(e) => {
              setNeck(e.target.value);
              runCalculation(unit, sex, height, e.target.value, waist, hip, weight);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="bf-w" className="block text-xs font-semibold text-slate-700">
            {formatTemplate(c.waistLabel, { unit: lenUnit })}
          </label>
          <input
            id="bf-w"
            type="text"
            inputMode="decimal"
            value={waist}
            onChange={(e) => {
              setWaist(e.target.value);
              runCalculation(unit, sex, height, neck, e.target.value, hip, weight);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>

        {sex === "female" && (
          <div>
            <label htmlFor="bf-hip" className="block text-xs font-semibold text-slate-700">
              {formatTemplate(c.hipLabel, { unit: lenUnit })}
            </label>
            <input
              id="bf-hip"
              type="text"
              inputMode="decimal"
              value={hip}
              onChange={(e) => {
                setHip(e.target.value);
                runCalculation(unit, sex, height, neck, waist, e.target.value, weight);
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
            />
          </div>
        )}

        <div>
          <label htmlFor="bf-wt" className="block text-xs font-semibold text-slate-700">
            {formatTemplate(c.weightOptionalLabel, { unit: wtUnit })}
          </label>
          <input
            id="bf-wt"
            type="text"
            inputMode="decimal"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              runCalculation(unit, sex, height, neck, waist, hip, e.target.value);
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base tabular-nums"
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
