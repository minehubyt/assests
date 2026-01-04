
/**
 * CRITICAL: If you still see the "testing emails" error, your browser is likely
 * using a cached version of this file. Hard refresh (Ctrl+F5) or clear cache.
 */
const DEFAULT_SENDER = 'Vedartha Global <noreply@thetaxjournal.in>';

export async function sendResendMail(to: string, subject: string, html: string) {
  try {
    console.log(`[Resend Service] Requesting delivery to: ${to}`);
    const response = await fetch('/api/mail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: DEFAULT_SENDER,
        to: to,
        subject: subject,
        html: html
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Resend Transmission Failed');
    return data;
  } catch (error: any) {
    console.error('[Resend Service] Fatal Error:', error.message);
    throw error;
  }
}

const commonStyles = `
  body { font-family: 'Open Sans', Helvetica, Arial, sans-serif; line-height: 1.6; color: #000000; margin: 0; padding: 0; background-color: #ffffff; }
  .wrapper { width: 100%; background-color: #ffffff; padding: 0; margin: 0; }
  .container { max-width: 650px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0; }
  .header-banner { background-color: #000000; padding: 40px; text-align: center; }
  .header-banner img { filter: brightness(0) invert(1); display: inline-block; }
  .content { padding: 40px; }
  .h1 { font-size: 44px; font-weight: 800; text-transform: none; letter-spacing: -2px; margin: 0 0 35px 0; line-height: 1; color: #000000; }
  .greeting { font-size: 18px; margin-bottom: 25px; color: #000000; font-weight: 600; }
  .body-text { font-size: 16px; color: #333333; margin-bottom: 30px; line-height: 1.6; }
  .summary-box { background-color: #f9f9f9; border-left: 5px solid #86BC25; padding: 30px; margin: 35px 0; }
  .summary-label { font-size: 12px; color: #888888; margin-bottom: 12px; display: block; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
  .summary-quote { font-size: 16px; color: #333333; font-style: italic; font-weight: 400; margin: 0; }
  .cta-link { display: inline-block; font-weight: 800; text-transform: uppercase; font-size: 11px; letter-spacing: 2px; color: #86BC25; text-decoration: none; margin: 25px 0; border-bottom: 2px solid #86BC25; padding-bottom: 4px; }
  .motto { font-size: 16px; font-weight: 800; color: #000000; margin: 40px 0 20px 0; }
  .footer { background-color: #fafafa; padding: 40px; border-top: 1px solid #eeeeee; font-size: 11px; color: #888888; line-height: 1.8; }
  .footer-links { margin-top: 20px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
  .footer-links a { color: #000000; text-decoration: none; margin-right: 15px; }
`;

const LOGO_URL = "https://res.cloudinary.com/dtgufvwb5/image/upload/v1765436446/Vedartha_Global_Consultancy_LOGO-removebg-preview_xt90yx.png";

export const resendTemplates = {
  contactClient: (data: any) => `
    <!DOCTYPE html>
    <html>
      <head><style>${commonStyles}</style></head>
      <body>
        <div class="wrapper">
          <div class="container">
            <div class="header-banner">
              <img src="${LOGO_URL}" alt="Vedartha Global" height="38">
            </div>
            <div class="content">
              <h1 class="h1">Strategic<br/>Acknowledgment.</h1>
              <p class="greeting">Hello ${data.firstName},</p>
              <p class="body-text">We have successfully received your inquiry regarding <strong>${data.inquiryType || 'General Inquiry'}</strong> for <strong>${data.organization || 'your organization'}</strong>.</p>
              
              <div class="summary-box">
                <span class="summary-label">Reference Summary</span>
                <p class="summary-quote">"${data.message}"</p>
              </div>

              <p class="body-text">A sector specialist from our global network will review your requirements and connect with you within 24 business hours.</p>
              
              <a href="https://www.vedartha.com/insights" class="cta-link">View Global Insights</a>
              
              <p class="motto">Impact that matters.™</p>
            </div>
            <div class="footer">
              <p>© 2026 Vedartha International Limited. Vedartha refers to one or more of Vedartha International Limited and its global network of member firms, each of which is a legally separate and independent entity. Vedartha International Limited (also referred to as "Vedartha Global") does not provide services to clients directly.</p>
              <div class="footer-links">
                <a href="#">Privacy Notice</a> | <a href="#">Terms of Use</a> | <a href="#">Global Office Directory</a>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `,
  rfpClient: (data: any) => `
    <!DOCTYPE html>
    <html>
      <head><style>${commonStyles}</style></head>
      <body>
        <div class="wrapper">
          <div class="container">
            <div class="header-banner">
              <img src="${LOGO_URL}" alt="Vedartha Global" height="38">
            </div>
            <div class="content">
              <h1 class="h1">Proposal<br/>Transmission Received.</h1>
              <p class="greeting">Hello ${data.firstName},</p>
              <p class="body-text">We have successfully received your strategic proposal request regarding <strong>${data.serviceLine}</strong> for <strong>${data.company}</strong>.</p>
              
              <div class="summary-box">
                <span class="summary-label">Engagement Overview</span>
                <p class="summary-quote">"${data.projectOverview}"</p>
              </div>

              <p class="body-text">Our specialists are currently analyzing your requirements. A lead partner from our global practice will contact you within 24 business hours to discuss the next phases of engagement.</p>
              
              <a href="https://www.vedartha.com/services" class="cta-link">Explore Our Capabilities</a>
              
              <p class="motto">Impact that matters.™</p>
            </div>
            <div class="footer">
              <p>© 2026 Vedartha International Limited. Vedartha refers to one or more of Vedartha International Limited and its global network of member firms, each of which is a legally separate and independent entity. Vedartha International Limited (also referred to as "Vedartha Global") does not provide services to clients directly.</p>
              <div class="footer-links">
                <a href="#">Privacy Notice</a> | <a href="#">Terms of Use</a> | <a href="#">Global Office Directory</a>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `,
  rfpAdmin: (data: any) => `
    <!DOCTYPE html>
    <html>
      <head><style>${commonStyles}</style></head>
      <body>
        <div class="wrapper">
          <div class="container">
            <div class="header-banner">
              <img src="${LOGO_URL}" alt="Vedartha Global" height="38">
            </div>
            <div class="content">
              <div style="height: 4px; background-color: #86BC25; width: 60px; margin-bottom: 25px;"></div>
              <h1 class="h1" style="font-size: 32px; margin-bottom: 30px;">New RFP<br/>Submission</h1>
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 30px;">
                <tr>
                  <td width="30%" style="padding-bottom: 15px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: #888; letter-spacing: 1px;">Organization</td>
                  <td style="padding-bottom: 15px; font-size: 15px; font-weight: 600; color: #000;">${data.company}</td>
                </tr>
                <tr>
                  <td width="30%" style="padding-bottom: 15px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: #888; letter-spacing: 1px;">Service Line</td>
                  <td style="padding-bottom: 15px; font-size: 15px; font-weight: 600; color: #86BC25;">${data.serviceLine}</td>
                </tr>
                <tr>
                  <td width="30%" style="padding-bottom: 15px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: #888; letter-spacing: 1px;">Lead Contact</td>
                  <td style="padding-bottom: 15px; font-size: 15px; font-weight: 600; color: #000;">${data.firstName} ${data.lastName} (${data.email})</td>
                </tr>
              </table>
              
              <div class="summary-box">
                <span class="summary-label">Scope Intelligence</span>
                <p class="summary-quote">"${data.projectOverview}"</p>
              </div>
            </div>
            <div class="footer"><p>© 2026 Vedartha Global Internal Operations. Generated via Premium Portal.</p></div>
          </div>
        </div>
      </body>
    </html>
  `,
  contactAdmin: (data: any) => `
    <!DOCTYPE html>
    <html>
      <head><style>${commonStyles}</style></head>
      <body>
        <div class="wrapper">
          <div class="container">
            <div class="header-banner">
              <img src="${LOGO_URL}" alt="Vedartha Global" height="38">
            </div>
            <div class="content">
              <div style="height: 4px; background-color: #86BC25; width: 60px; margin-bottom: 25px;"></div>
              <h1 class="h1" style="font-size: 32px; margin-bottom: 30px;">New Contact<br/>Inquiry</h1>
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 30px;">
                <tr>
                  <td width="30%" style="padding-bottom: 15px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: #888; letter-spacing: 1px;">Sender</td>
                  <td style="padding-bottom: 15px; font-size: 15px; font-weight: 600; color: #000;">${data.firstName} ${data.lastName} (${data.email})</td>
                </tr>
                <tr>
                  <td width="30%" style="padding-bottom: 15px; font-size: 11px; font-weight: 800; text-transform: uppercase; color: #888; letter-spacing: 1px;">Subject</td>
                  <td style="padding-bottom: 15px; font-size: 15px; font-weight: 600; color: #86BC25;">${data.inquiryType}</td>
                </tr>
              </table>
              
              <div class="summary-box">
                <span class="summary-label">Transmission Body</span>
                <p class="summary-quote">"${data.message}"</p>
              </div>
            </div>
            <div class="footer"><p>© 2026 Vedartha Global Internal Operations. Generated via Global Helpdesk.</p></div>
          </div>
        </div>
      </body>
    </html>
  `,
  visitClient: (data: any) => `
    <!DOCTYPE html>
    <html>
      <head><style>${commonStyles}</style></head>
      <body>
        <div class="wrapper">
          <div class="container">
            <div class="header-banner">
              <img src="${LOGO_URL}" alt="Vedartha Global" height="38">
            </div>
            <div class="content">
              <h1 class="h1">Visit<br/>Registration Confirmed.</h1>
              <p class="greeting">Hello ${data.visitorName},</p>
              <p class="body-text">Your pre-registration for the Vedartha <strong>${data.officeCity}</strong> office has been successfully processed.</p>
              
              <div class="summary-box">
                <span class="summary-label">Appointment Registry</span>
                <p style="font-size: 20px; font-weight: 800; margin: 5px 0; color: #000;">${data.visitDate} at ${data.visitTime}</p>
                <p style="font-size: 14px; color: #666; margin-top: 5px;">Location: ${data.officeCity} Regional Headquarters</p>
              </div>

              <p class="body-text">Please present this digital confirmation at the main security desk upon arrival. We look forward to welcoming you to our premises.</p>
              
              <a href="#" class="cta-link">View Office Security Protocols</a>
              
              <p class="motto">Impact that matters.™</p>
            </div>
            <div class="footer">
              <p>© 2026 Vedartha International Limited. Vedartha refers to one or more of Vedartha International Limited and its global network of member firms, each of which is a legally separate and independent entity.</p>
              <div class="footer-links">
                <a href="#">Privacy Notice</a> | <a href="#">Terms of Use</a> | <a href="#">Global Office Directory</a>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `
};
