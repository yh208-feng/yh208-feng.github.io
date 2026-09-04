const http = require('http');
const fs = require('fs');
const path = require('path');
const root = process.env.DIST_ROOT || 'dist';
const port = 4173;
const mime = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8',
  '.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp','.json':'application/json',
  '.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'
};
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const fp = path.join(root, p);
  fs.readFile(fp, (err, data) => {
    if (err) {
      res.statusCode = 404;
      return fs.readFile(path.join(root, 'index.html'), (_, idx) => {
        if (idx) { res.setHeader('Content-Type','text/html; charset=utf-8'); res.end(idx); }
        else res.end('404 Not Found');
      });
    }
    const ext = path.extname(fp).toLowerCase();
    res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
    res.end(data);
  });
});
srv.listen(port, '0.0.0.0', () => {
  console.log('========================================');
  console.log('✅  本地预览服务器启动成功！');
  console.log('📁  静态目录：' + root);
  console.log('🌐  本地访问： http://localhost:' + port + '/');
  console.log('========================================');
});