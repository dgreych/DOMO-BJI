import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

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

test("a Domo lidera a página e a operação funciona sem depender do portfólio", () => {
  const main = home.split("<main")[1].split('id="trabalhos"')[0];
  assert.ok(main.includes('href="sistemas/"'));
  assert.ok(main.includes('id="pedido"'));
  assert.doesNotMatch(main, /beleza-leal|hero-equipe|predador-lab|doze projetos/i);
  assert.match(read("sistemas/index.html"), /id="painel"/);
});
test("a clínica integra a grade comum e os projetos anteriores não são promovidos", () => {
  const list = read("portfolio/index.html");
  for (const s of [list, home, read("sitemap.xml"), read("README.md")])
    assert.doesNotMatch(s, /predador.lab|doze projetos|12 projetos/i);
  assert.ok(list.includes('href="../beleza-leal/"'));
  assert.ok(!list.includes('class="projeto principal"'));
  assert.equal((list.match(/data-tipo=/g) || []).length, 11);
});
test("diagnóstico opcional disponível nas rotas de apresentação", () => {
  for (const p of [
    "index.html",
    "portfolio/index.html",
    "sistemas/index.html",
    "juridico/index.html",
    "beleza-leal/index.html",
    ...sites.map((s) => "portfolio/" + s + "/index.html"),
  ])
    assert.ok(read(p).includes("observacao.js"), p);
});
test("o rodapé de cada página institucional identifica o estúdio e seu endereço", () => {
  for (const path of [
    "index.html",
    "portfolio/index.html",
    "sistemas/index.html",
    "juridico/index.html",
    "404.html",
  ]) {
    const foot = read(path).split("<footer")[1]?.split("</footer>")[0] || "";
    for (const part of [
      "Rua Vinte e Nove de Setembro, 84",
      "Centro",
      "Bom Jesus do Itabapoana",
      "RJ",
      "28360-000",
      "61.036.407/0001-63",
    ])
      assert.ok(foot.includes(part), path + " " + part);
  }
});
test("o estúdio apresenta seu alcance regional, integrações e plataformas nativas", () => {
  for (const part of [
    "Sudeste",
    "Windows",
    "Android",
    "Linux",
    "aplicativos web",
    "WhatsApp",
    "Discord",
    "Telegram",
    "Sefaz",
    "notas fiscais",
    "balanços",
  ])
    assert.ok(home.toLowerCase().includes(part.toLowerCase()), part);
});
