import { useEffect, useState } from "react";

export function useValorAtrasado(valor: string, espera: number) {
  const [atrasado, setAtrasado] = useState(valor);

  useEffect(
    () => {
      const relogio = setTimeout(
        () => setAtrasado(valor),
        espera
      );

      return () => clearTimeout(relogio);
    },
    [valor, espera]
  );

  return atrasado;
}
