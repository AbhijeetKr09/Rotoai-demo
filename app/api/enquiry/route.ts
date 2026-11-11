import { NextResponse } from "next/server";
import { enquiryTypes } from "@/lib/content";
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

const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED = [".pdf", ".png", ".jpg", ".jpeg", ".csv", ".xlsx", ".xls", ".docx", ".txt"];

export async function POST(req: Request) {
  if (!mailConfigured()) {
    return NextResponse.json(
      { error: "Email delivery is not configured on this server. Please email us directly." },
      { status: 503 }
    );
  }
  if (rateLimited(`enquiry:${clientKey(req)}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const fd = await req.formData();
  // Honeypot: real users never fill this field.
  if (str(fd.get("website"))) return NextResponse.json({ ok: true });

  const v = {
    name: str(fd.get("name"), 120),
    company: str(fd.get("company"), 160),
    email: str(fd.get("email"), 254),
    phone: str(fd.get("phone"), 40),
    industry: str(fd.get("industry"), 80),
    type: str(fd.get("type"), 80),
    interest: str(fd.get("interest"), 120),
    deployment: str(fd.get("deployment"), 40),
    message: str(fd.get("message"), 4000),
  };

  const errors: Record<string, string> = {};
  if (!v.name) errors.name = "Enter your full name.";
  if (!v.company) errors.company = "Enter your company or organisation.";
  if (!checkEmail(v.email)) errors.email = "Enter a valid business email.";
  if (!enquiryTypes.includes(v.type)) errors.type = "Choose an enquiry type.";
  if (v.message.length < 10) errors.message = "Describe your requirement in at least 10 characters.";

  const file = fd.get("attachment");
  let attachment: { filename: string; content: Buffer } | undefined;
  if (file instanceof File && file.size > 0) {
    const lower = file.name.toLowerCase();
    if (!ALLOWED.some((ext) => lower.endsWith(ext))) errors.attachment = "Attach a PDF, image, CSV, Excel, Word or text file.";
    else if (file.size > MAX_FILE) errors.attachment = "The file must be 5 MB or smaller.";
    else attachment = { filename: file.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await file.arrayBuffer()) };
  }
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });

  const body = rows([
    ["Enquiry type", v.type],
    ["Product / service", v.interest],
    ["Deployment preference", v.deployment],
    ["Name", v.name],
    ["Company", v.company],
    ["Email", v.email],
    ["Phone", v.phone],
    ["Industry", v.industry],
    ["Requirement", v.message],
  ]);

  try {
    await sendMail({
      to: process.env.MAIL_TO!,
      replyTo: v.email,
      subject: oneLine(`[Enquiry] ${v.type} from ${v.name}, ${v.company}`),
      ...body,
      attachments: attachment ? [attachment] : undefined,
    });
    await sendMail({
      to: v.email,
      subject: "We received your enquiry. RotoAI",
      text: `Hello ${oneLine(v.name)},\n\nThank you for contacting RotoAI. We have received your enquiry about "${oneLine(v.type)}" and will reply to this address.\n\nA copy of what you sent:\n\n${body.text}\n\nRotoAI Pvt. Ltd.`,
      html: `<p>Hello ${oneLine(v.name).replace(/</g, "&lt;")},</p><p>Thank you for contacting RotoAI. We have received your enquiry and will reply to this address.</p>${body.html}<p>RotoAI Pvt. Ltd.</p>`,
    });
  } catch (e) {
    console.error("enquiry mail failed", e);
    return NextResponse.json({ error: "We could not send your enquiry. Please try again or email us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
