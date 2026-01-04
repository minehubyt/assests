
export const config = {
  runtime: 'edge',
};

export default async function handler(req: Request) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { 
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // KEY CHANGE: Use environment variable instead of hardcoded key
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const RESEND_ENDPOINT = 'https://api.resend.com/emails';
  
  if (!RESEND_API_KEY) {
    return new Response(JSON.stringify({ error: 'Server configuration error: Missing API Key' }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  try {
    const payload = await req.json();
    
    // Validate required fields for Resend
    if (!payload.from || !payload.to || !payload.subject || !payload.html) {
      return new Response(JSON.stringify({ error: 'Missing required email fields (from, to, subject, html)' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: payload.from,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        subject: payload.subject,
        html: payload.html
      })
    });

    const result = await response.json();
    
    if (!response.ok) {
      console.error('[Resend Bridge Error]', result);
      return new Response(JSON.stringify({ 
        success: false, 
        error: result.message || 'Resend API Error',
        details: result 
      }), {
        status: response.status,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    
    return new Response(JSON.stringify({ success: true, id: result.id }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ success: false, error: `Bridge Exception: ${error.message}` }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
