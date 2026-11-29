import type { SupabaseClient } from '@supabase/supabase-js';
import type { Discussion, Proposal, Process } from './supabase';

export interface DiscussionItem {
  proposal: Proposal & { process: Process };
  comments: Discussion[];
  recent_activity: string;
}

type ProposalWithDiscussions = Proposal & {
  process: Process;
  discussions: Discussion[];
};

export async function fetchDiscussionItems(
  client: SupabaseClient
): Promise<DiscussionItem[]> {
  const { data, error } = await client
    .from('proposals')
    .select(
      `
      *,
      process:processes!inner(*),
      discussions(*)
    `
    )
    .eq('status', 'approved')
    .eq('discussions.is_deleted', false)
    .order('created_at', { ascending: false, referencedTable: 'discussions' })
    .returns<ProposalWithDiscussions[]>();

  if (error) throw error;

  return (data || [])
    .map(({ discussions, ...proposal }) => ({
      proposal,
      comments: discussions,
      recent_activity: discussions[0]?.created_at || proposal.created_at,
    }))
    .sort(
      (a, b) =>
        new Date(b.recent_activity).getTime() -
        new Date(a.recent_activity).getTime()
    );
}
