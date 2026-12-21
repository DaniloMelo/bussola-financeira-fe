import { z } from "zod";

export const incomeSchema = z.object({
  amount: z.string(),

  description: z
    .string()
    .nonempty("Descrição não pode estar vazia.")
    .min(3, "Descrição precisa ter o mínimo de 3 caracteres.")
    .max(100, "Descrição pode ter no máximo 100 caracteres."),
});
