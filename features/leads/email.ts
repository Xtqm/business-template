import { env } from '@/lib/env';

export interface LeadData {
  name: string;
  email?: string | null;
  phone?: string | null;
  service_needed?: string | null;
  message?: string | null;
}

export async function sendLeadNotification(toEmail: string, businessName: string, lead: LeadData) {
  if (!env.RESEND_API_KEY) {
    console.log('No RESEND_API_KEY set. Skipping email notification for lead:', lead);
    return { success: true, simulated: true };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL || 'leads@localbase.app',
        to: toEmail,
        subject: `New Lead for ${businessName} from ${lead.name}`,
        html: `
          <h2>New Lead Received</h2>
          <p><strong>Name:</strong> ${lead.name}</p>
          <p><strong>Email:</strong> ${lead.email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${lead.phone || 'N/A'}</p>
          <p><strong>Service Needed:</strong> ${lead.service_needed || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <blockquote>${lead.message || 'No message provided.'}</blockquote>
        `,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Failed to send email via Resend:', err);
      return { success: false, error: err };
    }

    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
}
