const nodemailer = require('nodemailer')
const { contactEmail, logoUrl } = require('../config/mail')

let transporter

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function getTransporter() {
  const user = process.env.EMAIL_USER
  const pass = process.env.EMAIL_PASSWORD
  if (!user || !pass) {
    const error = new Error('Email is not configured')
    error.status = 500
    throw error
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',
      port: 465,
      secure: true,
      auth: { user, pass },
    })
  }
  return transporter
}

function detailsHtml(rows) {
  return rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<p style="margin:8px 0;font-size:15px;line-height:1.4;"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`,
    )
    .join('')
}

function thankYouHtml(name, kind) {
  const safeName = escapeHtml(name)
  const received =
    kind === 'quote'
      ? 'We received your quote request and a member of the team will reply within one business day.'
      : 'We received your message and a member of the team will reply within one business day.'

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#F5F5F5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F5;">
      <tr>
        <td align="center" style="padding:32px 12px;">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="height:6px;background:#0A0A0A;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 36px 4px;">
                <img src="${logoUrl}" alt="MISK" width="156" style="display:block;width:156px;max-width:156px;height:auto;border:0;" />
              </td>
            </tr>
            <tr>
              <td style="padding:16px 36px 0;font-family:Arial,Helvetica,sans-serif;color:#0A0A0A;">
                <h1 style="margin:0;font-size:26px;line-height:1.2;font-weight:700;letter-spacing:-0.02em;">Thank you, ${safeName}.</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 36px 32px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#3a3a3a;">
                <p style="margin:0 0 14px;">${received}</p>
                <p style="margin:0;">If you want to add anything in the meantime, reply to this email and it will reach the team directly.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 36px 24px;border-top:1px solid #ececec;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#888888;">
                MISK<br />
                <a href="mailto:${contactEmail}" style="color:#0A0A0A;text-decoration:none;">${contactEmail}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

async function sendInquiryEmail({ replyTo, customerName, kind, subject, rows }) {
  const transport = getTransporter()
  const from = `"MISK" <${process.env.EMAIL_USER}>`

  await transport.sendMail({
    from,
    to: contactEmail,
    replyTo,
    subject,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;color:#0A0A0A;">${detailsHtml(rows)}</div>`,
  })

  const thankYouSubject =
    kind === 'quote' ? 'We received your quote request' : 'We received your message'

  await transport.sendMail({
    from,
    to: replyTo,
    replyTo: contactEmail,
    subject: thankYouSubject,
    html: thankYouHtml(customerName, kind),
  })
}

module.exports = sendInquiryEmail
