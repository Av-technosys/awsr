import { validateEnquiry, type EnquiryValues } from "@/lib/enquiry";
import { buildEnquiryEmail } from "@/lib/enquiry-email";

type EnquiryPayload = Partial<Record<keyof EnquiryValues, unknown>>;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = payload as EnquiryPayload;
  const enquiry = {
    name: clean(data.name),
    phone: clean(data.phone),
    email: clean(data.email),
    course: clean(data.course),
    joiningDate: clean(data.joiningDate),
    message: clean(data.message),
  };

  const fieldErrors = validateEnquiry(enquiry);
  if (Object.keys(fieldErrors).length > 0) {
    return Response.json({ error: "Please check the highlighted details.", fieldErrors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL || "agrasenfoundationjpr@gmail.com";
  if (!apiKey || !from) {
    return Response.json({ error: "Enquiries are temporarily unavailable. Please call the residence office." }, { status: 503 });
  }

  const { html, text } = buildEnquiryEmail(enquiry);
  const senderAddress = (from.match(/<([^<>]+)>/)?.[1] ?? from).trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Shri Agrasen Progressive Foundation <${senderAddress}>`,
        to: [to],
        reply_to: enquiry.email || undefined,
        subject: `General enquiry from ${enquiry.name.replace(/[\r\n]/g, " ")}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error("Resend rejected an enquiry email", response.status);
      return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
    }
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return Response.json({ error: "The request is taking longer than expected. Please contact the residence office before trying again." }, { status: 504 });
    }
    console.error("Resend request failed");
    return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
  }

  return Response.json({ sent: true });
}
