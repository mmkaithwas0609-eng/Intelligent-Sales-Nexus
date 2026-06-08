// Quick test script to validate mapping logic used in AuditView

const sampleApiResponse = [
  {
    id: 'abc123',
    model_chosen: 'gpt-4o',
    latency_ms: 142,
    created_at: new Date().toISOString(),
    complexity: 'Critical - High',
    cost: 0.001234,
    rationale: 'Chose GPT-4o for high-complexity reasoning',
  },
  {
    id: 'def456',
    model_chosen: 'llama-3-8b',
    latency_ms: 48,
    created_at: new Date(Date.now() - 3600 * 1000).toISOString(),
    complexity: 'Low',
    cost: 0.000045,
    rationale: 'Low complexity task — cheaper model',
  }
];

const pad = (n: number) => String(n).padStart(2, '0');

const mapItem = (item: any, idx: number) => {
  const created = item.created_at ? new Date(item.created_at) : new Date();
  const timestamp = `${pad(created.getHours())}:${pad(created.getMinutes())}:${pad(created.getSeconds())}`;

  return {
    id: item.id ?? `${item.model_chosen ?? item.modelChosen}-${idx}-${created.getTime()}`,
    modelChosen: item.model_chosen ?? item.modelChosen ?? 'Unknown',
    latency: item.latency_ms != null ? `${item.latency_ms}ms` : (item.latency ?? '0ms'),
    timestamp,
    complexity: item.complexity ?? 'Unknown',
    cost: typeof item.cost === 'number' ? item.cost : parseFloat(item.cost) || 0,
    rationale: item.rationale ?? '',
  };
};

const mapped = sampleApiResponse.map(mapItem);

console.log('Mapped audit logs:');
console.log(JSON.stringify(mapped, null, 2));
