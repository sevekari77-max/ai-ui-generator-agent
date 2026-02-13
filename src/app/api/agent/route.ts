import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { UIPlan } from "@/lib/planSchema";
import { generateUI } from "@/lib/generateUI";
import { validatePlan } from "@/lib/validatePlan";
import { generateCode } from "@/lib/generateCode";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body || typeof body.message !== "string") {
      return NextResponse.json(
        { error: "Invalid request payload" },
        { status: 400 }
      );
    }

    const { message, existingPlan } = body;

    let safeExistingPlan: UIPlan | undefined = undefined;

    if (existingPlan) {
      const validatedExisting = validatePlan(existingPlan);
      if (validatedExisting) {
        safeExistingPlan = validatedExisting;
      }
    }

    const planned = await runPlanner(message, safeExistingPlan);

    if (!planned || !Array.isArray(planned.layout)) {
      return NextResponse.json(
        { error: "Planner returned invalid structure" },
        { status: 400 }
      );
    }

    const validated = validatePlan(planned);

    if (!validated) {
      return NextResponse.json(
        { error: "Plan failed validation" },
        { status: 400 }
      );
    }

    const generated = generateUI(validated);
    const code = generateCode(generated);
    const explanation = await runExplainer(generated, message);

    return NextResponse.json({
      plan: generated,
      explanation,
      code,
    });

  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function runPlanner(
  userMessage: string,
  existingPlan?: UIPlan
): Promise<UIPlan> {

  const systemPrompt = `
You are a UI planning agent.
Return ONLY valid JSON.
No markdown.
No explanation.
`;

  const userPrompt = `
User request:
${userMessage}

Existing plan:
${JSON.stringify(existingPlan || null)}

Return full updated layout.
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    let content = completion.choices[0].message.content;

    if (!content) throw new Error("Empty response");

    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(content);

  } catch {
    console.warn("LLM planner failed. Using fallback.");
    return mockPlanner(userMessage, existingPlan);
  }
}

async function runExplainer(
  newPlan: UIPlan,
  userMessage: string
): Promise<string> {

  const systemPrompt = `
Explain what was created or modified in the UI.
Keep it short.
No markdown.
`;

  const userPrompt = `
User request:
${userMessage}

Final plan:
${JSON.stringify(newPlan)}
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    return completion.choices[0].message.content || "";
  } catch {
    return "Changes applied based on your request.";
  }
}

function mockPlanner(
  userMessage: string,
  existingPlan?: UIPlan
): UIPlan {

  const message = userMessage.toLowerCase();

  if (!existingPlan) {
    return {
      layout: [
        {
          component: "Card",
          props: {
            title: "Initial Card",
            content: "Start building your UI",
          },
        },
      ],
    };
  }

  const newPlan: UIPlan = JSON.parse(JSON.stringify(existingPlan));

  if (message.includes("add button")) {
    newPlan.layout.push({
      component: "Button",
      props: { label: "New Button" },
    });
  }

  if (message.includes("add card")) {
    newPlan.layout.push({
      component: "Card",
      props: {
        title: "New Card",
        content: "Added dynamically",
      },
    });
  }

  return newPlan;
}
