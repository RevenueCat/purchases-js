/**
 * Renders every story of a built Storybook to a PNG, with a JSON sidecar
 * holding the metadata Sentry Snapshots shows next to the image.
 *
 * Stories are rendered once per mode in `parameters.chromatic.modes`, or once
 * with Storybook's initial globals when they declare none.
 *
 * Usage: node scripts/capture-storybook-snapshots.mjs [storybook-dir] [output-dir]
 */
import { createServer } from "node:http";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { chromium } from "playwright";

const storybookDir = resolve(process.argv[2] ?? "storybook-static");
const outputDir = resolve(process.argv[3] ?? "storybook-snapshots");
const concurrency = Number(process.env.SNAPSHOT_CONCURRENCY ?? 4);
const renderTimeoutMs = 30_000;
const networkIdleTimeoutMs = 5_000;
const fallbackViewport = { width: 1440, height: 900 };

const contentTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function startStaticServer() {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const filePath = normalize(
      join(storybookDir, decodeURIComponent(pathname)),
    );
    if (
      filePath !== storybookDir &&
      !filePath.startsWith(`${storybookDir}${sep}`)
    ) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = await readFile(filePath);
      response.writeHead(200, {
        "Content-Type":
          contentTypes[extname(filePath)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolveListening) => {
    server.listen(0, "127.0.0.1", resolveListening);
  });
  return server;
}

function storyUrl(baseUrl, storyId, globals) {
  const url = new URL("/iframe.html", baseUrl);
  url.searchParams.set("id", storyId);
  url.searchParams.set("viewMode", "story");
  const encodedGlobals = Object.entries(globals)
    .map(([key, value]) => `${key}:${value}`)
    .join(";");
  if (encodedGlobals) {
    url.searchParams.set("globals", encodedGlobals);
  }
  return url.toString();
}

async function waitForStory(page) {
  await page.waitForFunction(
    () =>
      document.body.classList.contains("sb-show-main") ||
      document.body.classList.contains("sb-show-errordisplay") ||
      document.body.classList.contains("sb-show-nopreview"),
    undefined,
    { timeout: renderTimeoutMs },
  );
  await failIfStoryErrored(page);
}

async function waitForPlayFunction(page) {
  await page.waitForFunction(
    () => window.__STORYBOOK_PREVIEW__.currentRender?.isPending() === false,
    undefined,
    { timeout: renderTimeoutMs },
  );
  await failIfStoryErrored(page);
}

async function failIfStoryErrored(page) {
  const failed = await page.evaluate(
    () => !document.body.classList.contains("sb-show-main"),
  );
  if (failed) {
    const message = await page
      .locator("#error-message")
      .innerText()
      .catch(() => "");
    throw new Error(`Story failed to render. ${message}`.trim());
  }
}

async function readStorySetup(page, baseUrl, storyId) {
  await page.goto(storyUrl(baseUrl, storyId, {}));
  await waitForStory(page);
  return page.evaluate(async (id) => {
    const preview = window.__STORYBOOK_PREVIEW__;
    await preview.ready();
    const story = await preview.storyStore.loadStory({ storyId: id });
    const { chromatic = {}, viewport = {} } = story.parameters;
    return {
      modes: chromatic.modes ?? null,
      delay: chromatic.delay ?? 0,
      disabled: chromatic.disableSnapshot === true,
      viewports: viewport.options ?? {},
      initialViewport: preview.storyStore.userGlobals.get().viewport?.value,
    };
  }, storyId);
}

function viewportSize(viewports, name) {
  const styles = viewports[name]?.styles ?? {};
  const width = /^(\d+)px$/.exec(styles.width ?? "")?.[1];
  const height = /^(\d+)px$/.exec(styles.height ?? "")?.[1];
  return width && height
    ? { width: Number(width), height: Number(height) }
    : fallbackViewport;
}

async function captureMode(page, baseUrl, story, setup, modeKey, mode) {
  const { name: modeName, viewport, disable: _disable, ...globals } = mode;
  const viewportName = viewport ?? setup.initialViewport;
  if (viewport) {
    globals["viewport.value"] = viewport;
  }

  await page.setViewportSize(viewportSize(setup.viewports, viewportName));
  await page.goto(storyUrl(baseUrl, story.id, globals));
  await waitForStory(page);
  await waitForPlayFunction(page);
  await page
    .waitForLoadState("networkidle", { timeout: networkIdleTimeoutMs })
    .catch(() => {});
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  if (setup.delay > 0) {
    await page.waitForTimeout(setup.delay);
  }

  const relativePath = join(story.id, `${modeKey}.png`);
  const imagePath = join(outputDir, relativePath);
  await mkdir(join(outputDir, story.id), { recursive: true });
  await page.screenshot({
    path: imagePath,
    fullPage: true,
    animations: "disabled",
    caret: "hide",
  });

  const tags = Object.fromEntries(
    Object.entries({ ...globals, viewport: viewportName })
      .filter(([key, value]) => key !== "viewport.value" && value != null)
      .map(([key, value]) => [key, String(value)]),
  );
  const metadata = {
    display_name: [story.title, story.name, modeName]
      .filter(Boolean)
      .join(" / "),
    group: story.title,
    tags,
    context: { story_id: story.id, import_path: story.importPath },
  };
  await writeFile(
    imagePath.replace(/\.png$/, ".json"),
    `${JSON.stringify(metadata, null, 2)}\n`,
  );
  return relativePath;
}

async function captureStory(context, baseUrl, story) {
  const page = await context.newPage();
  try {
    const setup = await readStorySetup(page, baseUrl, story.id);
    if (setup.disabled) {
      return [];
    }
    const modes = Object.entries(setup.modes ?? { default: {} }).filter(
      ([, mode]) => mode.disable !== true,
    );
    const captured = [];
    for (const [modeKey, mode] of modes) {
      captured.push(
        await captureMode(page, baseUrl, story, setup, modeKey, mode),
      );
    }
    return captured;
  } finally {
    await page.close();
  }
}

const index = JSON.parse(
  await readFile(join(storybookDir, "index.json"), "utf8"),
);
const stories = Object.values(index.entries)
  .filter((entry) => entry.type === "story")
  .sort((a, b) => a.id.localeCompare(b.id));
if (stories.length === 0) {
  throw new Error(`No stories found in ${storybookDir}`);
}

await rm(outputDir, { recursive: true, force: true });
const server = await startStaticServer();
const baseUrl = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const context = await browser.newContext({
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
  locale: "en-US",
  timezoneId: "UTC",
});

const queue = [...stories];
const failures = [];
let capturedCount = 0;
try {
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      for (let story = queue.shift(); story; story = queue.shift()) {
        try {
          const captured = await captureStory(context, baseUrl, story);
          capturedCount += captured.length;
        } catch (error) {
          failures.push(`${story.id}: ${error.message}`);
        }
      }
    }),
  );
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.error(`Failed to capture ${failures.length} stories:`);
  for (const failure of failures) {
    console.error(`  ${failure}`);
  }
  process.exit(1);
}
console.log(
  `Captured ${capturedCount} snapshots of ${stories.length} stories in ${outputDir}`,
);
