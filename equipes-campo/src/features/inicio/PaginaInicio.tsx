import CartaoIndicador from "@/components/CartaoIndicador";

export default function PaginaInicio() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bom dia, equipe</h1>
        <p className="text-muted-foreground">Acompanhe as ordens de serviço da sua equipe.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <CartaoIndicador titulo="Programadas" valor={12} tom="marca" />
        <CartaoIndicador titulo="Em execução" valor={5} tom="alerta" />
        <CartaoIndicador titulo="Impedidas" valor={2} tom="perigo" />
      </div>
    </section>
  );
}
