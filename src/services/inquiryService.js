import { supabase, isSupabaseConfigured } from '../lib/supabase';

export async function submitInquiry(payload) {
  const record = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    company: payload.company?.trim() || null,
    scope: payload.scope,
    budget: payload.budget,
    timeline: payload.timeline || null,
    brief: payload.brief.trim(),
    created_at: new Date().toISOString(),
  };

  if (!isSupabaseConfigured || !supabase) {
    // Demo mode when Supabase env vars are not yet configured
    await new Promise((resolve) => setTimeout(resolve, 650));
    return { ok: true, mode: 'demo', data: record };
  }

  const { data, error } = await supabase.from('inquiries').insert([record]).select();

  if (error) {
    throw new Error(error.message || 'Unable to submit inquiry.');
  }

  return { ok: true, mode: 'supabase', data };
}
