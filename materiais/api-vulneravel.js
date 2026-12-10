// ATENCAO: API intencionalmente vulnerável para laboratório AppSec (OWASP Top 10:2025)
const http = require('node:http');

const pedidos = [
  { id: 1, donoId: 10, item: 'Notebook', valor: 4500 },
  { id: 2, donoId: 20, item: 'Monitor', valor: 1200 }
];

const server = http.createServer((req, res) => {
  // FALHA 1 (A02 Misconfiguration): CORS totalmente aberto
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    // Simulando usuário autenticado como donoId = 10 via header simples
    const usuarioLogadoId = Number(req.headers['x-user-id'] || 10);

    if (req.url.startsWith('/pedidos/')) {
      const id = Number(req.url.split('/')[2]);
      const pedido = pedidos.find(p => p.id === id);
      if (!pedido) throw new Error('Pedido nao encontrado no DB_HOST=10.0.0.5:5432');
      // FALHA 2 (A01 Broken Access Control / IDOR): Não verifica se pedido.donoId === usuarioLogadoId!
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(pedido));
    }

    if (req.url.startsWith('/busca?q=')) {
      const q = decodeURIComponent(req.url.split('=')[1] || '');
      // FALHA 3 (A05 Injection simulada): Concatenação direta em query SQL
      const sql = "SELECT * FROM produtos WHERE nome = '" + q + "'";
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ sqlGerado: sql }));
    }

    res.writeHead(404);
    res.end('Rota não encontrada');
  } catch (err) {
    // FALHA 4 (A10 Mishandling of Exceptional Conditions): Vaza stack trace e string interna!
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message, stack: err.stack }));
  }
});

server.listen(3002, () => console.log('API Vulnerável rodando em http://localhost:3002'));
