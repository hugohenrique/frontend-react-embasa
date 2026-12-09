import { cn } from "@/lib/utils";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

type CartaoIndicadorProps = {
  titulo: string;
  valor: number;
  tom: "marca" | "alerta" | "perigo";
};

const bordasTom = {
  marca: "border-t-primary",
  alerta: "border-t-amber-500",
  perigo: "border-t-destructive",
};

export default function CartaoIndicador({ titulo, valor, tom }: CartaoIndicadorProps) {
  return (
    <Card className={cn("border-t-4", bordasTom[tom])}>
      <CardHeader>
        <CardDescription>{titulo}</CardDescription>
        <CardTitle className="text-3xl font-bold">{valor}</CardTitle>
      </CardHeader>
    </Card>
  );
}
