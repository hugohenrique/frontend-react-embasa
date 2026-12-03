import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { criarSolicitacao } from "./fabricas";

export const servidor = setupServer(
  http.get("/api/solicitacoes/:numero", ({ params }) => {
    return HttpResponse.json(criarSolicitacao({ numero: String(params.numero) }));
  }),
);
