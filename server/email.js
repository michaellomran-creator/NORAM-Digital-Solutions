import nodemailer from 'nodemailer';

export const OFFICIAL_CONTACT_RECIPIENT = 'noramdigitalsolutions@gmail.com';
export const INQUIRY_EMAIL_SUBJECT = 'New Project Inquiry — NORAM DIGITAL SOLUTIONS';

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeSmtpError(err) {
  const raw = String(err?.message || 'SMTP delivery error');
  // Never leak credentials or auth tokens in logs or database records
  return raw
    .replace(/(auth|pass|password|token|secret)\s*[:=]\s*\S+/gi, '$1=[REDACTED]')
    .slice(0, 300);
}

export function resolveSmtpConfig(env = process.env) {
  const host = (env.SMTP_HOST || '').trim();
  const port = Number(env.SMTP_PORT) || 587;
  const secure = String(env.SMTP_SECURE || 'false').toLowerCase() === 'true';
  const user = (env.SMTP_USER || '').trim();
  const pass = (env.SMTP_PASS || '').trim();
  const configuredTo = (env.CONTACT_TO || OFFICIAL_CONTACT_RECIPIENT).trim().toLowerCase();

  if (configuredTo !== OFFICIAL_CONTACT_RECIPIENT) {
    throw new Error('Invalid CONTACT_TO configuration: recipient must remain fixed to official NORAM inbox.');
  }

  if (!host || !user || !pass) {
    throw new Error('SMTP credentials are not fully configured.');
  }

  return {
    host,
    port,
    secure,
    user,
    pass,
    to: OFFICIAL_CONTACT_RECIPIENT,
  };
}

export function buildInquiryEmailContent({ inquiryId, data, submittedAt = new Date() }) {
  const formattedUtc = submittedAt.toUTCString();
  const isoTimestamp = submittedAt.toISOString();

  const organizationDisplay = data.organization || 'Not provided';
  const phoneDisplay = data.phone || 'Not provided';
  const budgetDisplay = data.projectBudget || 'Not specified';

  const safeRef = `#NRM-${escapeHtml(inquiryId)}`;
  const safeName = escapeHtml(data.fullName);
  const safeEmail = escapeHtml(data.email);
  const safeOrg = escapeHtml(organizationDisplay);
  const safePhone = escapeHtml(phoneDisplay);
  const safeService = escapeHtml(data.serviceOfInterest);
  const safeBudget = escapeHtml(budgetDisplay);
  const safeDetailsHtml = escapeHtml(data.projectDetails).replace(/\r?\n/g, '<br />');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(INQUIRY_EMAIL_SUBJECT)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0B132B;font-family:Arial,Helvetica,sans-serif;color:#F4D6B0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0B132B;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#1C2541;border:1px solid #3A506B;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;border-bottom:1px solid #3A506B;background-color:#0B132B;">
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#5BC0DE;font-weight:bold;">
                  NORAM DIGITAL SOLUTIONS
                </div>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#F4D6B0;">
                  New Project Inquiry
                </h1>
                <p style="margin:8px 0 0;font-size:13px;color:#5BC0DE;">
                  Reference ${safeRef} &bull; ${escapeHtml(formattedUtc)}
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;width:170px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Full Name
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#F4D6B0;font-weight:bold;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Email Address
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#F4D6B0;">
                      <a href="mailto:${safeEmail}" style="color:#5BC0DE;text-decoration:underline;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Organization
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#F4D6B0;">
                      ${safeOrg}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Phone Number
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#F4D6B0;">
                      ${safePhone}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Service of Interest
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#D97706;font-weight:bold;">
                      ${safeService}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;">
                      Project Budget
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #3A506B;font-size:14px;color:#F4D6B0;">
                      ${safeBudget}
                    </td>
                  </tr>
                </table>

                <div style="margin-top:24px;">
                  <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5BC0DE;margin-bottom:10px;">
                    Project Details
                  </div>
                  <div style="background-color:#0B132B;border:1px solid #3A506B;border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.65;color:#F4D6B0;">
                    ${safeDetailsHtml}
                  </div>
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:18px 32px;border-top:1px solid #3A506B;background-color:#0B132B;font-size:12px;color:#5BC0DE;">
                Submitted via NORAM DIGITAL SOLUTIONS website contact form (${escapeHtml(isoTimestamp)}). Reply directly to respond to ${safeName}.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    'NORAM DIGITAL SOLUTIONS — New Project Inquiry',
    '================================================',
    `Reference: #NRM-${inquiryId}`,
    `Submitted At: ${formattedUtc} (${isoTimestamp})`,
    '',
    `Full Name: ${data.fullName}`,
    `Email Address: ${data.email}`,
    `Organization: ${organizationDisplay}`,
    `Phone Number: ${phoneDisplay}`,
    `Service of Interest: ${data.serviceOfInterest}`,
    `Project Budget: ${budgetDisplay}`,
    '',
    'Project Details:',
    '------------------------------------------------',
    data.projectDetails,
  ].join('\n');

  return {
    subject: INQUIRY_EMAIL_SUBJECT,
    html,
    text,
  };
}

export async function sendInquiryEmail({ inquiryId, data, transporterFactory }) {
  const config = resolveSmtpConfig();

  const transporter = transporterFactory
    ? transporterFactory(config)
    : nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        auth: {
          user: config.user,
          pass: config.pass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

  const { subject, html, text } = buildInquiryEmailContent({ inquiryId, data });

  const info = await transporter.sendMail({
    from: `"NORAM DIGITAL SOLUTIONS" <${config.user}>`,
    to: OFFICIAL_CONTACT_RECIPIENT,
    replyTo: data.email,
    subject,
    text,
    html,
  });

  const accepted = Array.isArray(info?.accepted) ? info.accepted : [];
  const rejected = Array.isArray(info?.rejected) ? info.rejected : [];

  if (rejected.length > 0 || accepted.length === 0) {
    throw new Error('SMTP server did not accept the inquiry recipient.');
  }

  return {
    accepted: true,
    messageId: info?.messageId || null,
  };
}
