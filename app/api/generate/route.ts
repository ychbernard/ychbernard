import { NextResponse } from "next/server";
import { generateEmail, type EmailKind } from "@/lib/openai";
import { getAdminSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { kind, clientMessage, tone } = (await request.json()) as {
      kind: EmailKind;
      clientMessage: string;
      tone: string;
    };

    if (!kind || !clientMessage) {
      return NextResponse.json({ error: "kind and clientMessage are required" }, { status: 400 });
    }

    const email = await generateEmail(kind, clientMessage, tone ?? "professional");

    try {
      const supabase = getAdminSupabase();
      await supabase.from("conversations").insert({
        kind,
        client_message: clientMessage,
        generated_email: email
      });
    } catch {
      // Non-blocking in local/dev mode.
    }

    return NextResponse.json({ email });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
