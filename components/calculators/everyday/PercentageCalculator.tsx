"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { useLocale } from "@/components/i18n/LocaleContext";
import { CurrencySelect } from "@/components/ui/CurrencySelect";
import { trackEvent } from "@/lib/analytics/ga4";
import { formatCalculationError } from "@/lib/calculations/errors";
import {
  calculatePercentage,
  formatCurrencyValue,
  PercentageMode,
  PercentageResult,
} from "@/lib/calculations/everyday";
import { DEFAULT_CURRENCY_BY_LOCALE } from "@/lib/constants/currencies";
import { LOCALE_CONFIG } from "@/lib/i18n/config";
import { getPriceUi } from "@/lib/i18n/price-ui";
import {
  formatLocalizedNumber,
  formatTemplate,
  parseNumberInput,
} from "@/lib/validation/inputs";

const MODE_IDS: PercentageMode[] = [
  "percentOf",
  "whatPercent",
  "increase",
  "decrease",
  "difference",
  "change",
];

export function PercentageCalculator() {
  const { locale, ui } = useLocale();
  const intlLocale = LOCALE_CONFIG[locale].intlLocale;
  const pctPriceUi = getPriceUi(locale).percentagePrice;
  const c = ui.calculators.percentage;

  const [mode, setMode] = useState<PercentageMode>("percentOf");
  const [valA, setValA] = useState("18");
  const [valB, setValB] = useState("2500");
  const [asCurrency, setAsCurrency] = useState(false);
  const [currency, setCurrency] = useState<string>(
    DEFAULT_CURRENCY_BY_LOCALE[locale]
  );
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PercentageResult | null>(() =>
    calculatePercentage("percentOf", 18, 2500)
  );

  const activeMeta = c.modes[mode];

  const isMonetaryPrimary =
    asCurrency &&
    (mode === "percentOf" || mode === "increase" || mode === "decrease");
  const isMonetarySecondary =
    asCurrency &&
    (mode === "increase" ||
      mode === "decrease" ||
      mode === "difference" ||
      mode === "change");

  const runCalculation = (
    nextMode: PercentageMode = mode,
    rawA: string = valA,
    rawB: string = valB
  ) => {
    trackEvent("calculator_used", { calculator: "percentage-calculator" });
    const meta = c.modes[nextMode];
    const parsedA = parseNumberInput(rawA, meta.aLabel, {
      locale,
      messages: ui.validation,
    });
    if (!parsedA.ok) {
      setError(parsedA.error);
      setResult(null);
      return;
    }
    const parsedB = parseNumberInput(rawB, meta.bLabel, {
      locale,
      messages: ui.validation,
    });
    if (!parsedB.ok) {
      setError(parsedB.error);
      setResult(null);
      return;
    }
    try {
      const res = calculatePercentage(nextMode, parsedA.value, parsedB.value);
      setError(null);
      setResult(res);
      trackEvent("calculation_completed", { calculator: "percentage-calculator" });
    } catch (err) {
      setError(
        formatCalculationError(err, ui.calculators.errors, c.invalidInputs)
      );
      setResult(null);
    }
  };

  const handleReset = () => {
    setMode("percentOf");
    setValA("18");
    setValB("2500");
    setAsCurrency(false);
    setError(null);
    setResult(calculatePercentage("percentOf", 18, 2500));
  };

  const formatPlainPrimary = (res: PercentageResult) => {
    const formattedNum = formatLocalizedNumber(res.primaryValue, intlLocale, 6);
    if (res.formattedPrimary.endsWith("%")) {
      const prefix =
        mode === "change" && res.primaryValue > 0 ? "+" : "";
      return `${prefix}${formattedNum}%`;
    }
    return formattedNum;
  };

  const formatPlainSecondary = (res: PercentageResult) => {
    if (!res.secondaryValue) return "";
    const num = Number(res.secondaryValue);
    if (!Number.isFinite(num)) return res.secondaryValue;
    const formatted = formatLocalizedNumber(Math.abs(num), intlLocale, 6);
    if (res.secondaryValue.startsWith("+")) return `+${formatted}`;
    if (res.secondaryValue.startsWith("-")) return `-${formatted}`;
    return formatLocalizedNumber(num, intlLocale, 6);
  };

  const displayPrimary = result
    ? isMonetaryPrimary
      ? formatCurrencyValue(result.primaryValue, currency, intlLocale)
      : formatPlainPrimary(result)
    : "";

  const displaySecondary =
    result && result.secondaryValue
      ? isMonetarySecondary
        ? formatCurrencyValue(Number(result.secondaryValue), currency, intlLocale)
        : formatPlainSecondary(result)
      : "";

  const secondaryLabel = result?.secondaryKind
    ? c.secondaryLabels[result.secondaryKind]
    : result?.secondaryLabel;

  const shareText = result
    ? formatTemplate(c.shareTemplate, {
        mode: activeMeta.label,
        primary: displayPrimary,
        formula: result.formulaUsed,
      })
    : undefined;

  return (
    <CalculatorShell
      title={c.title}
      error={error}
      onReset={handleReset}
      onCalculate={() => runCalculation()}
      resultShareText={shareText}
      resultSlot={
        result && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              {formatTemplate(c.resultHeading, { mode: activeMeta.label })}
            </p>
            <p className="text-3xl font-bold text-slate-900 tabular-nums">
              {displayPrimary}
            </p>
            {secondaryLabel && result.secondaryValue && (
              <p className="text-sm text-slate-700 tabular-nums">
                <span className="font-medium">{secondaryLabel}:</span>{" "}
                {displaySecondary}
              </p>
            )}
            <p className="pt-1 font-mono text-xs text-slate-600 tabular-nums">
              {c.formulaLabel}: {result.formulaUsed}
            </p>
          </div>
        )
      }
    >
      <div>
        <span className="block text-sm font-semibold text-slate-800 mb-2">
          {c.calculationType}
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {MODE_IDS.map((mId) => (
            <button
              key={mId}
              type="button"
              onClick={() => {
                setMode(mId);
                runCalculation(mId, valA, valB);
              }}
              className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                mode === mId
                  ? "border-sky-500 bg-sky-50 text-slate-900 font-semibold"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {c.modes[mId].label}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Price / World Currency Output Mode */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">
            {pctPriceUi.toggleLabel}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setAsCurrency(false)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                !asCurrency
                  ? "bg-sky-50 text-slate-900 font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {pctPriceUi.plainNumber}
            </button>
            <button
              type="button"
              onClick={() => setAsCurrency(true)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                asCurrency
                  ? "bg-sky-50 text-slate-900 font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {pctPriceUi.currencyPrice}
            </button>
          </div>
        </div>

        {asCurrency && (
          <CurrencySelect
            id="pct-currency"
            value={currency}
            onChange={setCurrency}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pct-input-a"
            className="block text-sm font-semibold text-slate-800"
          >
            {activeMeta.aLabel}
          </label>
          <input
            id="pct-input-a"
            type="text"
            inputMode="decimal"
            value={valA}
            onChange={(e) => {
              setValA(e.target.value);
              runCalculation(mode, e.target.value, valB);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums focus:border-sky-500 focus:outline-2 focus:outline-sky-500"
          />
        </div>

        <div>
          <label
            htmlFor="pct-input-b"
            className="block text-sm font-semibold text-slate-800"
          >
            {activeMeta.bLabel}
          </label>
          <input
            id="pct-input-b"
            type="text"
            inputMode="decimal"
            value={valB}
            onChange={(e) => {
              setValB(e.target.value);
              runCalculation(mode, valA, e.target.value);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums focus:border-sky-500 focus:outline-2 focus:outline-sky-500"
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
