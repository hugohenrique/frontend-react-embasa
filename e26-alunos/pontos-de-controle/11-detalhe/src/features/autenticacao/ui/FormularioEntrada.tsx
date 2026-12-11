import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useSessao } from "../model/contexto";

const esquemaEntrada = z.object({
  login: z.string().trim().min(1, "Informe o usuário"),
  senha: z.string().min(1, "Informe a senha"),
});

type DadosEntrada = z.infer<typeof esquemaEntrada>;

export default function FormularioEntrada() {
  const { entrar } = useSessao();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosEntrada>({ resolver: zodResolver(esquemaEntrada) });

  async function enviar({ login, senha }: DadosEntrada) {
    const problema = await entrar(login, senha);
    if (problema) {
      setError("root", { message: problema.detail ?? problema.title });
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="login" className="text-sm font-semibold">
          Usuário
        </label>
        <Input
          id="login"
          autoComplete="username"
          className="h-11"
          aria-invalid={errors.login ? true : undefined}
          aria-describedby={errors.login ? "erro-login" : undefined}
          {...register("login")}
        />
        {errors.login && (
          <p id="erro-login" className="text-sm text-destructive">
            {errors.login.message}
          </p>
        )}
      </div>
      <div className="space-y-1.5">
        <label htmlFor="senha" className="text-sm font-semibold">
          Senha
        </label>
        <Input
          id="senha"
          type="password"
          autoComplete="current-password"
          className="h-11"
          aria-invalid={errors.senha ? true : undefined}
          aria-describedby={errors.senha ? "erro-senha" : undefined}
          {...register("senha")}
        />
        {errors.senha && (
          <p id="erro-senha" className="text-sm text-destructive">
            {errors.senha.message}
          </p>
        )}
      </div>
      {errors.root && (
        <p role="alert" className="rounded-sm bg-destructive/10 p-3 text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" className="h-11 w-full text-base" disabled={isSubmitting}>
        {isSubmitting ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}
