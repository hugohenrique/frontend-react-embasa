import { Selo } from "../../../shared/ui/Selo";
import { nomesStatusOrdem, tonsOrdem } from "../nomes";
import type { StatusOrdem } from "../tipos";

type SeloOrdemProps = {
  status: StatusOrdem;
};

export function SeloOrdem({ status }: SeloOrdemProps) {
  return <Selo tom={tonsOrdem[status]}>{nomesStatusOrdem[status]}</Selo>;
}
