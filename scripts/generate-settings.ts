/**
 * Writes settings.json from process environment (loaded from .env by Bun).
 */
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

function loadDotEnvFile(filePath: string) {
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }
    const eq = trimmed.indexOf('=');
    if (eq === -1) {
      continue;
    }
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    // .env wins over pre-set empty vars (typical local dev expectation).
    process.env[key] = value;
  }
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
loadDotEnvFile(resolve(root, '.env'));

const portRaw = process.env.MYSQL_PORT ?? '3306';
const serverIdRaw = process.env.MYSQL_SERVER_ID ?? '1';

const settings = {
  mysql: {
    host: process.env.MYSQL_HOST ?? '127.0.0.1',
    port: Number.parseInt(portRaw, 10),
    user: process.env.MYSQL_USER ?? 'meteor',
    password: process.env.MYSQL_PASSWORD ?? '',
    database: process.env.MYSQL_DATABASE ?? 'meteor_customers',
    serverId: Number.parseInt(serverIdRaw, 10),
  },
};

const outPath = resolve(root, 'settings.json');
writeFileSync(outPath, `${JSON.stringify(settings, null, 2)}\n`, 'utf8');
console.log(`Wrote ${outPath}`);
