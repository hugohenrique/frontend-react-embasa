import { Selo } from "../../../shared/ui/Selo";
import { nomesStatus, tonsStatus } from "../nomes";
import type { Status } from "../tipos";

type SeloStatusProps = {
  status: Status;
};

export function SeloStatus({ status }: SeloStatusProps) {
  return <Selo tom={tonsStatus[status]}>{nomesStatus[status]}</Selo>;
}
