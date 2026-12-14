import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(
  input: string | number,
  language: "en" | "fa" = "en"
): string {
  const date = new Date(input);
  return date.toLocaleDateString(language === "fa" ? "fa-IR" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateFromObj(
  input: Date,
  language: "en" | "fa" = "en"
): string {
  const date = new Date(input);
  return date.toLocaleDateString(language === "fa" ? "fa-IR" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
