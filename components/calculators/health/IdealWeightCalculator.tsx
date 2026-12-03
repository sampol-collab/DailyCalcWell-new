"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculateIdealWeight,
  feetInchesToCm,
  FormulaSex,
  IdealWeightResult,
  kgToPounds,
  UnitSystem,
} from "@/lib/calculations/health";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

export function IdealWeightCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const s = ui.calculators.shared;
  const c = ui.calculators.idealWeight;

  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [sex, setSex] = useState<FormulaSex>("male");
  const [heightCm, setHeightCm] = useState("178");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("10");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<IdealWeightResult | null>(() =>
    calculateIdealWeight("male", 178)
  );

  const runCalculation = (
    nUnit = unit,
    nSex = sex,
    nCm = heightCm,
    nFt = heightFt,
    nIn = heightIn
  ) => {
    trackEvent("calculator_used", { calculator: "ideal-weight-calculator" });
    let h = 0;
    if (nUnit === "metric") {
      const pH = parseNumberInput(nCm, s.heightCm, {
        min: 120,
        max: 240,
        locale,
        messages: ui.validation,
      });
      if (!pH.ok) {
        setError(pH.error);
        setResult(null);
        return;
      }
      h = pH.value;
    } else {
      const pFt = parseNumberInput(nFt, s.heightFeet, {
        min: 4,
        max: 7,
        integer: true,
        locale,
        messages: ui.validation,
      });
      const pIn = parseNumberInput(nIn === "" ? "0" : nIn, s.heightInches, {
        min: 0,
        max: 11.99,
        locale,
        messages: ui.validation,
      });
      if (!pFt.ok || !pIn.ok) {
        setError(!pFt.ok ? pFt.error : !pIn.ok ? pIn.error : c.invalidHeight);
        setResult(null);
        return;
      }
      h = feetInchesToCm(pFt.value, pIn.value);
    }

    try {
      const res = calculateIdealWeight(nSex, h);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", {
        calculator: "ideal-weight-calculator",
      });
    } catch (err) {
      setError(formatCalculationError(err, ui.calculators.errors, s.invalidInputs));
      setResult(null);
    }
  };

  const handleReset = () => {
    setSex("male");
    setHeightCm("178");
    setHeightFt("5");
    setHeightIn("10");
    runCalculation(unit, "male", "178", "5", "10");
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
              devine: formatLocalizedNumber(result.devineKg, intlLocale, 1),
              robinson: formatLocalizedNumber(result.robinsonKg, intlLocale, 1),
              min: formatLocalizedNumber(result.healthyBmiMinKg, intlLocale, 1),
              max: formatLocalizedNumber(result.healthyBmiMaxKg, intlLocale, 1),
            })
          : undefined
      }
      resultSlot={
        result && (
          <div className="space-y-4 tabular-nums">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { name: c.formulas.devine, kg: result.devineKg },
                { name: c.formulas.robinson, kg: result.robinsonKg },
                { name: c.formulas.miller, kg: result.millerKg },
                { name: c.formulas.hamwi, kg: result.hamwiKg },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-lg border border-sky-200 bg-white p-3"
                >
                  <p className="text-xs font-medium text-slate-600">{item.name}</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {formatLocalizedNumber(item.kg, intlLocale, 1)} kg
                  </p>
                  <p className="text-xs text-slate-600">
                    {formatLocalizedNumber(kgToPounds(item.kg), intlLocale, 1)} lb
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-sky-200 pt-3 text-sm text-slate-700 space-y-1">
              <p>
                <span className="font-semibold text-slate-900">
                  {c.healthyBmiSpan}
                </span>{" "}
                {formatLocalizedNumber(result.healthyBmiMinKg, intlLocale, 1)}–
                {formatLocalizedNumber(result.healthyBmiMaxKg, intlLocale, 1)} kg (
                {formatLocalizedNumber(kgToPounds(result.healthyBmiMinKg), intlLocale, 1)}–
                {formatLocalizedNumber(kgToPounds(result.healthyBmiMaxKg), intlLocale, 1)} lb)
              </p>
              <p className="text-xs text-slate-600">{c.disclaimer}</p>
            </div>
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
                onClick={() => {
                  setUnit(u);
                  runCalculation(u, sex, heightCm, heightFt, heightIn);
                }}
                className={`rounded-md px-3.5 py-1.5 text-sm font-medium ${
                  unit === u
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {u === "metric" ? s.metricCm : s.imperialFtIn}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-800 mb-1.5">
            {s.formulaSexConstant}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["male", "female"] as const).map((sexOpt) => (
              <button
                key={sexOpt}
                type="button"
                onClick={() => {
                  setSex(sexOpt);
                  runCalculation(unit, sexOpt, heightCm, heightFt, heightIn);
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

      {unit === "metric" ? (
        <div className="max-w-xs">
          <label htmlFor="iw-cm" className="block text-sm font-semibold text-slate-800">
            {s.heightCm}
          </label>
          <input
            id="iw-cm"
            type="text"
            inputMode="decimal"
            value={heightCm}
            onChange={(e) => {
              setHeightCm(e.target.value);
              runCalculation(unit, sex, e.target.value, heightFt, heightIn);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <div>
            <label htmlFor="iw-ft" className="block text-sm font-semibold text-slate-800">
              {s.heightFeet}
            </label>
            <input
              id="iw-ft"
              type="text"
              inputMode="numeric"
              value={heightFt}
              onChange={(e) => {
                setHeightFt(e.target.value);
                runCalculation(unit, sex, heightCm, e.target.value, heightIn);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="iw-in" className="block text-sm font-semibold text-slate-800">
              {s.heightInches}
            </label>
            <input
              id="iw-in"
              type="text"
              inputMode="decimal"
              value={heightIn}
              onChange={(e) => {
                setHeightIn(e.target.value);
                runCalculation(unit, sex, heightCm, heightFt, e.target.value);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums"
            />
          </div>
        </div>
      )}
    </CalculatorShell>
  );
}
