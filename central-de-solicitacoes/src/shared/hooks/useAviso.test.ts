import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useAviso } from "./useAviso";

describe("useAviso", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("o aviso some sozinho depois de 5 segundos", () => {
    const { result } = renderHook(() => useAviso());

    act(() => {
      result.current[1]("Ordem criada.");
    });
    expect(result.current[0]).toBe("Ordem criada.");

    act(() => {
      vi.advanceTimersByTime(4999);
    });
    expect(result.current[0]).toBe("Ordem criada.");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current[0]).toBe("");
  });
});
