import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
const restored = [
  "demos/jair-neto/",
  "demos/ferrini/",
  "demos/sheila-de-jesus/",
  "demos/criativo-design/",
  "demos/viver-lab/",
  "fitaroni/",
  "legado/",
];
const retired = [
  "garden/",
  "dimeo-family/",
];
test("rotas retiradas não são publicadas ou anunciadas", async () => {
  const home = await readFile("index.html", "utf8");
  const sitemap = await readFile("sitemap.xml", "utf8");
  for (const path of retired) {
    await assert.rejects(access(path + "index.html"), { code: "ENOENT" });
    assert.ok(!home.includes('href="' + path));
    assert.ok(!sitemap.includes("/DOMO-BJI/" + path));
  }
});
test("vitrine preserva a clínica e abre o sistema de gestão", async () => {
  const catalog = await readFile("portfolio/index.html", "utf8");
  await access("beleza-leal/index.html");
  assert.ok(catalog.includes('href="../beleza-leal/"'));
  assert.ok((await readFile("index.html", "utf8")).includes('href="sistemas/"'));
});

test("sete demonstrações acessíveis por link, com aviso e sem telefone de destino", async () => {
  const home = await readFile("index.html", "utf8");
  const sitemap = await readFile("sitemap.xml", "utf8");
  for (const path of restored) {
    const html = await readFile(path + "index.html", "utf8");
    assert.match(html, /noindex,nofollow/);
    assert.match(html, /DOMO-BJI\/assets\/domo-legal\.js/);
    assert.doesNotMatch(html, /wa\.me\/\d/);
    assert.ok(!home.includes('href="' + path));
    assert.ok(!sitemap.includes("/DOMO-BJI/" + path));
    const file = path.startsWith("demos/") && !path.includes("viver-lab")
      ? "assets/briefing.mjs" : "app.js";
    assert.doesNotMatch(await readFile(path + file, "utf8"), /['"]\d{10,14}['"]/);
  }
});
