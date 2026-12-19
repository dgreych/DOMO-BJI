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
test("Beleza Leal e Predador Lab estão no portfólio", async () => {
  const home = await readFile("index.html", "utf8");
  for (const path of ["beleza-leal/", "portfolio/predador-lab/"]) {
    await access(path + "index.html");
    assert.ok(home.includes('href="' + path + '"'));
  }
});
