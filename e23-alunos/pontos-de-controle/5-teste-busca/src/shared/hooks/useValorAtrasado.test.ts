import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useValorAtrasado } from "./useValorAtrasado";

describe("useValorAtrasado", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("entrega só o último valor quando a digitação é rápida", () => {
    const { result, rerender } = renderHook(({ valor }) => useValorAtrasado(valor, 400), {
      initialProps: { valor: "Pi" },
    });

    rerender({ valor: "Pit" });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({ valor: "Pitu" });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe("Pi");

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe("Pitu");
  });
});
