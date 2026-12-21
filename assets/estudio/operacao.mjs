export const goods = [
  { sku: "prato", name: "Prato do dia", detail: "Uma porção", price: 3200, qty: 24, img: "mesa" },
  // Manter o produto original para restaurar pedidos feitos nas versões anteriores.
  { sku: "cafe", name: "Café em grãos", detail: "Pacote de 250 g", price: 3600, qty: 28, img: "grao" },
  {
    sku: "pao",
    name: "Pão de fermentação natural",
    detail: "Unidade de 650 g",
    price: 2400,
    qty: 12,
    img: "pao",
  },
  { sku: "folhado", name: "Croissant", detail: "Unidade de 80 g", price: 1200, qty: 18, img: "folhado" },
];
export const item = (sku) => goods.find((p) => p.sku === sku);
export const initial = () => ({ orders: [], additions: {} });
export function stock(s, sku) {
  return (
    item(sku).qty +
    (s.additions[sku] || 0) -
    s.orders.reduce((n, o) => n + (o.sku === sku && o.status !== "Cancelado" ? o.qty : 0), 0)
  );
}
export function balance(s) {
  let pending = 0,
    received = 0;
  for (const o of s.orders) {
    const amount = o.qty * item(o.sku).price;
    if (o.status === "Reservado") pending += amount;
    if (["Pago", "Entregue"].includes(o.status)) received += amount;
  }
  return { pending, received };
}
const quantity = (n) => Number.isSafeInteger(n) && n > 0 && n <= 9999;
const changes = {
  pay: ["Reservado", "Pago"],
  deliver: ["Pago", "Entregue"],
  cancel: ["Reservado", "Cancelado"],
};
export function apply(s, { action, sku, qty, id }) {
  if (action === "reserve" || action === "restock") {
    if (!item(sku) || !quantity(qty))
      throw Error("Escolha um produto e uma quantidade inteira de 1 a 9.999.");
    if (action === "restock") {
      const n = (s.additions[sku] || 0) + qty;
      if (n > 999999) throw Error("Limite do estoque de exemplo atingido.");
      return { ...s, additions: { ...s.additions, [sku]: n } };
    }
    if (qty > stock(s, sku)) throw Error("Quantidade maior que o estoque disponível.");
    if (s.orders.length >= 1000) throw Error("Exporte a lista e reinicie a simulação para continuar.");
    return { ...s, orders: [{ id: 1042 + s.orders.length, sku, qty, status: "Reservado" }, ...s.orders] };
  }
  const o = s.orders.find((x) => x.id === id),
    rule = changes[action];
  if (!o || !Array.isArray(rule) || rule[0] !== o.status)
    throw Error("Este pedido mudou de etapa. Confira a lista.");
  return { ...s, orders: s.orders.map((x) => (x === o ? { ...x, status: rule[1] } : x)) };
}
export function restore(json) {
  try {
    const { orders, additions } = JSON.parse(json);
    if (
      !Array.isArray(orders) ||
      orders.length > 1000 ||
      !additions ||
      typeof additions !== "object" ||
      Array.isArray(additions)
    )
      return initial();
    for (const [sku, q] of Object.entries(additions))
      if (!item(sku) || !Number.isInteger(q) || q <= 0 || q > 999999) return initial();
    if (
      !orders.every(
        (o, i) =>
          o.id === 1041 + orders.length - i &&
          item(o.sku) &&
          quantity(o.qty) &&
          ["Reservado", "Pago", "Entregue", "Cancelado"].includes(o.status),
      )
    )
      return initial();
    if (goods.some((p) => stock({ orders, additions }, p.sku) < 0)) return initial();
    return { orders: orders.map(({ id, sku, qty, status }) => ({ id, sku, qty, status })), additions };
  } catch {
    return initial();
  }
}
export function toCSV(s) {
  return [
    "Pedido;Produto;Quantidade;Valor (R$);Situação",
    ...s.orders.map((o) =>
      [
        o.id,
        item(o.sku).name,
        o.qty,
        ((item(o.sku).price * o.qty) / 100).toFixed(2).replace(".", ","),
        o.status,
      ].join(";"),
    ),
  ].join("\r\n");
}
