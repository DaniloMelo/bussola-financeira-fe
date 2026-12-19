import { IncomeInput } from "@/hooks/use-income";
import { apiServer } from "@/lib/api-server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as IncomeInput;

  const backendResponse = await apiServer<{ message: string }>("/v1/income", {
    method: "POST",
    body: JSON.stringify({
      description: body.description,
      amount: body.amount,
      category: "SALARY",
      date: new Date(),
      userId: body.userId,
    }),
  });

  if (backendResponse.error) {
    return NextResponse.json(
      { errors: backendResponse.error },
      { status: backendResponse.status },
    );
  }

  return NextResponse.json(backendResponse, { status: 201 });
}
