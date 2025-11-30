import { GenAiCode } from "@/configs/AiModel";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    const result = await GenAiCode.sendMessage(prompt);

    // Access the text property correctly
    const resp = result.response.text; // ✅ no parentheses

    // If resp is plain text, return it directly
    return NextResponse.json({ result: resp });

    // If you expect JSON from the AI, validate before parsing:
    // return NextResponse.json(JSON.parse(resp));
  } catch (error) {
    console.error("Gen AI Code API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
