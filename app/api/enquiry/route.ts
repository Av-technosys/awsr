interface EnquiryPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  course?: unknown;
  joiningDate?: unknown;
  message?: unknown;
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = payload as EnquiryPayload;
  const enquiry = {
    name: clean(data.name, 120),
    phone: clean(data.phone, 40),
    email: clean(data.email, 254),
    course: clean(data.course, 160),
    joiningDate: clean(data.joiningDate, 40),
    message: clean(data.message, 3000),
  };

  if (!enquiry.name || !enquiry.phone || enquiry.phone.replace(/\D/g, "").length < 10) {
    return Response.json({ error: "Please provide a name and valid phone number." }, { status: 400 });
  }
  if (enquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL || "agrasenfoundationjpr@gmail.com";
  if (!apiKey || !from) {
    return Response.json({ error: "Email service is not configured." }, { status: 503 });
  }

  const rows = Object.entries({
    Name: enquiry.name,
    Phone: enquiry.phone,
    Email: enquiry.email || "Not provided",
    "Course or examination": enquiry.course || "Not provided",
    "Expected joining date": enquiry.joiningDate || "Not provided",
    Message: enquiry.message || "Not provided",
  });
  const text = rows.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = rows.map(([label, value]) => `<p><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email || undefined,
        subject: `Website enquiry from ${enquiry.name.replace(/[\r\n]/g, " ")}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error("Resend rejected an enquiry email", response.status);
      return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
    }
  } catch {
    console.error("Resend request failed");
    return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
  }

  return Response.json({ sent: true });
}
