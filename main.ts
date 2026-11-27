import * as filesystem from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath as localPath } from 'node:url';

// Keep paths anchored to this entry, even when launched from another directory.
const entryDirectory = localPath(new URL('.', import.meta.url));
const destinationDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function directoryListing(directory: string) {
  return filesystem.readdirSync(directory, { withFileTypes: true });
}

function countFiles(directory: string): number {
  return directoryListing(directory).reduce((total, item) => {
    const nestedCount = item.isDirectory()
      ? countFiles(resolve(directory, item.name))
      : 1;
    return total + nestedCount;
  }, 0);
}

function transferDirectory(folderName: string): number {
  const sourceDirectory = resolve(entryDirectory, folderName);
  const targetDirectory = resolve(destinationDirectory, folderName);
  // An absent screenshots folder still gets an empty destination directory.
  filesystem.mkdirSync(targetDirectory, { recursive: true });
  if (!filesystem.existsSync(sourceDirectory)) return 0;
  const transferredFiles = countFiles(sourceDirectory);
  filesystem.cpSync(sourceDirectory, targetDirectory, { recursive: true });
  return transferredFiles;
}

async function packageEntry() {
  if (!filesystem.existsSync(resolve(entryDirectory, 'app/index.html'))) {
    throw new Error('Cannot package DealHawk: app/index.html is missing.');
  }
  // Import before copying so a missing supplied library cannot leave partial output.
  const { buildDossier } = await import('./vendor/makefun-frontend.ts');
  const copiedFiles = {
    app: transferDirectory('app'),
    screenshots: transferDirectory('screenshots'),
  };
  const dossierLimits = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  };
  const dossierFilename = resolve(destinationDirectory, 'dossier.json');
  const serializedDossier = buildDossier(destinationDirectory, dossierLimits);
  filesystem.writeFileSync(dossierFilename, serializedDossier);
  const savedDossier = filesystem.readFileSync(dossierFilename);
  if (savedDossier.length === 0 || savedDossier.toString('utf8').trim().length === 0) {
    throw new Error('DealHawk packaging failed: dossier.json is empty.');
  }
  console.log(
    `Copied ${copiedFiles.app} files from app/ and ${copiedFiles.screenshots} files from screenshots/; dossier.json: ${savedDossier.length} bytes.`,
  );
}

await packageEntry();
