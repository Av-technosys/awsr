import type { EnquiryValues } from "@/lib/enquiry";
import { site } from "@/lib/site";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

export function buildEnquiryEmail(enquiry: EnquiryValues, receivedAt = new Date()) {
  const joiningDate = enquiry.joiningDate
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${enquiry.joiningDate}T00:00:00Z`))
    : "Not specified";
  const received = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata",
  }).format(receivedAt);
  const details = [
    ["Full name", enquiry.name],
    ["Phone number", enquiry.phone],
    ["Email address", enquiry.email || "Not provided"],
    ["Course / examination", enquiry.course || "Not specified"],
    ["Expected joining date", joiningDate],
  ];
  const rows = details.map(([label, value]) => `
    <tr>
      <td style="width:38%;padding:16px 12px 16px 0;border-bottom:1px solid #e2e8f0;vertical-align:top;font-size:13px;line-height:22px;color:#64748b;">${escapeHtml(label)}</td>
      <td style="padding:16px 0;border-bottom:1px solid #e2e8f0;vertical-align:top;font-size:15px;line-height:24px;font-weight:600;color:#061f59;overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(value)}</td>
    </tr>`).join("");
  const reply = enquiry.email ? `<a href="${escapeHtml(`mailto:${enquiry.email}`)}" style="display:inline-block;margin:0 10px 10px 0;padding:13px 20px;border-radius:6px;background:#c60008;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;">Reply to enquiry</a>` : "";
  const phoneHref = `tel:${enquiry.phone.replace(/[^\d+]/g, "")}`;

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>General enquiry</title></head>
<body style="margin:0;padding:0;background:#f3f6fc;font-family:Arial,Helvetica,sans-serif;color:#17233b;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">New enquiry from ${escapeHtml(enquiry.name)}. Contact details and requirements are included below.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6fc;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <tr><td style="height:4px;background:#c60008;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 28px 30px;background:#061f59;">
          <p style="margin:0 0 14px;font-size:11px;line-height:18px;letter-spacing:2px;text-transform:uppercase;color:#cbd5e1;">${escapeHtml(site.name)}</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:38px;font-weight:normal;color:#ffffff;">General enquiry</h1>
          <p style="margin:12px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">Received ${escapeHtml(received)} IST</p>
        </td></tr>
        <tr><td style="padding:28px;">
          <p style="margin:0 0 12px;font-size:15px;line-height:26px;color:#475569;">A student, parent or guardian has contacted the residence through the website. Their details are below.</p>
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;table-layout:fixed;">${rows}</table>
          <p style="margin:28px 0 12px;font-size:12px;line-height:20px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#061f59;">Message</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:18px 20px;border-left:3px solid #c60008;background:#f3f6fc;font-size:15px;line-height:26px;color:#334155;overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(enquiry.message || "No additional message was provided.").replace(/\r?\n/g, "<br>")}</td></tr></table>
          <div style="margin-top:28px;">
            ${reply}<a href="${escapeHtml(phoneHref)}" style="display:inline-block;margin:0 0 10px;padding:12px 20px;border:1px solid #061f59;border-radius:6px;color:#061f59;text-decoration:none;font-size:14px;font-weight:600;">Call enquirer</a>
          </div>
          <p style="margin:6px 0 0;font-size:12px;line-height:21px;color:#64748b;">${enquiry.email ? "You can also reply directly to this email to contact the person who submitted the enquiry." : "No email address was provided. Please use the phone number above to follow up."}</p>
        </td></tr>
        <tr><td style="padding:20px 28px;border-top:1px solid #e2e8f0;background:#f8fafc;">
          <p style="margin:0;font-size:12px;line-height:21px;color:#64748b;">${escapeHtml(site.name)}<br>${escapeHtml(site.organisation)}<br>Submitted through the website enquiry form.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  const text = [
    site.name, "GENERAL ENQUIRY", `Received: ${received} IST`,
    ...details.map(([label, value]) => `${label}: ${value}`),
    `Message:\n${enquiry.message || "No additional message was provided."}`, site.organisation,
  ].join("\n\n");

  return { html, text };
}
