import { createReadStream, existsSync, statSync } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const HOST = '0.0.0.0';
const DEFAULT_PORT = Number(process.env.PORT) || 8080;

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

if (!existsSync(path.join(distDir, 'index.html'))) {
  console.error('No se encontró dist/index.html. Ejecuta "npm run build" primero.');
  process.exit(1);
}

const VIRTUAL_ADAPTER_RE = /vethernet|wsl|hyper-v|docker|vmware|virtualbox|vbox|loopback|tunnel|teredo|vpn|tap-|tun-/i;

function getLocalAddresses() {
  const addresses = [];
  const interfaces = os.networkInterfaces();
  for (const [name, entries] of Object.entries(interfaces)) {
    if (!entries) continue;
    for (const entry of entries) {
      if (entry.family === 'IPv4' && !entry.internal) {
        addresses.push({
          name,
          address: entry.address,
          isVirtual: VIRTUAL_ADAPTER_RE.test(name),
        });
      }
    }
  }
  addresses.sort((a, b) => Number(a.isVirtual) - Number(b.isVirtual));
  return addresses;
}

function resolveFilePath(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl || '/', 'http://localhost').pathname);
  } catch {
    return null;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(distDir, relativePath);
  const rel = path.relative(distDir, resolved);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    return null;
  }

  if (existsSync(resolved) && statSync(resolved).isFile()) {
    return resolved;
  }

  if (existsSync(resolved) && statSync(resolved).isDirectory()) {
    const nestedIndex = path.join(resolved, 'index.html');
    if (existsSync(nestedIndex) && statSync(nestedIndex).isFile()) {
      return nestedIndex;
    }
  }

  // Fallback to index.html only for routes without a file extension
  if (!path.extname(relativePath)) {
    return path.join(distDir, 'index.html');
  }

  return undefined;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveFilePath(req.url);
  if (filePath === null) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const stats = statSync(filePath);

  const isHashedAsset = path.relative(distDir, filePath).startsWith(`assets${path.sep}`);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stats.size,
    'Cache-Control': isHashedAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  createReadStream(filePath).pipe(res);
});

function startListening(port, retriesLeft) {
  const onError = (err) => {
    if (err.code === 'EADDRINUSE' && retriesLeft > 0) {
      server.removeListener('error', onError);
      startListening(port + 1, retriesLeft - 1);
      return;
    }
    console.error(`No se pudo iniciar el servidor en el puerto ${port}:`, err.message);
    process.exit(1);
  };

  server.once('error', onError);
  server.listen(port, HOST, () => {
    server.removeListener('error', onError);
    console.log('');
    console.log('Servidor en red local activo (sirviendo dist/)');
    console.log(`  En esta PC:      http://localhost:${port}`);
    const addresses = getLocalAddresses();
    const physical = addresses.filter((item) => !item.isVirtual);
    const virtual = addresses.filter((item) => item.isVirtual);

    if (physical.length > 0) {
      for (const item of physical) {
        console.log(`  En tu teléfono:  http://${item.address}:${port}  (${item.name})`);
      }
    } else if (virtual.length === 0) {
      console.log('  Red local:       no se detectó una dirección IPv4 externa.');
    }

    if (virtual.length > 0) {
      console.log('');
      console.log('  Adaptadores virtuales (no accesibles desde el teléfono):');
      for (const item of virtual) {
        console.log(`    http://${item.address}:${port}  (${item.name})`);
      }
    }

    console.log('');
    console.log('Asegúrate de que tu teléfono esté en la misma red Wi-Fi.');
    console.log('Si editas archivos en src/, ejecuta "npm run build" para actualizar dist/.');
    console.log('Pulsa Ctrl+C para detener el servidor.');
    console.log('');
  });
}

startListening(DEFAULT_PORT, 10);
