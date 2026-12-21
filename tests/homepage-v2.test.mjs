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

test("na abertura há quatro atividades, começando com alimentação", () => {
  const hero = home.split("<main")[1].split('id="entregas"')[0];
  assert.match(hero, /<h1[^>]*>Software para/);
  assert.match(home.split("<main")[0], /href="sistemas\/"/);
  assert.match(hero, /wa\.me\/5522997028553/);
  assert.deepEqual([...hero.matchAll(/data-ramo="([^"]+)"/g)].map(m => m[1]),
    ["restaurante", "padaria", "pilates", "oficina"]);
  assert.match(hero, /data-ramo="restaurante" aria-pressed="true"/);
  assert.match(hero, /Simulação/);
  assert.doesNotMatch(hero, /café|vidraçaria|hero-equipe|predador-lab/i);
  const selected = home.split('id="trabalhos"')[1].split('id="estudio"')[0];
  for (const route of ["beleza-leal/", "portfolio/compasso/", "portfolio/sete-fornadas/"]) {
    assert.ok(selected.includes('href="' + route + '"'));
    assert.match(read(route + "index.html"), /<h1[ >]/);
  }
});
test("a escolha do problema leva à experiência e ao contato", () => {
  const section = home.split('id="entregas"')[1].split('id="trabalhos"')[0];
  const motives = [...section.matchAll(/data-motivo="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(motives).size, 6);
  assert.match(section, /href="sistemas\/"/);
  assert.match(section, /href="portfolio\/"/);
  assert.match(home, /Nenhuma compra ou cobrança/);
  const js = read("assets/estudio/rotinas.js");
  assert.doesNotMatch(js, /localStorage|fetch\(|XMLHttpRequest|sendBeacon|window\.open/);
  assert.match(js, /encodeURIComponent/);
  assert.match(js, /wa\.me\/5522997028553/);
});
test("o painel de venda explica reserva, pagamento e entrega", () => {
  assert.match(read("sistemas/index.html"), /<option value="prato">Prato do dia/);
  const panel = read("sistemas/index.html");
  assert.match(panel, /id="painel"/);
  assert.match(panel, /class="guia-painel"[\s\S]*?href="#pedido"[\s\S]*?href="#pedidos"[\s\S]*?class="numeros"/);
  assert.match(panel, /nenhum pagamento é feito/);
  assert.ok(panel.includes('id="acompanhar"'));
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
