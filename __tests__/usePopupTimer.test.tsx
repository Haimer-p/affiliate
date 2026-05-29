import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePopupTimer } from "@/lib/usePopupTimer";

describe("usePopupTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not show popup before delay", () => {
    const { result } = renderHook(() => usePopupTimer(5000));

    expect(result.current).toBe(false);

    act(() => {
      vi.advanceTimersByTime(4999);
    });

    expect(result.current).toBe(false);
  });

  it("shows popup after delay", () => {
    const { result } = renderHook(() => usePopupTimer(5000));

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current).toBe(true);
  });

  it("shows popup immediately when delay is 0", () => {
    const { result } = renderHook(() => usePopupTimer(0));

    act(() => {
      vi.advanceTimersByTime(0);
    });

    expect(result.current).toBe(true);
  });

  it("cleans up timer on unmount without showing popup", () => {
    const { result, unmount } = renderHook(() => usePopupTimer(5000));

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    unmount();

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(result.current).toBe(false);
  });
});
