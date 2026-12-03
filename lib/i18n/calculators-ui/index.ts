import type { Locale } from "../config";
import { DE_CALCULATORS_UI } from "./de";
import { EN_CALCULATORS_UI } from "./en";
import { ES_CALCULATORS_UI } from "./es";
import { FR_CALCULATORS_UI } from "./fr";
import { HI_CALCULATORS_UI } from "./hi";
import { PT_CALCULATORS_UI } from "./pt";
import type { CalculatorsUiDictionary } from "./types";

export type { CalculatorsUiDictionary };

export const CALCULATORS_UI_DICTIONARIES: Record<Locale, CalculatorsUiDictionary> = {
  en: EN_CALCULATORS_UI,
  hi: HI_CALCULATORS_UI,
  es: ES_CALCULATORS_UI,
  fr: FR_CALCULATORS_UI,
  de: DE_CALCULATORS_UI,
  pt: PT_CALCULATORS_UI,
};
