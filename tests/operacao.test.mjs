import { test } from "node:test";
import assert from "node:assert/strict";
import { initial, apply, balance, stock, restore, toCSV } from "../assets/estudio/operacao.mjs";

const order = { action: "reserve", sku: "cafe", qty: 4 };
test("reservar movimenta o disponível e cria um recebível, sem antecipar caixa", () => {
  const a = initial(),
    b = apply(a, order);
  assert.equal(stock(a, "cafe"), 28);
  assert.equal(stock(b, "cafe"), 24);
  assert.equal(balance(b).pending, 14400);
  assert.equal(balance(b).received, 0);
  assert.equal(b.orders[0].id, 1042);
});
test("pagamento, entrega e exportação não duplicam movimentos", () => {
  const paid = apply(apply(initial(), order), { action: "pay", id: 1042 });
  assert.throws(() => apply(paid, { action: "pay", id: 1042 }));
  assert.throws(() => apply(paid, { action: "cancel", id: 1042 }));
  const done = apply(paid, { action: "deliver", id: 1042 });
  assert.equal(balance(done).received, 14400);
  assert.equal(balance(done).pending, 0);
  assert.equal(stock(done, "cafe"), 24);
  assert.match(toCSV(done), /1042;.*;4;144,00;Entregue/);
  assert.deepEqual(restore(JSON.stringify(done)), done);
});
test("cancelar repõe estoque e não permite entrega antes do pagamento", () => {
  const b = apply(initial(), order);
  assert.throws(() => apply(b, { action: "deliver", id: 1042 }));
  const c = apply(b, { action: "cancel", id: 1042 });
  assert.equal(stock(c, "cafe"), 28);
  assert.equal(balance(c).pending, 0);
  assert.throws(() => apply(c, { action: "cancel", id: 1042 }));
});
test("estoque bloqueia quantidade negativa, fracionária, inexistente ou superior ao disponível", () => {
  for (const qty of [0, -5, 1.5, "1", 29, NaN]) assert.throws(() => apply(initial(), { ...order, qty }));
  assert.throws(() => apply(initial(), { ...order, sku: "nao-existe" }));
  const state = apply(initial(), { action: "restock", sku: "cafe", qty: 3 });
  assert.equal(stock(state, "cafe"), 31);
  assert.equal(stock(apply(state, { ...order, qty: 31 }), "cafe"), 0);
});
test("restauração valida histórico e descarta informações incoerentes", () => {
  assert.deepEqual(restore("{foo"), initial());
  assert.deepEqual(restore('{"orders":[{"id":1039,"qty":100}]}'), initial());
  assert.deepEqual(restore(JSON.stringify({ orders: [], additions: { cafe: -5 } })), initial());
});
