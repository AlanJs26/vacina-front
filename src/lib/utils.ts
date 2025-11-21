import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export const doseLabels = [
  "1ª Dose",
  "2ª Dose",
  "3ª Dose",
  "1º Reforço",
  "2º Reforço",
];
