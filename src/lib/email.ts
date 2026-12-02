import { Resend } from "resend";

const getResendClient = () => {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key || key.includes("your_resend_api_key")) return null;
  return new Resend(key);
};

const getFromAddress = () =>
  process.env.RESEND_FROM_EMAIL?.trim() || "IEEE ITS SRM IST <onboarding@resend.dev>";

const getChapterNotifyAddress = () =>
  process.env.CHAPTER_NOTIFICATION_EMAIL?.trim() || "ieee.its.srm@gmail.com";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  return `
  <div style="background:#171A17;color:#F3EFE5;padding:32px 20px;font-family:Inter,system-ui,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#212620;border:1px solid rgba(196,119,74,0.35);border-radius:12px;overflow:hidden;">
      <div style="padding:20px 28px;border-bottom:1px solid rgba(167,179,154,0.18);background:#1C201B;">
        <div style="font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#C4774A;text-transform:uppercase;">
          IEEE Information Theory Society • SRM IST
        </div>
        <h1 style="margin:8px 0 0;font-size:20px;color:#F3EFE5;font-weight:600;">${escapeHtml(title)}</h1>
      </div>
      <div style="padding:24px 28px;line-height:1.65;font-size:14px;color:#F3EFE5;">
        ${bodyHtml}
      </div>
      <div style="padding:16px 28px;border-top:1px solid rgba(167,179,154,0.16);font-size:12px;color:#A7B39A;">
        Department of Computing Technologies (CTECH), School of Computing, SRM IST Kattankulathur
      </div>
    </div>
  </div>`;
}

export async function sendEventRegistrationEmails(params: {
  fullName: string;
  email: string;
  registerNumber: string;
  department: string;
  eventTitle: string;
  eventVenue: string;
  eventDateFormatted: string;
}) {
  const resend = getResendClient();
  if (!resend) return { sent: false, reason: "resend_not_configured" };

  try {
    await Promise.all([
      resend.emails.send({
        from: getFromAddress(),
        to: params.email,
        subject: `Registration Confirmed: ${params.eventTitle} — IEEE ITS SRM IST`,
        html: wrapEmailLayout(
          "Event Registration Confirmed",
          `<p>Hello ${escapeHtml(params.fullName)},</p>
           <p>Your registration for <strong>${escapeHtml(params.eventTitle)}</strong> has been confirmed.</p>
           <div style="background:#171A17;border:1px solid rgba(167,179,154,0.2);padding:14px 16px;border-radius:8px;margin:16px 0;">
             <div><strong>Register Number:</strong> ${escapeHtml(params.registerNumber)}</div>
             <div><strong>Department:</strong> ${escapeHtml(params.department)}</div>
             <div><strong>Date &amp; Time:</strong> ${escapeHtml(params.eventDateFormatted)}</div>
             <div><strong>Venue:</strong> ${escapeHtml(params.eventVenue)}</div>
           </div>
           <p style="color:#A7B39A;">We look forward to welcoming you at SRM Institute of Science and Technology.</p>`
        ),
      }),
      resend.emails.send({
        from: getFromAddress(),
        to: getChapterNotifyAddress(),
        subject: `[Event Registration] ${params.fullName} — ${params.eventTitle}`,
        html: wrapEmailLayout(
          "New Student Event Registration",
          `<p><strong>Participant:</strong> ${escapeHtml(params.fullName)} (${escapeHtml(params.registerNumber)})</p>
           <p><strong>Email:</strong> ${escapeHtml(params.email)}</p>
           <p><strong>Department:</strong> ${escapeHtml(params.department)}</p>
           <p><strong>Event:</strong> ${escapeHtml(params.eventTitle)}</p>`
        ),
      }),
    ]);
    return { sent: true };
  } catch (err) {
    console.error("Failed sending event registration emails:", err);
    return { sent: false, reason: "send_failed" };
  }
}

export async function sendRecruitmentApplicationEmails(params: {
  fullName: string;
  email: string;
  registerNumber: string;
  department: string;
  preferredDomain: string;
  campaignTitle: string;
}) {
  const resend = getResendClient();
  if (!resend) return { sent: false, reason: "resend_not_configured" };

  try {
    await Promise.all([
      resend.emails.send({
        from: getFromAddress(),
        to: params.email,
        subject: `Application Received: ${params.campaignTitle} — IEEE ITS SRM IST`,
        html: wrapEmailLayout(
          "Membership Application Received",
          `<p>Hello ${escapeHtml(params.fullName)},</p>
           <p>Thank you for applying to the <strong>IEEE Information Theory Society — SRM IST Student Branch Chapter</strong>.</p>
           <div style="background:#171A17;border:1px solid rgba(196,119,74,0.3);padding:14px 16px;border-radius:8px;margin:16px 0;">
             <div><strong>Cycle:</strong> ${escapeHtml(params.campaignTitle)}</div>
             <div><strong>Preferred Domain:</strong> ${escapeHtml(params.preferredDomain)}</div>
             <div><strong>Register Number:</strong> ${escapeHtml(params.registerNumber)}</div>
           </div>
           <p style="color:#A7B39A;">Our domain leads and faculty coordinators will review your application and send status updates directly to this email.</p>`
        ),
      }),
      resend.emails.send({
        from: getFromAddress(),
        to: getChapterNotifyAddress(),
        subject: `[Recruitment Application] ${params.fullName} (${params.preferredDomain})`,
        html: wrapEmailLayout(
          "New Chapter Recruitment Application",
          `<p><strong>Applicant:</strong> ${escapeHtml(params.fullName)} (${escapeHtml(params.registerNumber)})</p>
           <p><strong>Email:</strong> ${escapeHtml(params.email)}</p>
           <p><strong>Department:</strong> ${escapeHtml(params.department)}</p>
           <p><strong>Preferred Domain:</strong> ${escapeHtml(params.preferredDomain)}</p>`
        ),
      }),
    ]);
    return { sent: true };
  } catch (err) {
    console.error("Failed sending recruitment emails:", err);
    return { sent: false, reason: "send_failed" };
  }
}

export async function sendContactNotificationEmail(params: {
  fullName: string;
  email: string;
  registerNumberOrDept?: string | null;
  message?: string | null;
}) {
  const resend = getResendClient();
  if (!resend) return { sent: false, reason: "resend_not_configured" };

  try {
    await resend.emails.send({
      from: getFromAddress(),
      to: getChapterNotifyAddress(),
      subject: `[Chapter Inquiry] ${params.fullName}`,
      html: wrapEmailLayout(
        "New Public Inquiry",
        `<p><strong>From:</strong> ${escapeHtml(params.fullName)} (${escapeHtml(params.email)})</p>
         ${
           params.registerNumberOrDept
             ? `<p><strong>Reg No / Dept:</strong> ${escapeHtml(params.registerNumberOrDept)}</p>`
             : ""
         }
         <p><strong>Message:</strong><br/>${escapeHtml(params.message || "General chapter interest inquiry.")}</p>`
      ),
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed sending contact notification:", err);
    return { sent: false, reason: "send_failed" };
  }
}
