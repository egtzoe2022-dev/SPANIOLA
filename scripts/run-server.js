#!/usr/bin/env node

/**
 * Custom Next.js server launcher with:
 * 1. Automatic PostgreSQL cluster startup on port 5433 (self-contained, no password needed)
 * 2. Automatic schema and database verification
 * 3. Automatic HTTP port fallback (3000 -> 3001 -> 3002...)
 */

const net = require("net");
const { spawn } = require("child_process");
const path = require("path");
const { ensureDatabaseAndSchema, pgPort } = require("./setup-db");

// Load .env if present
try {
  require("dotenv").config();
} catch {}

const mode = process.argv[2] === "start" ? "start" : "dev";
const rawArgs = process.argv.slice(3);

// Check if a port was explicitly provided in CLI arguments
let requestedPort = null;
const filteredArgs = [];
for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === "-p" || arg === "--port") {
    if (rawArgs[i + 1] && !rawArgs[i + 1].startsWith("-")) {
      requestedPort = parseInt(rawArgs[i + 1], 10);
      i++; // skip port value
    }
  } else if (arg.startsWith("--port=")) {
    requestedPort = parseInt(arg.split("=")[1], 10);
  } else {
    filteredArgs.push(arg);
  }
}

// Fallback order: CLI arg -> process.env.PORT -> 3000
const initialPort = requestedPort || parseInt(process.env.PORT || "3000", 10) || 3000;

function isPortAvailable(port) {
  return new Promise((resolve) => {
    const s1 = net.createServer();
    s1.once("error", () => resolve(false));
    s1.listen(port, "0.0.0.0", () => {
      const s2 = net.createServer();
      s2.once("error", () => {
        s1.close(() => resolve(false));
      });
      s2.listen(port, "::", () => {
        s2.close(() => {
          s1.close(() => resolve(true));
        });
      });
    });
  });
}

async function findAvailablePort(startPort) {
  let port = startPort;
  let printedNotice = false;
  while (!(await isPortAvailable(port))) {
    if (!printedNotice) {
      console.log(`\n⚠️  [Lingua] المنفذ (Port) ${port} مشغول حالياً على جهازك.`);
      console.log(`🔄 [Lingua] جاري البحث عن أقرب منفذ متاح تلقائياً...`);
      printedNotice = true;
    }
    console.log(`   - Port ${port} is busy, checking port ${port + 1}...`);
    port++;
  }
  return port;
}

async function main() {
  let pgProc = null;
  try {
    console.log("🐘 [Lingua] جاري التحقق من قاعدة بيانات PostgreSQL...");
    pgProc = await ensureDatabaseAndSchema();
    process.env.DATABASE_URL = `postgresql://postgres@127.0.0.1:${pgPort}/app_db`;
  } catch (err) {
    console.warn("⚠️  [Lingua] تحذير: تعذر بدء PostgreSQL التلقائي:", err.message);
  }

  const port = await findAvailablePort(initialPort);

  if (port !== initialPort) {
    console.log(`\n✅ [Lingua] تم اختيار المنفذ المتاح: ${port}`);
  }
  console.log(`🚀 [Lingua] تشغيل التطبيق في وضع (${mode}) على الرابط: http://localhost:${port}\n`);

  let nextBin;
  try {
    nextBin = require.resolve("next/dist/bin/next");
  } catch {
    nextBin = path.join(__dirname, "..", "node_modules", "next", "dist", "bin", "next");
  }

  const child = spawn(
    process.execPath,
    [nextBin, mode, "-p", String(port), ...filteredArgs],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        PORT: String(port),
        DATABASE_URL: `postgresql://postgres@127.0.0.1:${pgPort}/app_db`,
      },
    }
  );

  const cleanup = () => {
    if (child && !child.killed) {
      try {
        child.kill("SIGINT");
      } catch {}
    }
    if (pgProc && !pgProc.killed) {
      try {
        pgProc.kill();
      } catch {}
    }
  };

  child.on("exit", (code, signal) => {
    cleanup();
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 0);
    }
  });

  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);
  process.on("exit", cleanup);
}

main().catch((err) => {
  console.error("❌ [Lingua] حدث خطأ أثناء تشغيل السيرفر:", err);
  process.exit(1);
});
