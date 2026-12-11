function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

type PasswordResetEmailInput = {
  resetUrl: string;
  recipientEmail: string;
  expiresMinutes: number;
};

/**
 * Builds both plain-text and branded HTML bodies for admin password reset emails.
 */
export function buildPasswordResetEmail({
  resetUrl,
  recipientEmail,
  expiresMinutes,
}: PasswordResetEmailInput) {
  const safeUrl = escapeHtml(resetUrl);
  const safeEmail = escapeHtml(recipientEmail);

  const subject = "Reset your ZentoNest admin password";
  const text = [
    "ZentoNest Studio — Password Reset",
    "",
    `We received a request to reset the admin password for ${recipientEmail}.`,
    `Open the link below within ${expiresMinutes} minutes to set a new password:`,
    "",
    resetUrl,
    "",
    "This link can only be used once.",
    "If you did not request a reset, you can safely ignore this email.",
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f8fbef;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#110e0d;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fbef;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="background-color:#101a0b;padding:22px 28px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="width:10px;height:10px;border-radius:999px;background-color:#abce3e;"></td>
                    <td style="padding-left:10px;font-size:15px;font-weight:700;letter-spacing:-0.01em;color:#f8fbef;">
                      ZentoNest Studio
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 28px 24px;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#365314;">
                  Account Recovery
                </p>
                <h1 style="margin:0 0 14px;font-size:24px;line-height:1.25;font-weight:800;letter-spacing:-0.02em;color:#101a0b;">
                  Reset your admin password
                </h1>
                <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#5b6357;">
                  We received a request to update the studio password for
                  <strong style="color:#110e0d;">${safeEmail}</strong>.
                  Use the button below to choose a new password.
                </p>
                <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 22px;">
                  <tr>
                    <td style="border-radius:10px;background-color:#abce3e;">
                      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:13px 24px;font-size:15px;font-weight:700;color:#101a0b;text-decoration:none;">
                        Reset password
                      </a>
                    </td>
                  </tr>
                </table>
                <div style="margin:0 0 20px;padding:12px 14px;border-radius:10px;background-color:#f8fbef;border:1px solid #d9e6b3;font-size:13px;line-height:1.5;color:#365314;">
                  This reset link expires in <strong>${expiresMinutes} minutes</strong> and can only be used once.
                </div>
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#5b6357;">
                  If the button does not work, copy and paste this link into your browser:
                </p>
                <p style="margin:0;padding:10px 12px;border-radius:8px;background-color:#f9fafb;border:1px solid #e5e7eb;font-size:12px;line-height:1.5;word-break:break-all;color:#110e0d;">
                  <a href="${safeUrl}" style="color:#365314;text-decoration:underline;">${safeUrl}</a>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;border-top:1px solid #e5e7eb;background-color:#f9fafb;font-size:12px;line-height:1.5;color:#5b6357;">
                Didn’t ask for a password reset? You can safely ignore this email—your current password stays unchanged.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
