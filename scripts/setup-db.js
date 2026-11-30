const { spawn, execSync } = require("child_process");
const { Client } = require("pg");
const path = require("path");
const fs = require("fs");
const net = require("net");

const projectRoot = path.resolve(__dirname, "..");
const pgDataDir = path.join(projectRoot, ".pgdata");
const pgPort = 5433;

function findPostgresBin() {
  const commonPaths = [
    "C:\\Program Files\\PostgreSQL\\18\\bin",
    "C:\\Program Files\\PostgreSQL\\17\\bin",
    "C:\\Program Files\\PostgreSQL\\16\\bin",
    "C:\\Program Files\\PostgreSQL\\15\\bin",
  ];
  for (const p of commonPaths) {
    if (fs.existsSync(path.join(p, "postgres.exe"))) {
      return p;
    }
  }
  return null;
}

function isPortListening(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(800);
    socket.on("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.on("timeout", () => {
      socket.destroy();
      resolve(false);
    });
    socket.on("error", () => {
      resolve(false);
    });
    socket.connect(port, "127.0.0.1");
  });
}

async function waitForPostgresReady(port) {
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 400));
    const client = new Client({
      host: "127.0.0.1",
      port,
      user: "postgres",
      database: "postgres",
    });
    try {
      await client.connect();
      await client.query("SELECT 1;");
      await client.end();
      return true;
    } catch (e) {
      // Still initializing or recovering
    }
  }
  throw new Error("PostgreSQL failed to accept connections within timeout.");
}

async function ensurePostgresRunning(binDir) {
  try {
    const testClient = new Client({
      host: "127.0.0.1",
      port: pgPort,
      user: "postgres",
      database: "postgres",
    });
    await testClient.connect();
    await testClient.query("SELECT 1;");
    await testClient.end();
    console.log(`[PostgreSQL] Already running on port ${pgPort}.`);
    return null;
  } catch {
    // Not running, proceed to start
  }

  // Ensure initdb has run
  if (!fs.existsSync(path.join(pgDataDir, "PG_VERSION"))) {
    console.log("[PostgreSQL] Initializing local database cluster...");
    execSync(
      `"${path.join(binDir, "initdb.exe")}" -D "${pgDataDir}" -U postgres -A trust --encoding=UTF8`,
      { stdio: "inherit" }
    );
  }

  // Clear stale postmaster.pid if postgres is not running
  const pidFile = path.join(pgDataDir, "postmaster.pid");
  if (fs.existsSync(pidFile)) {
    try {
      fs.unlinkSync(pidFile);
    } catch {}
  }

  console.log(`[PostgreSQL] Starting local database on port ${pgPort}...`);
  const pgProc = spawn(
    path.join(binDir, "postgres.exe"),
    ["-D", pgDataDir, "-p", String(pgPort)],
    {
      stdio: ["ignore", "ignore", "inherit"],
      detached: false,
    }
  );

  await waitForPostgresReady(pgPort);
  console.log(`[PostgreSQL] Ready and accepting connections on port ${pgPort}.`);
  return pgProc;
}

const pgLiteDataDir = path.join(projectRoot, ".pgdata-lite");

async function ensurePgliteRunning() {
  try {
    const testClient = new Client({
      host: "127.0.0.1",
      port: pgPort,
      user: "postgres",
      database: "app_db",
    });
    await testClient.connect();
    await testClient.query("SELECT 1;");
    await testClient.end();
    console.log(`[PGlite] Already running on port ${pgPort}.`);
    return null;
  } catch {
    // Not running, proceed to start
  }

  const serverScript = path.join(
    projectRoot,
    "node_modules",
    "@electric-sql",
    "pglite-socket",
    "dist",
    "scripts",
    "server.js"
  );
  if (!fs.existsSync(serverScript)) {
    throw new Error("PostgreSQL bin directory not found and @electric-sql/pglite-socket is not installed.");
  }

  console.log(`[PGlite] Starting embedded PostgreSQL server on port ${pgPort}...`);
  const pgProc = spawn(
    process.execPath,
    [serverScript, "-d", pgLiteDataDir, "-p", String(pgPort), "-h", "127.0.0.1", "-m", "20"],
    {
      stdio: ["ignore", "inherit", "inherit"],
      detached: false,
    }
  );

  await waitForPostgresReady(pgPort);
  console.log(`[PGlite] Ready and accepting connections on port ${pgPort}.`);
  return pgProc;
}

async function ensureDatabaseAndSchema() {
  const binDir = findPostgresBin();
  let pgProc = null;
  let usingPglite = false;

  if (binDir) {
    pgProc = await ensurePostgresRunning(binDir);
  } else {
    usingPglite = true;
    pgProc = await ensurePgliteRunning();
  }

  if (!usingPglite) {
    // Connect to postgres default db to ensure app_db exists
    const adminClient = new Client({
      host: "127.0.0.1",
      port: pgPort,
      user: "postgres",
      database: "postgres",
    });
    await adminClient.connect();
    const dbCheck = await adminClient.query(
      "SELECT 1 FROM pg_database WHERE datname = 'app_db'"
    );
    if (dbCheck.rows.length === 0) {
      console.log("[PostgreSQL] Creating database 'app_db'...");
      await adminClient.query("CREATE DATABASE app_db;");
    }
    await adminClient.end();
  }

  // Check if tables exist in app_db
  const appClient = new Client({
    host: "127.0.0.1",
    port: pgPort,
    user: "postgres",
    database: "app_db",
  });
  await appClient.connect();
  const tableCheck = await appClient.query(
    "SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'users'"
  );
  if (tableCheck.rows.length === 0) {
    console.log("[PostgreSQL] Applying schema tables to app_db...");
    execSync("npx drizzle-kit push", {
      stdio: "inherit",
      env: {
        ...process.env,
        DATABASE_URL: `postgresql://postgres@127.0.0.1:${pgPort}/app_db`,
      },
    });
  }
  await appClient.end();

  console.log("[PostgreSQL] Database 'app_db' and tables are ready.");
  return pgProc;
}

if (require.main === module) {
  ensureDatabaseAndSchema()
    .then((proc) => {
      console.log("Database setup complete!");
      if (proc) proc.kill();
      process.exit(0);
    })
    .catch((err) => {
      console.error("Database setup failed:", err);
      process.exit(1);
    });
} else {
  module.exports = { ensureDatabaseAndSchema, pgPort, findPostgresBin };
}
