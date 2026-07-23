import { NextRequest, NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { sendDemoEmail } from '@/lib/resend';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const { recipientName, recipientEmail, versionType, content } = await req.json();
  if (!recipientName || !recipientEmail || !versionType || !content) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }

  await sendDemoEmail(recipientName, content);

  const supabase = getSupabaseServerClient();
  const { data: sentRecord, error } = await supabase
    .from('sent_records')
    .insert({
      sender_id: userId,
      recipient_name: recipientName,
      recipient_email: recipientEmail,
      version_type: versionType,
      content,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const client = await clerkClient();
  const matches = await client.users.getUserList({ emailAddress: [recipientEmail] });
  const recipientUser = matches.data[0];

  if (recipientUser) {
    await supabase.from('notifications').insert({
      recipient_user_id: recipientUser.id,
      sent_record_id: sentRecord.id,
      read: false,
    });
  }

  return NextResponse.json({ sentRecord });
}
