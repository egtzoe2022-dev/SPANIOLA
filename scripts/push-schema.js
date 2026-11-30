const { ensureDatabaseAndSchema, pgPort } = require("./setup-db");
const { execSync } = require("child_process");

async function main() {
  const pgProc = await ensureDatabaseAndSchema();
  try {
    console.log("Applying schema to app_db on port 5433...");
    const res = execSync("npx drizzle-kit push", {
      stdio: "inherit",
      env: {
        ...process.env,
        DATABASE_URL: `postgresql://postgres@127.0.0.1:${pgPort}/app_db`,
      },
    });
    console.log("Schema applied successfully!");
  } finally {
    if (pgProc) pgProc.kill();
  }
}

main().catch((err) => {
  console.error("Schema push error:", err);
  process.exit(1);
});
