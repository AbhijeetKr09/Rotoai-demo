import { NextResponse } from "next/server";
import { feedbackCategories } from "@/lib/content";
import {
  checkEmail,
  clientKey,
  mailConfigured,
  oneLine,
  rateLimited,
  rows,
  sendMail,
  str,
} from "@/lib/forms";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!mailConfigured()) {
    return NextResponse.json(
      { error: "Email delivery is not configured on this server. Please email us directly." },
      { status: 503 }
    );
  }
  if (rateLimited(`feedback:${clientKey(req)}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const fd = await req.formData();
  if (str(fd.get("website"))) return NextResponse.json({ ok: true });

  const v = {
    name: str(fd.get("name"), 120),
    organisation: str(fd.get("organisation"), 160),
    email: str(fd.get("email"), 254),
    category: str(fd.get("category"), 80),
    related: str(fd.get("related"), 120),
    rating: str(fd.get("rating"), 2),
    message: str(fd.get("message"), 4000),
  };

  const errors: Record<string, string> = {};
  if (!v.name) errors.name = "Enter your name.";
  if (!checkEmail(v.email)) errors.email = "Enter a valid email address.";
  if (!feedbackCategories.includes(v.category)) errors.category = "Choose a category.";
  if (v.rating && !/^[1-5]$/.test(v.rating)) errors.rating = "Choose a rating from 1 to 5.";
  if (v.message.length < 10) errors.message = "Write at least 10 characters.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });

  const body = rows([
    ["Category", v.category],
    ["Related product / service", v.related],
    ["Rating", v.rating ? `${v.rating} / 5` : ""],
    ["Name", v.name],
    ["Organisation", v.organisation],
    ["Email", v.email],
    ["Feedback", v.message],
  ]);

  try {
    await sendMail({
      to: process.env.MAIL_TO!,
      replyTo: v.email,
      subject: oneLine(`[Feedback] ${v.category} from ${v.name}`),
      ...body,
    });
  } catch (e) {
    console.error("feedback mail failed", e);
    return NextResponse.json({ error: "We could not send your feedback. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
