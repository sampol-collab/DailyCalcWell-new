import { formatTemplate } from "../validation/inputs";

export type CalculationErrorCode =
  | "percentageWhatPercentZero"
  | "percentageDifferenceZero"
  | "percentageChangeZero"
  | "averageEmpty"
  | "weightedAverageEmpty"
  | "weightedAverageTotalWeightZero"
  | "ageFutureDob"
  | "discountNegativePrice"
  | "discountPercentRange"
  | "profitLossCostZero"
  | "profitLossNegativeSell"
  | "ratioMinTerms"
  | "ratioTermsPositive"
  | "ratioSolvePositive"
  | "ratioCompareZero"
  | "fractionDenominatorZero"
  | "fractionDivideByZero"
  | "timeDurationInvalidFormat"
  | "timeDurationOvernightDisabled"
  | "tempKelvinBelowZero"
  | "tempUnsupportedSource"
  | "tempBelowAbsoluteZero"
  | "tempUnsupportedTarget"
  | "unitUnsupported"
  | "bmiNonPositive"
  | "bmrNonPositive"
  | "bmrAgeRange"
  | "idealWeightHeightRange"
  | "bodyFatNonPositive"
  | "bodyFatMaleWaistNeck"
  | "bodyFatFemaleHipRequired"
  | "bodyFatFemaleSumNeck"
  | "proteinWeightNonPositive"
  | "waterWeightNonPositive"
  | "waterExerciseRange"
  | "pregnancyWeeksRange"
  | "pregnancyDaysRange"
  | "pregnancyMaxDays"
  | "pregnancyCycleRange"
  | "pregnancyLmpFuture"
  | "pregnancyLmpTooOld"
  | "ovulationCycleRange";

export class LocalizedCalculationError extends Error {
  readonly code: CalculationErrorCode;
  readonly params?: Record<string, string | number>;

  constructor(
    code: CalculationErrorCode,
    englishMessage: string,
    params?: Record<string, string | number>
  ) {
    super(englishMessage);
    this.name = "LocalizedCalculationError";
    this.code = code;
    this.params = params;
  }
}

export function formatCalculationError(
  err: unknown,
  messages: Record<CalculationErrorCode, string>,
  fallback: string
): string {
  if (err instanceof LocalizedCalculationError) {
    const template = messages[err.code];
    if (template) {
      return err.params ? formatTemplate(template, err.params) : template;
    }
    return err.message;
  }
  return err instanceof Error ? err.message : fallback;
}
