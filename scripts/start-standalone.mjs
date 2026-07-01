import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const root = process.cwd();
const standaloneDir = path.join(root, ".next", "standalone");
const serverPath = path.join(standaloneDir, "server.js");

if (!existsSync(serverPath)) {
  console.error("Standalone build not found. Run `npm run build` first.");
  process.exit(1);
}

function copyFresh(source, destination) {
  if (!existsSync(source)) {
    return;
  }

  rmSync(destination, { recursive: true, force: true });
  mkdirSync(path.dirname(destination), { recursive: true });
  cpSync(source, destination, { recursive: true });
}

copyFresh(path.join(root, "public"), path.join(standaloneDir, "public"));
copyFresh(
  path.join(root, ".next", "static"),
  path.join(standaloneDir, ".next", "static"),
);

const setup = spawnSync(process.execPath, [
  "--env-file-if-exists=.env",
  "scripts/setup-database.mjs",
], {
  cwd: root,
  stdio: "inherit",
});

if (setup.status !== 0) {
  process.exit(setup.status ?? 1);
}

const databasePath = path.join(root, "prisma", "dev.db");
const child = spawn(process.execPath, [serverPath], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    DATABASE_URL: `file:${databasePath}`,
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
