import { createClient } from '@supabase/supabase-js';
import { createHash } from 'crypto';

export type Risk = 'Low' | 'Med' | 'High';
export type Tier = 'A' | 'B';
export type Status = 'DRAFT' | 'BLOCKED' | 'EXECUTED' | 'REFUSED_TIER_A';

export function hashAdminCode(code?: string) {
  if (!code) return 'no_code';
  return createHash('sha256').update(code).digest('hex').slice(0, 12);
}

export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false }
  });
}

export async function logDecision(input: {
  decision: string;
  rationale: string;
  risk: Risk;
  tier: Tier;
  matrixCell: string;
  codeHash: string;
  approver: string;
  status: Status;
}) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { ok: false, skipped: true };

  const { data, error } = await supabase.rpc('log_decision', {
    p_decision: input.decision,
    p_rationale: input.rationale,
    p_risk: input.risk,
    p_tier: input.tier,
    p_matrix_cell: input.matrixCell,
    p_code_hash: input.codeHash,
    p_approver: input.approver,
    p_status: input.status
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data };
}

export async function logCharterAmendment(input: {
  oldRule: string;
  newRule: string;
  rationale: string;
  codeHash: string;
  approver: string;
}) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { ok: false, skipped: true };

  const { data, error } = await supabase.rpc('log_charter_amendment', {
    p_old_rule: input.oldRule,
    p_new_rule: input.newRule,
    p_rationale: input.rationale,
    p_code_hash: input.codeHash,
    p_approver: input.approver,
    p_full_diff: {}
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data };
}
