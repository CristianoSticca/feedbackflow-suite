import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendDemoEmail(recipientName: string, content: string) {
  return resend.emails.send({
    from: 'Demo-FeedbackFlowAI <onboarding@resend.dev>',
    to: process.env.RESEND_DEMO_EMAIL!,
    subject: `[Demo → ${recipientName}]`,
    text: content,
  });
}
