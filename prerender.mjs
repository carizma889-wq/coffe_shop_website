import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";

const PORT = 4173;
const BASE = "/coffe_shop_website/";
const URL = `http://localhost:${PORT}${BASE}`;

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(URL);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Preview server did not start");
}

const server = spawn(
  "npx",
  ["vite", "preview", "--port", String(PORT), "--strictPort"],
  { shell: true, stdio: "ignore" },
);

try {
  await waitForServer();

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(URL, { waitUntil: "networkidle0" });

  // نستنى لحد ما الداتا من Supabase تظهر
  await page.waitForSelector(".product", { timeout: 15000 }).catch(() => {
    console.warn("Warning: product cards not found, saving anyway");
  });

  const html = await page.content();
  await browser.close();

  await writeFile("dist/index.html", html);
  console.log("Prerendered dist/index.html");
} finally {
  server.kill();
}
