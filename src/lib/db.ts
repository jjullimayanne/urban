import { supabase } from './supabase';
import type { Lead, SearchEvent, PurchaseIntent } from './validation';

// In-memory fallback when Supabase is not configured
const memoryStore = {
  leads: [] as Array<Lead & { created_at: string }>,
  searches: [] as Array<SearchEvent & { created_at: string }>,
  purchase_intents: [] as Array<PurchaseIntent & { created_at: string }>,
  analysis_events: [] as Array<{ event: string; properties: Record<string, unknown>; created_at: string }>,
};

const isSupabaseConfigured =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== 'http://localhost:54321';

export async function insertLead(lead: Lead) {
  if (!isSupabaseConfigured) {
    memoryStore.leads.push({ ...lead, created_at: new Date().toISOString() });
    console.log('[DB:memory] Lead saved:', lead.email);
    return { success: true };
  }

  const { error } = await supabase.from('leads').insert({
    name: lead.name,
    email: lead.email,
    whatsapp: lead.whatsapp || null,
    address: lead.address,
    category: lead.category,
  });

  if (error) throw new Error(error.message);
  return { success: true };
}

export async function insertSearch(search: SearchEvent) {
  if (!isSupabaseConfigured) {
    memoryStore.searches.push({ ...search, created_at: new Date().toISOString() });
    console.log('[DB:memory] Search saved:', search.address);
    return { success: true };
  }

  const { error } = await supabase.from('searches').insert({
    address: search.address,
    category: search.category,
  });

  if (error) throw new Error(error.message);
  return { success: true };
}

export async function insertPurchaseIntent(intent: PurchaseIntent) {
  if (!isSupabaseConfigured) {
    memoryStore.purchase_intents.push({ ...intent, created_at: new Date().toISOString() });
    console.log('[DB:memory] Purchase intent saved:', intent.address, intent.price);
    return { success: true };
  }

  const { error } = await supabase.from('purchase_intents').insert({
    address: intent.address,
    category: intent.category,
    price: intent.price,
  });

  if (error) throw new Error(error.message);
  return { success: true };
}

export async function insertAnalyticsEvent(event: string, properties?: Record<string, unknown>) {
  if (!isSupabaseConfigured) {
    memoryStore.analysis_events.push({
      event,
      properties: properties || {},
      created_at: new Date().toISOString(),
    });
    return { success: true };
  }

  const { error } = await supabase.from('analysis_events').insert({
    event,
    properties: properties || {},
  });

  if (error) throw new Error(error.message);
  return { success: true };
}

export function getMemoryStats() {
  return {
    leads: memoryStore.leads.length,
    searches: memoryStore.searches.length,
    purchase_intents: memoryStore.purchase_intents.length,
    analysis_events: memoryStore.analysis_events.length,
  };
}
