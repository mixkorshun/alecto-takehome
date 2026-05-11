import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function addTextPrefix(text: string, prefix: string): string {
  const indent = " ".repeat(prefix.length);

  return text
    .split("\n")
    .map((line, idx) => {
      return (idx === 0 ? prefix : indent) + line;
    })
    .join("\n");
}

export function truncate(
  value: string,
  maxLength: number,
  suffix: string = "...",
) {
  return value.length > maxLength
    ? `${value.slice(0, maxLength - suffix.length)}${suffix}`
    : value;
}

export function unreachable(value: never) {
  return new Error(`Unexpected value "${value}"`);
}

export function unreachableWithDefault<T>(
  value: never,
  defaultValue: (v: unknown) => T,
) {
  return defaultValue(value);
}
