import { describe, it, expect, vi, afterEach } from "vitest";
import { formatCountdown } from "../features.js";

describe("formatCountdown", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("formats 2 hours and 5 minutes remaining", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T12:00:00"));

    const expiryTime = Date.now() + (2 * 60 + 5) * 60000;

    expect(formatCountdown(expiryTime, Date.now())).toBe("2h 5m");
  });

  it("shows under 1 min when less than a minute remains", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T12:00:00"));

    const expiryTime = Date.now() + 30000;

    expect(formatCountdown(expiryTime, Date.now())).toBe("Under 1 min");
  });

  it("shows ended when the countdown has expired", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T12:00:00"));

    const expiryTime = Date.now() - 1000;

    expect(formatCountdown(expiryTime, Date.now())).toBe("Ended");
  });
});
