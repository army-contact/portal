import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT = 'armycomplains@gmail.com';

interface ComplaintPayload {
  name: string;
  phone: string;
  email: string;
  abuseTypes: string;
  description: string;
  voiceNoteDuration: number;
  hasVoiceNote: boolean;
  voiceNote: string | null; // data URL: "data:audio/webm;base64,..."
  timestamp: string;
}

function buildHtml(data: ComplaintPayload): string {
  const abuseTypes = data.abuseTypes.split(', ');

  const descriptionHtml = (data.description || 'Not provided')
    .split('\n')
    .map((line) => (line.trim() ? line : '&nbsp;'))
    .join('<br/>');

  const infoRow = (label: string, value: string) => `
    <tr>
      <td style="padding:11px 20px;color:#6b7280;font-size:13px;font-weight:500;width:90px;vertical-align:top;">${label}</td>
      <td style="padding:11px 20px;color:#111827;font-size:14px;">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width"/></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
<tr><td align="center">
<table width="100%" style="max-width:560px;" cellpadding="0" cellspacing="0">

  <!-- Header bar -->
  <tr><td style="background:#991b1b;padding:16px 24px;border-radius:8px 8px 0 0;">
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="color:#ffffff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;">Complaint Report</td>
      <td align="right" style="color:#fca5a5;font-size:11px;">${data.timestamp}</td>
    </tr></table>
  </td></tr>

  <!-- Title -->
  <tr><td style="background:#1f2937;padding:28px 24px;">
    <p style="margin:0 0 4px;color:#9ca3af;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Sahara Suraksha</p>
    <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:600;">Complaint from ${data.name}</h1>
  </td></tr>

  <!-- Body -->
  <tr><td style="background:#ffffff;padding:0;">

    <!-- Personal Info -->
    <table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid #e5e7eb;">
      <tr><td style="padding:20px 20px 8px;color:#111827;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">Contact Details</td></tr>
      ${infoRow('Name', data.name)}
      ${infoRow('Phone', data.phone || '—')}
      ${infoRow('Email', data.email || '—')}
    </table>

    <!-- Abuse Types -->
    <table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid #e5e7eb;">
      <tr><td style="padding:20px 20px 12px;color:#111827;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">Reported Abuse</td></tr>
      <tr><td style="padding:0 20px 20px;">
        ${abuseTypes.map((t) => `<span style="display:inline-block;background:#fef2f2;color:#991b1b;padding:5px 14px;border-radius:4px;font-size:13px;font-weight:500;margin:0 6px 6px 0;border:1px solid #fecaca;">${t}</span>`).join('')}
      </td></tr>
    </table>

    <!-- Description -->
    <table width="100%" cellpadding="0" cellspacing="0" style="${data.hasVoiceNote ? 'border-bottom:1px solid #e5e7eb;' : ''}">
      <tr><td style="padding:20px 20px 12px;color:#111827;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">Description</td></tr>
      <tr><td style="padding:0 20px 24px;">
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:6px;padding:16px 18px;font-size:14px;color:#374151;line-height:1.7;">${descriptionHtml}</div>
      </td></tr>
    </table>

    ${data.hasVoiceNote ? `
    <!-- Voice Note -->
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:16px 20px 20px;">
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:6px;padding:12px 16px;font-size:13px;color:#166534;">
          Voice recording attached (${Math.round(data.voiceNoteDuration)}s)
        </div>
      </td></tr>
    </table>` : ''}

  </td></tr>

  <!-- Footer -->
  <tr><td style="background:#f9fafb;padding:16px 24px;border-radius:0 0 8px 8px;border-top:1px solid #e5e7eb;">
    <p style="margin:0;color:#9ca3af;font-size:11px;text-align:center;">Sahara Suraksha Portal &mdash; Confidential</p>
  </td></tr>

</table>
</td></tr>
</table>
</body></html>`;
}

export async function POST(request: Request) {
  try {
    const payload: ComplaintPayload = await request.json();

    const attachments: { content: string; filename: string }[] = [];

    if (payload.hasVoiceNote && payload.voiceNote) {
      // voiceNote is a data URL like "data:audio/mpeg;base64,XXXX"
      const base64Content = payload.voiceNote.split(',')[1];
      if (base64Content) {
        attachments.push({
          content: base64Content,
          filename: `voice-note-${Date.now()}.mp3`,
        });
      }
    }

    const { data, error } = await resend.emails.send({
      from: 'Sahara Suraksha <onboarding@resend.dev>',
      to: [RECIPIENT],
      subject: `Complaint — ${payload.name} — ${payload.timestamp}`,
      html: buildHtml(payload),
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ success: true, id: data?.id });
  } catch {
    return Response.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
