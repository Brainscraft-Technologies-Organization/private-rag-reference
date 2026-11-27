export type Principal = { tenant: string; roles: readonly string[] };
export type Document = { id: string; tenant: string; roles: readonly string[]; text: string };
const tokens = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]+/g) ?? []);
export function retrieve(principal: Principal, query: string, docs: readonly Document[]) {
  if (!principal.tenant || !Array.isArray(principal.roles) || typeof query !== 'string' || !query.trim() || query.length > 2000) throw new Error('Invalid request');
  const q = tokens(query);
  const evidence = docs.filter(d => d.tenant === principal.tenant && d.roles.some(r => principal.roles.includes(r)))
    .map(d => ({ d, score: [...tokens(d.text)].filter(t => q.has(t)).length }))
    .filter(x => x.score > 0).sort((a,b) => b.score-a.score || a.d.id.localeCompare(b.d.id)).slice(0,3)
    .map(({d}) => ({sourceId:d.id, excerpt:d.text}));
  return {status:evidence.length ? 'evidence_found' : 'insufficient_evidence', evidence};
}
