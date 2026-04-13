import OpenAI from "openai";

const hasOpenAIKey = Boolean(process.env.OPENAI_API_KEY);
export const openai = hasOpenAIKey ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export type EmailKind = "reply" | "follow_up" | "proposal";

const prompts: Record<EmailKind, string> = {
  reply:
    "Write a concise and professional client email reply. Include empathy, clear next steps, and a CTA.",
  follow_up:
    "Write a polite follow-up email for a freelancer to re-engage a potential client. Keep it actionable.",
  proposal:
    "Write a proposal/quotation style email with scope summary, timeline, and pricing confidence."
};

export async function generateEmail(kind: EmailKind, clientMessage: string, tone: string) {
  const prompt = prompts[kind];
  if (!openai) {
    const intro =
      kind === "reply"
        ? "Thank you for sharing the project details."
        : kind === "follow_up"
          ? "I wanted to follow up regarding your project."
          : "Thank you for the opportunity to propose a solution for your project.";

    return `${intro}

Based on your message, I can support this with a ${tone} approach focused on outcomes and communication clarity.

Suggested next steps:
1) Confirm scope and success criteria
2) Align timeline and milestones
3) Finalize budget and kickoff date

If you'd like, I can send a finalized plan today and start immediately after approval.

Best regards,
[Your Name]`;
  }

  const completion = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: [
      { role: "system", content: prompt },
      {
        role: "user",
        content: `Client message/context:\n${clientMessage}\n\nPreferred tone: ${tone}`
      }
    ],
    temperature: 0.65
  });

  return completion.output_text;
}
