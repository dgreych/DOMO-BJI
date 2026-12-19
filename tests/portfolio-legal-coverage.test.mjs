import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
const retired = [
  "demos/jair-neto/",
  "demos/ferrini/",
  "demos/sheila-de-jesus/",
  "demos/criativo-design/",
  "demos/viver-lab/",
  "fitaroni/",
  "legado/",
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
