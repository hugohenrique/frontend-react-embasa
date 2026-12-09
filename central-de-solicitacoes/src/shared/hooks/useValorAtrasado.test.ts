import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useValorAtrasado } from "./useValorAtrasado";

const ESPERA_MS = 400;

describe("useValorAtrasado", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("entrega so o ultimo valor quando a digitacao e rapida", () => {
    const { result, rerender } = renderHook(
      ({ valor }) => useValorAtrasado(valor, ESPERA_MS),
      {
        initialProps: {
          valor: "Pi"
        }
      }
    );

    rerender({ valor: "Pi" });
    act(() => {
      vi.advanceTimersByTime(200);
    });

    rerender({ valor: "Pitu" });
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current).toBe("Pit");

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(result.current).toBe("Pitu");
  })
});
