
const SENDER_EMAIL = 'noreply@thetaxjournal.in';
const BOUNCE_ID = '1b7352c466d9fc09';
// KEY CHANGE: Use environment variable or empty string to prevent accidental commit of secrets
const FALLBACK_API_KEY = process.env.ZEPTO_API_KEY || '';

/**
 * SMART TRANSMISSION LOGIC
 */
async function smartFetch(payload: any) {
  try {
    const response = await fetch('/api/mail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok) {
      console.log("[ZeptoMail] Transmission successful.");
      return data;
    }
    
    const detailedError = data.error || JSON.stringify(data);
    console.error(`[ZeptoMail] Bridge Error: ${detailedError}`);
    throw new Error(detailedError);
    
  } catch (error: any) {
    // If it's a 400 Bad Request (Bad Syntax), the bridge is working but the data is wrong.
    // We only fallback for 404 (bridge missing) or network failure.
    if (error.message.includes('Bad Syntax')) {
      console.error("[ZeptoMail] API rejected payload structure. Check recipient format or template fields.");
      throw error;
    }

    if (error.message.includes('404') || error.message.includes('Unexpected token')) {
       console.warn("[ZeptoMail] Local bridge not found, attempting public proxy fallback...");
       return fallbackProxy(payload);
    }
    throw error;
  }
}

async function fallbackProxy(payload: any) {
  if (!FALLBACK_API_KEY) {
    throw new Error("Fallback transmission failed: No API Key configured in environment.");
  }

  // Use a different proxy that handles POST requests better without preflight issues
  const PROXY_URL = 'https://api.allorigins.win/raw?url=';
  const isTemplate = !!payload.template_key;
  const targetUrl = isTemplate 
    ? 'https://api.zeptomail.in/v1.1/email/template' 
    : 'https://api.zeptomail.in/v1.1/email';

  const proxiedUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;

  try {
    // Note: Public proxies often block custom headers like 'Authorization'.
    // This fallback is only for testing environments.
    const response = await fetch(proxiedUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Authorization header is required for direct API calls if not using the bridge
        'Authorization': FALLBACK_API_KEY
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Proxy returned ${response.status}`);
    }
    return await response.json();
  } catch (err: any) {
    console.error("[ZeptoMail] Fallback failed. Please deploy to Vercel for the /api/mail bridge to work.");
    throw err;
  }
}

export async function sendZeptoMail(to: string, subject: string, htmlBody: string) {
  const payload = {
    bounce_address_id: BOUNCE_ID,
    from: { 
      address: SENDER_EMAIL, 
      name: 'Vedartha Global Support' 
    },
    to: [
      { 
        email_address: { 
          address: to, 
          name: to.split('@')[0] // Provide a default name to satisfy 'Bad Syntax' errors
        } 
      }
    ],
    subject: subject,
    htmlbody: htmlBody
  };
  return smartFetch(payload);
}

export async function sendZeptoTemplate(to: string, templateKey: string, mergeInfo: any) {
  // Sanitize mergeInfo to ensure no nulls/undefineds
  const sanitizedMerge: any = {};
  Object.keys(mergeInfo).forEach(key => {
    sanitizedMerge[key] = mergeInfo[key] || "";
  });

  const payload = {
    bounce_address_id: BOUNCE_ID,
    from: { 
      address: SENDER_EMAIL, 
      name: 'Vedartha Global' 
    },
    to: [
      { 
        email_address: { 
          address: to, 
          name: mergeInfo.firstName || to.split('@')[0] 
        } 
      }
    ],
    subject: "Update from Vedartha Global", // Templates often require a placeholder subject
    template_key: templateKey,
    merge_info: sanitizedMerge
  };
  return smartFetch(payload);
}

export const emailTemplates = {
  rfpAdmin: (data: any) => `
    <div style="font-family: sans-serif; padding: 20px; background: #f4f4f4;">
      <div style="background: #fff; padding: 20px; border-top: 4px solid #86BC25; border-radius: 4px;">
        <h2 style="margin-top:0;">New RFP Transmission</h2>
        <p><b>Service:</b> ${data.serviceLine}</p>
        <p><b>Company:</b> ${data.company}</p>
        <p><b>Lead:</b> ${data.firstName} ${data.lastName} (${data.email})</p>
        <hr style="border:none; border-top:1px solid #eee; margin:20px 0;">
        <p style="color:#666; font-size:12px;">Submitted via Global Portal</p>
      </div>
    </div>
  `,
  contactClient: (data: any) => `
    <div style="font-family: sans-serif; color: #333;">
      <h2 style="color: #86BC25;">Hello ${data.firstName},</h2>
      <p>Thank you for contacting Vedartha. We have received your inquiry regarding <b>${data.inquiryType || 'our services'}</b>.</p>
      <p>A member of our global team will reach out to you shortly.</p>
      <br>
      <p>Best regards,<br>Vedartha Global</p>
    </div>
  `,
  contactAdmin: (data: any) => `
    <div style="font-family: sans-serif;">
      <h3>New Contact Inquiry</h3>
      <p><b>From:</b> ${data.firstName} ${data.lastName}</p>
      <p><b>Type:</b> ${data.inquiryType}</p>
      <p><b>Message:</b> ${data.message}</p>
    </div>
  `
};
