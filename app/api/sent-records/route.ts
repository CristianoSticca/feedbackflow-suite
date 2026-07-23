import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const mode = req.nextUrl.searchParams.get('mode');
  const supabase = getSupabaseServerClient();

  if (mode === 'received') {
    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;
    if (!email) return NextResponse.json({ sentRecords: [] });

    const { data, error } = await supabase
      .from('sent_records')
      .select('*')
      .eq('recipient_email', email)
      .order('created_at', { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ sentRecords: data });
  }

  const { data, error } = await supabase
    .from('sent_records')
    .select('*')
    .eq('sender_id', userId)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ sentRecords: data });
}
