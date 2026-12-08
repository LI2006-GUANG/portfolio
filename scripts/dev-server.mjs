/**
 * 常驻开发服务入口（不依赖终端 stdin，关闭终端后仍可运行）
 * 用法：npm run dev:persistent 或 node scripts/dev-server.mjs
 */
import { createServer } from 'vite';

const port = Number(process.env.PORT || 5174);

const server = await createServer({
  server: {
    host: '127.0.0.1',
    port,
    strictPort: false,
  },
});

await server.listen();

const urls = server.resolvedUrls?.local ?? [];
console.log('Dev server ready:');
for (const url of urls) console.log(`  ${url}`);

const shutdown = async () => {
  await server.close();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
