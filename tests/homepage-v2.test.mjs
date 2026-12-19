import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const read = (path) => readFileSync(path, "utf8");
const home = read("index.html");
const sites = [
  "vao-27",
  "sereno",
  "sete-fornadas",
  "duas-curvas",
  "pedra-clara",
  "mesa-onze",
  "dobra",
  "ramalhete",
  "entrelinhas",
  "compasso",
];

test("Predador Lab abre na Domo e mantém desafios, estilos e progresso", () => {
  assert.match(home, /href="portfolio\/predador-lab\/"/);
  const lab = read("portfolio/predador-lab/index.html");
  assert.match(lab, /Operação Python/);
  assert.match(lab, /href="\.\.\/(?:#predador-lab)?"/);
  for (const file of [
    "questions.js",
    "app.js",
    "style.css",
    "assets/hero.webp",
    "assets/avatar.webp",
    "assets/icon.svg",
  ]) {
    assert.ok(existsSync(join("portfolio/predador-lab", file)), file);
  }
  assert.match(read("portfolio/predador-lab/app.js"), /localStorage/);
});
test("dez sites autorais funcionam por URL própria, cada um com sua interação", () => {
  const index = read("portfolio/index.html");
  for (const id of sites) {
    assert.ok(index.includes('href="' + id + '/"'), id);
    const page = read("portfolio/" + id + "/index.html");
    assert.match(page, /<h1[ >]/);
    assert.match(page, /<(?:button|input|select)[ >]/);
    assert.match(page, /href="\.\.\/#/);
    assert.doesNotMatch(page, /wa\.me|<form[^>]+action="https?:/i);
    assert.ok(read("sitemap.xml").includes("/portfolio/" + id + "/"));
  }
});
test("a vitrine mantém os canais atuais e o acesso às soluções comerciais", () => {
  assert.match(home, /https:\/\/wa\.me\/5522997028553/);
  for (const id of ["trabalhos", "contato", "entregas"]) assert.ok(home.includes('id="' + id + '"'));
  for (const label of ["agenda", "orçamento", "catálogo", "briefing"])
    assert.ok(home.toLowerCase().includes(label), label);
});
test("acessibilidade, imagem de compartilhamento e dados estruturados", () => {
  const css = read("assets/estudio/site.css");
  assert.match(home, /application\/ld\+json/);
  assert.match(home, /property="og:image" content="https:\/\/[^"]+\.jpg"/);
  assert.match(home, /aria-controls="navegacao"/);
  assert.match(read("portfolio/index.html"), /aria-live="polite"/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
});
test("superfícies da Domo não promovem comunidades, marcas alheias ou contatos restritos", () => {
  for (const file of [
    "index.html",
    "404.html",
    "sitemap.xml",
    "portfolio/index.html",
    "juridico/index.html",
  ]) {
    assert.doesNotMatch(
      read(file),
      /shogun|bunnyfy|uga-ugas|dimeo|os[ií]ris|vidraçaria lopes|oficina do paple|vet center/i,
      file,
    );
  }
});

test("Beleza Leal tem destaque fixo na abertura, inclusive sem JavaScript", () => {
  const opening = home.split('id="trabalhos"')[0];
  assert.ok(opening.includes('href="beleza-leal/"'));
  assert.ok(opening.includes('src="beleza-leal/assets/hero-equipe.jpg"'));
  assert.ok(opening.includes('fetchpriority="high"'));
  assert.ok(!opening.includes('href="portfolio/predador-lab/"'));
  assert.ok(!opening.includes('class="slide"'));
});
test("a primeira posição do catálogo é da clínica e os 12 projetos são distintos", () => {
  const catalog = read("portfolio/index.html");
  const cards = Array.from(catalog.matchAll(/<article\s+id="([^"]+)"/g), (m) => m[1]);
  assert.equal(cards[0], "beleza-leal");
  assert.equal(cards[1], "predador-lab");
  assert.equal(cards.length, 12);
  assert.equal(new Set(cards).size, 12);
  assert.ok(catalog.includes('href="../beleza-leal/"'));
  assert.ok(catalog.includes('href="predador-lab/"'));
  assert.ok(catalog.includes('href="../beleza-leal/#triagem"'));
});
