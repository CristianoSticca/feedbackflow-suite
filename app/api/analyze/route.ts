import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { analyzeFeedback } from '@/lib/groq';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const { rawInput } = await req.json();
  if (!rawInput || typeof rawInput !== 'string') {
    return NextResponse.json({ error: 'rawInput required' }, { status: 400 });
  }

  const result = await analyzeFeedback(rawInput);
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase
    .from('analyses')
    .insert({
      sender_id: userId,
      raw_input: rawInput,
      rewritten_text: result.rewritten_text,
      sbi_situation: result.sbi_situation,
      sbi_behavior: result.sbi_behavior,
      sbi_impact: result.sbi_impact,
      sentiment: result.sentiment,
      risk_level: result.risk_level,
      suggestions: result.suggestions,
      versions: result.versions,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ analysis: data });
}
