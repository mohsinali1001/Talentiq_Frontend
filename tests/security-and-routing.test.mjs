import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const FRONTEND_ROOT = path.resolve(import.meta.dirname, "..");
const SRC_ROOT = path.join(FRONTEND_ROOT, "src");
const PUBLIC_ROOT = path.join(FRONTEND_ROOT, "public");

function listSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listSourceFiles(full));
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

test("Security audit: no direct Supabase .from() table queries, browser storage secrets, unsafe HTML, or hardcoded localhost API URLs", () => {
  const files = listSourceFiles(SRC_ROOT);
  assert.ok(files.length > 50, "Expected frontend source files");

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(FRONTEND_ROOT, file);

    assert.equal(
      /supabase\s*\.\s*from\s*\(/i.test(content) || /\.from\(['"`]/.test(content),
      false,
      `Forbidden direct Supabase table query found in ${rel}`,
    );
    assert.equal(
      /\b(localStorage|sessionStorage)\b/.test(content),
      false,
      `Unexpected browser storage usage found in ${rel}`,
    );
    assert.equal(
      /dangerouslySetInnerHTML/.test(content),
      false,
      `Forbidden dangerouslySetInnerHTML found in ${rel}`,
    );
    assert.equal(
      /\bconsole\.log\s*\(/.test(content),
      false,
      `Unexpected console.log found in ${rel}`,
    );
    assert.equal(
      /(127\.0\.0\.1|localhost):8000/.test(content),
      false,
      `Hardcoded backend URL found in ${rel}`,
    );
  }
});

test("Route and asset integrity: all AppShell navigation items resolve to defined App.jsx routes and brand images exist", () => {
  const appSource = fs.readFileSync(path.join(SRC_ROOT, "app", "App.jsx"), "utf8");
  const appShellSource = fs.readFileSync(
    path.join(SRC_ROOT, "app", "layouts", "AppShell.jsx"),
    "utf8",
  );

  const definedRoutes = new Set(
    [...appSource.matchAll(/path="([^"]+)"/g)].map((m) => m[1]),
  );
  const navTargets = [...appShellSource.matchAll(/to:\s*"([^"]+)"/g)].map(
    (m) => m[1],
  );

  assert.ok(navTargets.length >= 15, "Expected sidebar navigation items");
  for (const target of navTargets) {
    assert.equal(
      definedRoutes.has(target),
      true,
      `AppShell navigation link "${target}" has no matching route in App.jsx`,
    );
  }

  for (const file of listSourceFiles(SRC_ROOT)) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(FRONTEND_ROOT, file);
    for (const match of content.matchAll(/src="(\/brand\/[^"]+)"/g)) {
      const assetPath = path.join(PUBLIC_ROOT, match[1].replace(/^\//, ""));
      assert.equal(
        fs.existsSync(assetPath),
        true,
        `Missing static brand asset "${match[1]}" referenced in ${rel}`,
      );
    }
  }
});

test("UI shell integrity: ScrollToTop, LandingPage, collapsible sidebar, and role-filtered CommandPalette are wired", () => {
  const appSource = fs.readFileSync(path.join(SRC_ROOT, "app", "App.jsx"), "utf8");
  const appShellSource = fs.readFileSync(
    path.join(SRC_ROOT, "app", "layouts", "AppShell.jsx"),
    "utf8",
  );

  assert.equal(
    /<ScrollToTop\s*\/>/.test(appSource),
    true,
    "App.jsx must render ScrollToTop inside BrowserRouter",
  );
  assert.equal(
    /<Route\s+path="\/"\s+element=\{<LandingPage\s*\/>\}\s*\/>/.test(appSource),
    true,
    "App.jsx must mount LandingPage on /",
  );
  assert.equal(
    appShellSource.includes("sidebar-scroll") &&
      appShellSource.includes("sidebarCollapsed") &&
      appShellSource.includes("<CommandPalette") &&
      appShellSource.includes("items={visibleNavItems}"),
    true,
    "AppShell.jsx must include independent sidebar scroll, collapse toggle, and role-filtered CommandPalette",
  );
});
