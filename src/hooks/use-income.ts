import { SuccessResponse } from "@/lib/api-client";
import { useState } from "react";
import { toast } from "react-toastify";

export interface IncomeInput {
  description: string;
  amount: string;
  // categoty: string;
  // date: string;
  userId: string;
}

export function useIncome() {
  const [isLoading, setIsLoading] = useState(false);

  async function createOrUpdateIncome(input: IncomeInput) {
    try {
      setIsLoading(true);

      const response = await fetch("/api/income", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const errorResponse = (await response.json()) as { errors: string[] };

        toast.dismiss();
        errorResponse.errors.forEach((err) => {
          toast.error(err);
        });
      }

      const successResponse = (await response.json()) as SuccessResponse<{
        message: string;
      }>;

      toast.dismiss();
      toast.success(successResponse.data.message);
    } catch (error) {
      if (process.env.NODE_ENV != "production") {
        console.error("useIncome.createOrUpdateIncome hook failed:", error);
      }

      toast.error(
        "Um erro inesperado ocorreu ao tentar gerenciar sua renda. Tente mais tarde.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return { isLoading, createOrUpdateIncome };
}
