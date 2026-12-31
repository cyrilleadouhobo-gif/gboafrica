// Restauration d'une sauvegarde créée par scripts/backup-database.mjs.
//
// Par défaut (sans --confirm), ce script ne fait AUCUNE écriture : il affiche seulement ce
// qu'il ferait (mode dry-run), table par table, pour se relire avant d'agir sur la vraie base.
//
// Usage :
//   node scripts/restore-database.mjs <dossier-de-sauvegarde>              (dry-run)
//   node scripts/restore-database.mjs <dossier-de-sauvegarde> --confirm    (restauration réelle)
//
// La restauration remplace entièrement le contenu de chaque table présente dans la
// sauvegarde (DELETE puis réinsertion ligne à ligne) — les tables absentes du dossier de
// sauvegarde ne sont pas touchées. À utiliser en dernier recours (perte de données,
// corruption) : ça écrase l'état actuel de la base par celui de la sauvegarde.
import { createClient } from '@libsql/client';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const [, , backupDirArg, flag] = process.argv;
const confirm = flag === '--confirm';

if (!backupDirArg) {
  console.error('Usage : node scripts/restore-database.mjs <dossier-de-sauvegarde> [--confirm]');
  process.exit(1);
}

const backupDir = path.resolve(backupDirArg);
const manifestPath = path.join(backupDir, '_manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

console.log(`Sauvegarde du ${manifest.createdAt}`);
console.log(confirm ? '!! MODE RÉEL — la base va être écrasée par cette sauvegarde !!' : '(dry-run — rien ne sera écrit, ajoute --confirm pour restaurer réellement)');
console.log('');

const envText = readFileSync(new URL('../.env', import.meta.url), 'utf8');
const match = envText.match(/^TURSO_DATABASE_URL="([^"]+)"/m);
if (!match) throw new Error('TURSO_DATABASE_URL introuvable dans .env');
const client = createClient({ url: match[1] });

const tables = readdirSync(backupDir)
  .filter((f) => f.endsWith('.json') && f !== '_manifest.json')
  .map((f) => f.replace(/\.json$/, ''));

for (const table of tables) {
  const rows = JSON.parse(readFileSync(path.join(backupDir, `${table}.json`), 'utf8'));
  console.log(`${table} : ${rows.length} ligne(s) dans la sauvegarde`);
  if (!confirm) continue;

  await client.execute(`DELETE FROM "${table}"`);
  for (const row of rows) {
    const columns = Object.keys(row);
    const placeholders = columns.map(() => '?').join(', ');
    const values = columns.map((c) => row[c]);
    await client.execute({
      sql: `INSERT INTO "${table}" (${columns.map((c) => `"${c}"`).join(', ')}) VALUES (${placeholders})`,
      args: values,
    });
  }
}

client.close();
console.log(confirm ? '\nRestauration terminée.' : '\nDry-run terminé — aucune écriture effectuée.');
