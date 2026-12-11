import { Link } from "react-router";

export default function PaginaNaoEncontrada() {
  return (
    <section className="space-y-2">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold tracking-tight">Página não encontrada</h1>
      <p className="text-muted-foreground">
        Confira o endereço ou volte para o{" "}
        <Link to="/" className="font-semibold text-primary underline-offset-4 hover:underline">
          Meu dia
        </Link>
        .
      </p>
    </section>
  );
}
