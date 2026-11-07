import type { LogLevel } from "./logger";

const LOG_LEVELS = ["debug", "info", "warn", "error", "silent"] as const;

function parseLogLevel(value: string | undefined): LogLevel {
  return LOG_LEVELS.includes(value as LogLevel) ? (value as LogLevel) : "info";
}

function parseNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

// Le NEXT_PUBLIC_* vanno lette con accesso letterale, altrimenti Next non le
// inserisce nel bundle del browser.
export const publicConfig = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000",
  logLevel: parseLogLevel(process.env.NEXT_PUBLIC_LOG_LEVEL),
};

// Solo lato server: nel browser queste variabili sono undefined.
export const serverConfig = {
  apiInternalUrl:
    process.env.API_INTERNAL_URL ?? publicConfig.apiBaseUrl,
  apiTimeoutMs: parseNumber(process.env.API_TIMEOUT_MS, 10000),
  logLevel: parseLogLevel(process.env.LOG_LEVEL),
};
