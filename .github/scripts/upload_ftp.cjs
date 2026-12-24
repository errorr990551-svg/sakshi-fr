const ftp = require("basic-ftp");
const path = require("path");
const fs = require("fs");
const dns = require("dns").promises;

function sanitizeHost(s) {
  if (!s) return "";
  s = s.trim();
  s = s.replace(/^[a-zA-Z]+:\/\//, ""); // remove ftp://, ftps://, https://, http://
  s = s.split("/")[0]; // remove path like /public_html
  s = s.split(":")[0]; // remove port like :21
  return s.trim();
}

async function run() {
  const rawHost = process.env.FTP_SERVER || "";
  const host = sanitizeHost(rawHost);
  const user = (process.env.FTP_USERNAME || "").trim();
  const password = (process.env.FTP_PASSWORD || "").trim();
  let serverDir = (process.env.FTP_SERVER_DIR || "./").trim();

  console.log("----------------------------------------------------------------");
  console.log("🚀 High-Speed Hostinger ZIP Deployment Uploader");
  console.log("----------------------------------------------------------------");

  if (!host) {
    console.error("❌ FTP_SERVER secret is empty or invalid!");
    console.error("👉 Please add FTP_SERVER in GitHub Secrets (e.g., 217.21.90.3 or ftp.steelmanufacturer.in)");
    process.exit(1);
  }

  if (!user || !password) {
    console.error("❌ FTP_USERNAME or FTP_PASSWORD secret is empty!");
    process.exit(1);
  }

  console.log(`🔍 Target Host: ${host}`);
  console.log(`👤 Target User: ${user}`);
  console.log(`📁 Target Remote Dir: ${serverDir}`);

  // Test DNS lookup before attempting FTP connection
  try {
    const lookup = await dns.lookup(host);
    console.log(`🌐 Resolved ${host} -> IP ${lookup.address}`);
  } catch (dnsErr) {
    console.error(`❌ DNS Lookup failed for "${host}": ${dnsErr.message}`);
    console.error("----------------------------------------------------------------");
    console.error("💡 How to fix this:");
    console.error("1. Go to Hostinger -> Websites -> steelmanufacturer.in -> FTP Accounts");
    console.error("2. Look at 'FTP IP' (for example: 217.21.90.3) or 'FTP Hostname'");
    console.error("3. Update your GitHub Secret FTP_SERVER with that exact IP or Hostname without 'ftp://' or ':21'");
    console.error("----------------------------------------------------------------");
    process.exit(1);
  }

  // FTPS only: never fall back to plain FTP, which would send the password unencrypted.
  // Hostinger sometimes times out the first FTPS connection from GitHub's servers,
  // so try a few times with a pause before giving up.
  const MAX_ATTEMPTS = 4;
  let client;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    client = new ftp.Client(30000); // 30s timeout
    client.ftp.verbose = false;
    try {
      console.log(`🔒 Connecting with secure FTPS (Port 21, TLS)... attempt ${attempt}/${MAX_ATTEMPTS}`);
      await client.access({
        host: host,
        user: user,
        password: password,
        port: 21,
        secure: true,
        // shortcut: certificate not checked because FTP_SERVER is an IP address the certificate cannot match; set FTP_SERVER to the certificate's hostname, then remove this line
        secureOptions: { rejectUnauthorized: false }
      });
      console.log("✅ FTPS connection established successfully!");
      break;
    } catch (ftpErr) {
      client.close();
      const msg = (ftpErr && ftpErr.message) || String(ftpErr);
      console.error("----------------------------------------------------------------");
      console.error(`❌ FTPS connection failed: ${msg}`);
      if (msg.includes("530") || /login|authentication/i.test(msg)) {
        console.error("👉 530 Login Authentication Failed: Please check your FTP_USERNAME and FTP_PASSWORD in GitHub Secrets.");
        console.error("----------------------------------------------------------------");
        process.exit(1);
      }
      if (attempt === MAX_ATTEMPTS) {
        console.error(`👉 Gave up after ${MAX_ATTEMPTS} attempts.`);
        console.error("----------------------------------------------------------------");
        process.exit(1);
      }
      const waitSec = attempt * 15;
      console.log(`⏳ Retrying in ${waitSec}s...`);
      await new Promise((resolve) => setTimeout(resolve, waitSec * 1000));
    }
  }

  // 2. Change remote directory if needed
  if (serverDir && serverDir !== "./" && serverDir !== ".") {
    try {
      console.log(`📂 Switching to directory: ${serverDir}`);
      await client.ensureDir(serverDir);
    } catch (dirErr) {
      console.log(`⚠️ Warning switching dir: ${dirErr.message}, staying in default root.`);
    }
  }

  // 3. Remove our own packages left behind by a failed or cancelled run (never another site's files)
  for (const item of await client.list()) {
    if (/^sakshi-\d+-\d+\.(zip|php)$/.test(item.name)) {
      console.log(`🧹 Removing old package ${item.name}`);
      await client.remove(item.name);
    }
  }

  // 4. Upload files from staging
  const stagingDir = path.resolve(process.cwd(), "staging");
  if (!fs.existsSync(stagingDir)) {
    console.error(`❌ Staging directory not found at ${stagingDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(stagingDir);
  console.log(`📦 Found ${files.length} file(s) to upload in staging:`);

  for (const file of files) {
    const localFilePath = path.join(stagingDir, file);
    const stat = fs.statSync(localFilePath);
    const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
    const startTime = Date.now();
    console.log(`⬆️ Uploading ${file} (${sizeMb} MB)...`);
    await client.uploadFrom(localFilePath, file);
    const timeTaken = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`✅ Uploaded ${file} in ${timeTaken}s`);
  }

  client.close();
  console.log("----------------------------------------------------------------");
  console.log("🎉 All files uploaded to Hostinger in record time!");
  console.log("----------------------------------------------------------------");
}

run().catch(err => {
  console.error("❌ Unexpected upload error:", err);
  process.exit(1);
});
