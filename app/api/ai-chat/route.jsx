import { chatSession } from "@/configs/AiModel";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { prompt } = await req.json();

  try {
    const result = await chatSession.sendMessage(prompt);

    // Depending on your AI SDK, adjust this line:
    // If result.response.text is already a string:
    const AIResp = result.response.text;

    // If it's nested differently, inspect `result` in console.log
    // e.g. console.log(result) to see the actual structure

    return NextResponse.json({ result: AIResp });
  } catch (error) {
    console.error("AI Chat API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
