import test from "node:test";
import assert from "node:assert/strict";
import { initial, restore, apply, balance, stock, toCSV } from "../assets/estudio/operacao.mjs";

test("dois pratos, um recebimento, uma baixa no estoque", () => {
  const reserved = apply(initial(), { action: "reserve", sku: "prato", qty: 2 });
  assert.equal(stock(reserved, "prato"), 22);
  assert.deepEqual(balance(reserved), {pending: 6400, received: 0});
  const paid = apply(reserved, { action: "pay", id: 1042 });
  const done = apply(paid, { action: "deliver", id: 1042 });
  assert.deepEqual(balance(done), {pending: 0, received: 6400});
  assert.equal(stock(done, "prato"), 22);
  assert.match(toCSV(done), /Prato do dia;2;64,00;Entregue/);
});
test("cancelar repõe o estoque e o saldo anterior", () => {
  const reserved = apply(initial(), {action: "reserve", sku: "prato", qty: 24});
  assert.throws(() => apply(reserved, {action: "reserve", sku: "prato", qty: 1}));
  const cancelled = apply(reserved, {action: "cancel", id: 1042});
  assert.equal(stock(cancelled, "prato"), 24);
  assert.deepEqual(balance(cancelled), {pending: 0, received: 0});
});
test("a sessão antiga continua legível, inclusive com pedidos novos", () => {
  const state = restore('{"orders":[{"id":1042,"sku":"cafe","qty":4,"status":"Pago"}],"additions":{}}');
  const updated = apply(state, {action: "reserve", sku: "prato", qty: 2});
  assert.equal(stock(updated,"cafe"),24);
  assert.equal(stock(updated,"prato"),22);
  assert.deepEqual(balance(updated), {pending:6400,received:14400});
  assert.deepEqual(restore(JSON.stringify(updated)),updated);
});
