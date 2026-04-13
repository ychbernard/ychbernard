import { NextResponse } from "next/server";
import { sendEmailWithGmail } from "@/lib/gmail";

export async function POST(request: Request) {
  try {
    const { to, subject, body, accessToken } = (await request.json()) as {
      to: string;
      subject: string;
      body: string;
      accessToken?: string;
    };

    if (!to || !subject || !body) {
      return NextResponse.json({ error: "to, subject, body required" }, { status: 400 });
    }

    const token = accessToken ?? process.env.GMAIL_ACCESS_TOKEN;

    if (!token) {
      return NextResponse.json({ error: "No Gmail access token provided" }, { status: 400 });
    }

    const result = await sendEmailWithGmail(token, to, subject, body);
    return NextResponse.json({ success: true, id: result.id });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
