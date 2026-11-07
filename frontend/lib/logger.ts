import { publicConfig, serverConfig } from "./config";

export type LogLevel = "debug" | "info" | "warn" | "error" | "silent";

const PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 100,
};

// Sul server vale LOG_LEVEL, nel browser NEXT_PUBLIC_LOG_LEVEL.
const minLevel =
  typeof window === "undefined" ? serverConfig.logLevel : publicConfig.logLevel;

function log(level: Exclude<LogLevel, "silent">, args: unknown[]): void {
  if (PRIORITY[level] >= PRIORITY[minLevel]) {
    console[level](...args);
  }
}

export const logger = {
  debug: (...args: unknown[]) => log("debug", args),
  info: (...args: unknown[]) => log("info", args),
  warn: (...args: unknown[]) => log("warn", args),
  error: (...args: unknown[]) => log("error", args),
};
