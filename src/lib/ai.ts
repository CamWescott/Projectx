import Anthropic from "@anthropic-ai/sdk";
import { ProspectInfo, GeneratedEmail, SubjectLineVariant, EmailSequence, GenerateRequest } from "@/types";

const anthropic = new Anthropic();

export async function generateEmailSequence(
  prospect: ProspectInfo,
  request: GenerateRequest
): Promise<EmailSequence> {
  const tone = request.tone || "professional";
  const senderName = request.senderName || "there";
  const senderCompany = request.senderCompany || "our company";
  const senderValue = request.senderValue || "help you grow your business";

  const prompt = `You are an expert cold email copywriter. Generate a personalized cold email outreach sequence for the following prospect.

PROSPECT INFO:
- Name: ${prospect.name}
${prospect.title ? `- Title: ${prospect.title}` : ""}
${prospect.company ? `- Company: ${prospect.company}` : ""}
${prospect.industry ? `- Industry: ${prospect.industry}` : ""}
${prospect.bio ? `- Background: ${prospect.bio.slice(0, 1000)}` : ""}

SENDER INFO:
- Sender Name: ${senderName}
- Sender Company: ${senderCompany}
- Value Proposition: ${senderValue}

TONE: ${tone}

Generate a sequence of 5 emails:
1. **Initial outreach** (Day 0) — personalized, reference something specific about the prospect
2. **Follow-up 1** (Day 3) — add value, share an insight or resource
3. **Follow-up 2** (Day 7) — social proof, mention a relevant case study or result
4. **Follow-up 3** (Day 14) — different angle, try a new hook
5. **Breakup email** (Day 21) — final friendly nudge, low pressure

For each email, also provide 2 subject line variations (A and B) for A/B testing.

IMPORTANT RULES:
- Keep emails concise (50-150 words each)
- Use the prospect's first name naturally
- Reference specific details from their profile/background
- Include a clear, low-friction CTA in each email
- Make each follow-up independent (don't assume prior emails were read)
- Vary the approach and hook across emails
- No generic filler — every sentence should serve a purpose

Respond ONLY with valid JSON in this exact format:
{
  "emails": [
    {
      "id": 1,
      "type": "initial",
      "subject": "subject line here",
      "body": "email body here",
      "sendDay": 0
    },
    {
      "id": 2,
      "type": "follow_up_1",
      "subject": "subject line here",
      "body": "email body here",
      "sendDay": 3
    },
    {
      "id": 3,
      "type": "follow_up_2",
      "subject": "subject line here",
      "body": "email body here",
      "sendDay": 7
    },
    {
      "id": 4,
      "type": "follow_up_3",
      "subject": "subject line here",
      "body": "email body here",
      "sendDay": 14
    },
    {
      "id": 5,
      "type": "breakup",
      "subject": "subject line here",
      "body": "email body here",
      "sendDay": 21
    }
  ],
  "subjectLines": [
    { "emailId": 1, "variantA": "subject A", "variantB": "subject B" },
    { "emailId": 2, "variantA": "subject A", "variantB": "subject B" },
    { "emailId": 3, "variantA": "subject A", "variantB": "subject B" },
    { "emailId": 4, "variantA": "subject A", "variantB": "subject B" },
    { "emailId": 5, "variantA": "subject A", "variantB": "subject B" }
  ]
}`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Unexpected response format from AI");
  }

  // Extract JSON from the response (handle potential markdown wrapping)
  let jsonStr = content.text.trim();
  const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim();
  }

  const parsed = JSON.parse(jsonStr) as {
    emails: GeneratedEmail[];
    subjectLines: SubjectLineVariant[];
  };

  return {
    prospectInfo: prospect,
    emails: parsed.emails,
    subjectLines: parsed.subjectLines,
  };
}
