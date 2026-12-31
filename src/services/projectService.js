import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { STUDIO_PROJECTS } from '../data/projects';

export async function fetchProjects() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STUDIO_PROJECTS, source: 'fallback' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('year', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: STUDIO_PROJECTS, source: 'fallback' };
    }

    return { data, source: 'supabase' };
  } catch {
    return { data: STUDIO_PROJECTS, source: 'fallback' };
  }
}

export async function fetchProjectBySlug(slug) {
  if (!isSupabaseConfigured || !supabase) {
    const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
    return { data: found, source: 'fallback' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
      return { data: found, source: 'fallback' };
    }

    return { data, source: 'supabase' };
  } catch {
    const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
    return { data: found, source: 'fallback' };
  }
}
