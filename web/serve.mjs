// 零依赖本地静态服务：node serve.mjs [port] [host]
// 只暴露 dist/ 构建产物。默认 127.0.0.1:4173；手机同 Wi-Fi 试玩：node serve.mjs 4173 0.0.0.0
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { attachLanServer } from './lan-server.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const PORT = Number(process.argv[2] || process.env.PORT || 4173);
const HOST = process.argv[3] || process.env.HOST || '127.0.0.1';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.bin': 'application/octet-stream', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://127.0.0.1');
    let rel = decodeURIComponent(u.pathname);
    if (rel === '/' || rel === '') rel = '/index.html';
    const file = path.normalize(path.join(ROOT, rel));
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end('forbidden'); return; }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('not found'); return; }
    const stat = fs.statSync(file);
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'content-type': type, 'content-length': stat.size, 'cache-control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(500); res.end('error');
  }
}).listen(PORT, HOST, () => {
  console.log(`Nanning Kart Simulator: http://127.0.0.1:${PORT}/`);
  if (HOST === '0.0.0.0') {
    for (const list of Object.values(os.networkInterfaces())) {
      for (const n of list || []) {
        if (n.family === 'IPv4' && !n.internal) console.log(`  手机同 Wi-Fi 打开: http://${n.address}:${PORT}/`);
      }
    }
  }
});
const lan = attachLanServer(server, { laps: process.env.LAN_LAPS, timeLimit: process.env.LAN_TIME_LIMIT });
server.on('listening', () => console.log(`  局域网对战 WebSocket: ws://${HOST === '0.0.0.0' ? '<本机IP>' : HOST}:${PORT}/ws · 默认 ${lan.laps} 圈 · ${lan.timeLimit ? lan.timeLimit + ' 秒限时' : '不限时'} · 最多 7 人（房主可在房间内改）`));
