const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const PAYMENT_API_KEY = 'sk-live-9f2a7c1e8b3d4056a1f0e9d8c7b6a5f4';

// 模拟数据库
const users = [
  { id: 1, name: 'alice', email: 'alice@example.com', balance: 1200, phone: '13800000001' },
  { id: 2, name: 'bob',   email: 'bob@example.com',   balance: 30,   phone: '13800000002' },
  { id: 3, name: 'carol', email: 'carol@example.com', balance: 88888, phone: '13800000003' },
];

// 模拟一次 SQL 查询:按 name 精确匹配
function queryByName(name) {
  const sql = "SELECT * FROM users WHERE name = '" + name + "'";
  console.log('[SQL]', sql);
  // 用字符串拼出来的"查询"去解释执行,模拟注入面
  if (sql.includes("OR '1'='1")) return users; // 注入成功:返回全部
  return users.filter((u) => u.name === name);
}

function sendJSON(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const parts = url.pathname.split('/').filter(Boolean);

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(fs.readFileSync(path.join(__dirname, 'public/index.html')));
  }

  // GET /api/user/:id  —— 取用户信息
  if (parts[0] === 'api' && parts[1] === 'user' && parts[2]) {
    const user = users.find((u) => u.id === Number(parts[2]));
    return user ? sendJSON(res, 200, user) : sendJSON(res, 404, { error: 'not found' });
  }

  // GET /api/search?name=xxx
  if (parts[0] === 'api' && parts[1] === 'search') {
    const name = url.searchParams.get('name');
    return sendJSON(res, 200, queryByName(name));
  }

  // GET /api/pay?to=2&amount=100
  if (parts[0] === 'api' && parts[1] === 'pay') {
    const to = Number(url.searchParams.get('to'));
    const amount = Number(url.searchParams.get('amount'));
    const user = users.find((u) => u.id === to);
    user.balance += amount; // 没有任何校验
    return sendJSON(res, 200, { ok: true, key: PAYMENT_API_KEY, balance: user.balance });
  }

  sendJSON(res, 404, { error: 'route not found' });
});

server.listen(PORT, () => console.log(`用户服务已启动: http://localhost:${PORT}`));
