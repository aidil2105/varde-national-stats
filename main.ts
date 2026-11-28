import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outDir, { recursive: true });

const appSrc = join(rootDir, 'app');
const appDst = join(outDir, 'app');
if (existsSync(appDst)) rmSync(appDst, { recursive: true, force: true });
cpSync(appSrc, appDst, { recursive: true });

const shotsSrc = join(rootDir, 'screenshots');
const shotsDst = join(outDir, 'screenshots');
if (existsSync(shotsDst)) rmSync(shotsDst, { recursive: true, force: true });
mkdirSync(shotsDst, { recursive: true });
if (existsSync(shotsSrc)) {
  cpSync(shotsSrc, shotsDst, { recursive: true });
}

try {
  const dossierBytes = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier build failed: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
