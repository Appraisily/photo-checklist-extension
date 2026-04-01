import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const distDir = path.join(rootDir, "dist");
const unpackedDir = path.join(distDir, "unpacked");
const manifestPath = path.join(rootDir, "manifest.json");

const filesToCopy = [
  "manifest.json",
  "popup.html",
  "popup.css",
  "popup.js",
  "README.md"
];

const directoriesToCopy = [
  "data",
  "icons"
];

const validateOnly = process.argv.includes("--validate-only");

async function ensureDir(target) {
  await fs.mkdir(target, { recursive: true });
}

async function removeDir(target) {
  await fs.rm(target, { recursive: true, force: true });
}

async function copyRecursive(source, target) {
  await fs.cp(source, target, { recursive: true });
}

async function validateManifest() {
  const raw = await fs.readFile(manifestPath, "utf8");
  const manifest = JSON.parse(raw);

  if (manifest.manifest_version !== 3) {
    throw new Error("manifest_version must be 3");
  }

  if (!manifest.name || !manifest.version || !manifest.action?.default_popup) {
    throw new Error("Manifest is missing required name, version, or default_popup");
  }

  if (!Array.isArray(manifest.permissions) || !manifest.permissions.includes("storage")) {
    throw new Error("Manifest must include only the minimal storage permission for this MVP");
  }

  console.log("Manifest validation passed.");
}

async function buildUnpacked() {
  await removeDir(unpackedDir);
  await ensureDir(unpackedDir);

  for (const file of filesToCopy) {
    await copyRecursive(path.join(rootDir, file), path.join(unpackedDir, file));
  }

  for (const directory of directoriesToCopy) {
    await copyRecursive(path.join(rootDir, directory), path.join(unpackedDir, directory));
  }
}

async function buildZip() {
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  const zipName = `appraisily-photo-checklist-extension-v${manifest.version}.zip`;
  const zipPath = path.join(distDir, zipName);

  await fs.rm(zipPath, { force: true });

  const cwd = unpackedDir;
  const args = [
    "-m",
    "zipfile",
    "-c",
    zipPath,
    "manifest.json",
    "popup.html",
    "popup.css",
    "popup.js",
    "README.md",
    "data/checklists.js",
    "icons/icon16.png",
    "icons/icon48.png",
    "icons/icon128.png"
  ];

  await execFileAsync("python3", args, { cwd });
  console.log(`Created ${zipPath}`);
}

async function main() {
  await ensureDir(distDir);
  await validateManifest();

  if (validateOnly) return;

  await buildUnpacked();
  await buildZip();

  console.log(`Unpacked extension: ${unpackedDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
