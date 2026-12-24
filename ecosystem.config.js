const fs = require("fs");
const path = require("path");

/** Load key=value pairs from .env next to this file (not committed). */
function loadEnvFile(filePath) {
  const env = {};
  try {
    const content = fs.readFileSync(filePath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const i = trimmed.indexOf("=");
      if (i === -1) continue;
      const key = trimmed.slice(0, i).trim();
      const value = trimmed.slice(i + 1).trim();
      env[key] = value;
    }
  } catch (_) {
    // .env missing — set values on the server
  }
  return env;
}

const fileEnv = loadEnvFile(path.join(__dirname, ".env"));

module.exports = {
  apps: [
    {
      name: "leafwater-main-ui",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 4001",
      watch: true,
      env: {
        NODE_ENV: "production",
        NEXT_PUBLIC_API_URL:
          fileEnv.NEXT_PUBLIC_API_URL || "https://backend.leafwater.in:8001",
        INSTAGRAM_ACCESS_TOKEN: fileEnv.INSTAGRAM_ACCESS_TOKEN || "",
        INSTAGRAM_USER_ID: fileEnv.INSTAGRAM_USER_ID || "",
      },
    },
  ],
};
