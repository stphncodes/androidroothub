import { NextResponse } from "next/server";

import { answerQuestion } from "@/lib/assistant";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let message = "";
  try {
    const body = await req.json();
    message = typeof body?.message === "string" ? body.message : "";
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }

  // Deterministic, grounded answer from the device database.
  // The live web-research engine will plug in here in a later milestone.
  const result = answerQuestion(message);

  return NextResponse.json(result);
}
