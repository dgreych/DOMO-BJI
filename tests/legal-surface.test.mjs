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
  const html = await readFile("juridico/index.html", "utf8");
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
