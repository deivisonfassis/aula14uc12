// Base para instrumentar /health e os 4 Golden Signals (Tráfego, Erros, Latência, Saturação)
const http = require('node:http');

const metricas = {
  totalRequests: 0,
  totalErrors5xx: 0,
  latenciasMs: []
};

const server = http.createServer((req, res) => {
  const inicio = Date.now();
  metricas.totalRequests++;

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'UP', uptimeSec: Math.round(process.uptime()) }));
  }

  if (req.url === '/metrics') {
    const sorted = [...metricas.latenciasMs].sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      trafego: metricas.totalRequests,
      erros5xx: metricas.totalErrors5xx,
      latenciaP95Ms: p95,
      memoriaMb: Math.round(process.memoryUsage().rss / 1024 / 1024)
    }));
  }

  // Simula rota normal ou falha aleatória (20%)
  const delay = Math.floor(Math.random() * 120);
  setTimeout(() => {
    if (Math.random() < 0.2) {
      metricas.totalErrors5xx++;
      res.writeHead(500);
      res.end('Erro simulado');
    } else {
      res.writeHead(200);
      res.end('OK');
    }
    metricas.latenciasMs.push(Date.now() - inicio);
  }, delay);
});

server.listen(3001, () => console.log('API Observavel em http://localhost:3001 (/health e /metrics)'));
