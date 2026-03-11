import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// .env.local を優先して読み込む（Next.jsと同じ挙動）
config({ path: '.env.local' });
config(); // .env もフォールバックとして読む

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // Prisma Migrate にはプーリングを介さないDirect URLを使用
    url: process.env['DIRECT_URL'] ?? process.env['DATABASE_URL'],
  },
});
