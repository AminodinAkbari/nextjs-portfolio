export type Language = "en" | "fa";
export type Direction = "ltr" | "rtl";

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_COOKIE = "portfolio_lang";
export const LANGUAGE_STORAGE_KEY = "portfolio_lang";

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "fa";
}

export function parseLanguage(value: unknown): Language {
  return isLanguage(value) ? value : DEFAULT_LANGUAGE;
}

export function getDirection(language: Language): Direction {
  return language === "fa" ? "rtl" : "ltr";
}
