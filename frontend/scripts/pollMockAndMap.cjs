(async () => {
  const pad = (n) => String(n).padStart(2, '0');
  const mapItem = (item, idx) => {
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

  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch('http://localhost:8000/api/routing-logs');
      const data = await res.json();
      const mapped = (Array.isArray(data) ? data : []).map(mapItem);
      console.log(`\n=== Poll #${i} (${new Date().toISOString()}) ===`);
      console.log('Mapped:', JSON.stringify(mapped, null, 2));
    } catch (err) {
      console.error('Fetch error during poll:', err.message || err);
    }
    if (i < 3) await new Promise((r) => setTimeout(r, 10000));
  }
})();
