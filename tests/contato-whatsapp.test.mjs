import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function mensagens(html) {
  const links = [...html.matchAll(/<a\b[^>]*\bhref="(https:\/\/wa\.me\/[^"]*)"/gi)];
  return links.map(([, href]) => {
    const url = new URL(href);
    assert.equal(url.pathname, "/5522997028553");
    assert.deepEqual([...url.searchParams.keys()], ["text"], href);
    const texto = url.searchParams.get("text").trim();
    assert.ok(texto && !/%[\da-f]{2}|�/i.test(texto), href);
    return texto;
  });
}

for (const [pagina, assunto] of [
  ["index.html", /Domo/],
  ["portfolio/index.html", /portfólio/i],
  ["sistemas/index.html", /gestão|estoque/i],
]) {
  test(pagina + " abre o WhatsApp com a intenção do visitante", () => {
    const html = readFileSync(pagina, "utf8");
    const cabecalho = mensagens(html.split("</header>")[0]);
    const contato = mensagens(html.split('id="contato"')[1].split("</section>")[0]);
    assert.equal(cabecalho.length, 1);
    assert.equal(contato.length, 1);
    for (const texto of [...cabecalho, ...contato]) assert.match(texto, assunto);

    const todas = mensagens(html);
    assert.equal(todas.length, pagina === "index.html" ? 3 : 2);
    if (pagina === "index.html") assert.match(todas[1], /orçamento/i);
    for (const texto of todas) {
      assert.doesNotMatch(texto, /interromper|cancelar|parar contatos|não (quero|receber)|retirada|dados pessoais/i);
    }
    const dados = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const canal = new URL(dados.contactPoint.url);
    assert.equal(canal.origin + canal.pathname, "https://wa.me/5522997028553");
    assert.equal(canal.searchParams.get("text"), cabecalho[0]);
  });
}

test("a recusa fica apenas no botão de parar contatos, separada de revisão e privacidade", () => {
  const juridico = readFileSync("juridico/index.html", "utf8");
  const [recusa, revisao, direitos] = ["nao-contato", "demos", "direitos"].map((id) => {
    const links = mensagens(juridico.split('id="' + id + '"')[1].split("</section>")[0]);
    assert.equal(links.length, 1);
    return links[0];
  });
  assert.match(recusa, /interromper os contatos comerciais/i);
  assert.match(revisao, /revisão ou retirada de um material/i);
  assert.match(direitos, /direito sobre meus dados pessoais/i);
  assert.doesNotMatch(revisao + direitos, /interromper|cancelar|parar contatos/i);
  assert.equal(mensagens(juridico).length, 3);
});
