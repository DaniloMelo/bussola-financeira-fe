"use client";

import { IncomeInput, useIncome } from "@/hooks/use-income";
import Input from "../Input";
import { useForm } from "react-hook-form";
import { incomeSchema } from "@/schemas/income";
import { zodResolver } from "@hookform/resolvers/zod";

interface IncomeFormProps {
  userId: string;
}

export default function IncomingForm({ userId }: IncomeFormProps) {
  const { createOrUpdateIncome, isLoading } = useIncome();

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(incomeSchema),
  });

  async function onSubmit(data: Omit<IncomeInput, "userId">) {
    const amount = data.amount.replace(".", "").replace(",", "");

    await createOrUpdateIncome({
      ...data,
      amount,
      userId,
    });
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(onSubmit)(e)}
      className="flex flex-col gap-5 max-w-100"
    >
      <div className="relative before:content-['R$'] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:text-4xl">
        <input
          className="pl-12 text-4xl w-full py-2 lg:py-0"
          inputMode="numeric"
          placeholder="5.000"
          {...register("amount")}
        />
      </div>

      <Input
        labelText="Descrição"
        placeholder="Meu salário"
        {...register("description")}
      />

      <button
        className={`${isLoading ? "bg-zinc-500 pointer-events-none" : "bg-blue-500 hover:bg-blue-700"} text-white py-2 rounded-md cursor-pointer`}
        type="submit"
      >
        {isLoading ? "Aguarde..." : "Enviar"}
      </button>
    </form>
  );
}
