import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("aviso compartilhado identifica a demo, oferece opt-out e aponta para o jurídico", async () => {
  const source = await readFile("assets/domo-legal.js", "utf8");
  assert.match(source, /Demonstração conceitual não oficial criada pela Domo/i);
  assert.match(source, /retirar esta demo do ar/i);
  assert.match(source, /não receber novas mensagens da Domo/i);
  assert.match(source, /\/DOMO-BJI\/juridico\//);
});

test("página jurídica identifica a Domo e explica prospecção e LGPD", async () => {
  const html = (await readFile("juridico/index.html", "utf8")).replace(/\s+/g, " ");
  assert.match(html, /61\.036\.407\/0001-63/);
  assert.match(html, /prospecção comercial/i);
  assert.match(html, /legítimo interesse/i);
  assert.match(html, /dados pessoais sensíveis/i);
  assert.match(html, /lista de supressão/i);
  assert.match(html, /retirada da demonstração/i);
});

test("homepage oferece acesso ao jurídico", async () => {
  const html = await readFile("index.html", "utf8");
  assert.match(html, /juridico\//);
});

test("os titulares encontram atendimento direto e informações do armazenamento local", async () => {
  const home = await readFile("index.html", "utf8");
  const law = await readFile("juridico/index.html", "utf8");
  assert.ok(home.includes('id="privacidade"'));
  assert.ok(home.includes("juridico/#direitos"));
  assert.ok(law.includes('id="direitos"'));
  assert.ok(law.includes('id="nao-contato"'));
  for (const word of ["Cloudflare", "GitHub", "WhatsApp", "navegador", "portabilidade", "ANPD"])
    assert.ok(law.includes(word), word);
  const links = [...law.matchAll(/href="https:\/\/wa\.me\/(\d+)\?text=([^"]*)"/g)];
  assert.ok(links.length >= 3);
  assert.ok(links.every((link) => link[1] === "5522997028553"));
  assert.ok(links.some((link) => decodeURIComponent(link[2]).includes("interromper")));
});
