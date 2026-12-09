import { defineConfig, devices } from "@playwright/test";

// Testa o build estático (`out/`) servido com os mesmos cabeçalhos do vercel.json.
// Rode `npm run build` antes.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:3100" },
  webServer: { command: "PORT=3100 node scripts/servidor-local.mjs", url: "http://localhost:3100", reuseExistingServer: false },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "celular", use: { ...devices["iPhone 13"] } },
  ],
});
