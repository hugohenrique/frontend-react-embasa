import { z } from "zod";

const itemChecklist = z
  .object({
    item: z.string(),
    resposta: z.enum(["conforme", "nao_conforme", "nao_se_aplica"], {
      error: "Responda este item",
    }),
    observacao: z.string().trim(),
  })
  .superRefine(({ resposta, observacao }, contexto) => {
    if (resposta === "nao_conforme" && observacao.length < 10) {
      contexto.addIssue({
        code: "custom",
        path: ["observacao"],
        message: "Explique a não conformidade com pelo menos 10 letras",
      });
    }
  });

const material = z.object({
  descricao: z.string().trim().min(2, "Informe o material"),
  quantidade: z
    .number({ error: "Informe a quantidade" })
    .positive("A quantidade precisa ser maior que zero"),
});

export const esquemaConclusao = z.object({
  checklist: z.array(itemChecklist),
  materiais: z.array(material),
  evidencias: z.array(z.string()).min(1, "Anexe pelo menos uma foto"),
});

export type DadosConclusao = z.infer<typeof esquemaConclusao>;
