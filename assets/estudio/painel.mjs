import { goods, item, initial, restore, apply, stock, balance, toCSV } from "./operacao.mjs";
const key = "domo:gestao:1",
  $ = (id) => document.getElementById(id),
  money = (n) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n / 100);
const full = !!$("painel");
let s = initial(),
  local = true,
  current = null;
try {
  s = restore(localStorage.getItem(key));
} catch {
  local = false;
}
function render() {
  const totals = balance(s),
    ops = s.orders,
    o = ops.find((p) => p.id === current);
  const kind = o?.sku || $("produto").value,
    p = item(kind);
  const amount = o?.qty ?? Number($("qtd").value);
  const status = o?.status || "Em aberto";
  $("codigo").textContent = "#" + (o?.id || 1042 + ops.length);
  $("estado").textContent = status;
  $("foto").src = (full ? "../" : "") + "assets/estudio/fotos/" + p.img + ".webp";
  $("info").textContent = p.detail + " · " + money(p.price);
  $("disponivel").textContent = stock(s, p.sku) + " un.";
  $("preco").textContent = money(p.price * amount);
  $("saldo").textContent = money(totals.received);
  $("confirmar").textContent =
    {
      Reservado: "Registrar pagamento",
      Pago: "Concluir entrega",
      Entregue: "Novo pedido",
      Cancelado: "Novo pedido",
    }[status] || "Reservar produtos";
  $("produto").disabled = !!o;
  $("qtd").disabled = !!o;
  $("menos").disabled = !!o || amount <= 1;
  $("mais").disabled = !!o || amount >= Math.min(stock(s, p.sku), 9999);
  $("etapas").dataset.etapa = String(["Em aberto", "Reservado", "Pago", "Entregue"].indexOf(status));
  $("aviso").hidden = local;
  if (!full) {
    $("orientacao").textContent = {
      "Em aberto": "Escolha a quantidade. Ao reservar, observe o estoque livre.",
      Reservado: "Os produtos já estão separados. Registre o pagamento para ver o saldo mudar.",
      Pago: "O valor entrou no caixa. Conclua a entrega para encerrar o pedido.",
      Entregue: "Venda concluída. O estoque já tinha mudado na reserva e o caixa, no pagamento.",
      Cancelado: "Os produtos voltaram ao estoque. Comece outro pedido para testar de novo.",
    }[status];
    return;
  }
  $("acompanhar").hidden = !ops.some((x) => ["Reservado", "Pago"].includes(x.status));
  $("receber").textContent = money(totals.pending);
  $("caixa").textContent = money(totals.received);
  $("abertos").textContent = ops.filter((o) => ["Reservado", "Pago"].includes(o.status)).length;
  $("vendas").textContent = ops.filter((o) => o.status === "Entregue").length;
  $("baixar").disabled = !ops.length;
  for (const product of goods) $("qty-" + product.sku).textContent = stock(s, product.sku) + " un.";
  const shown = ops.filter((x) => $("filtro").value === "Todos" || $("filtro").value === x.status);
  const rows = $("movimentos");
  rows.replaceChildren();
  if (!shown.length)
    rows.textContent = ops.length
      ? "Nenhum pedido nesta etapa. Selecione Todos para ver as outras etapas."
      : "Reserve um produto para ver o pedido aqui e registrar o pagamento.";
  for (const x of shown) {
    const li = document.createElement("li"),
      prod = item(x.sku);
    const label = document.createElement("span"),
      name = document.createElement("b"),
      detail = document.createElement("small");
    name.textContent = "#" + x.id + " · " + prod.name;
    detail.textContent = x.qty + " un. · " + money(prod.price * x.qty);
    label.append(name, detail);
    const stage = document.createElement("span");
    stage.className = "situacao";
    stage.textContent = x.status;
    li.append(label, stage);
    const controls = document.createElement("div");
    for (const [action, title] of x.status === "Reservado"
      ? [
          ["pay", "Receber"],
          ["cancel", "Cancelar"],
        ]
      : x.status === "Pago"
        ? [["deliver", "Entregar"]]
        : []) {
      const btn = document.createElement("button");
      btn.textContent = title;
      btn.type = "button";
      btn.setAttribute("aria-label", title + " pedido " + x.id);
      btn.onclick = () => {
        if (
          action === "cancel" &&
          !confirm("Cancelar o pedido #" + x.id + " e devolver os itens ao estoque da simulação?")
        )
          return;
        commit({ action, id: x.id });
      };
      controls.append(btn);
    }
    li.append(controls);
    rows.append(li);
  }
}
function commit(event) {
  try {
    const next = apply(s, event);
    s = next;
    if (event.action === "reserve" && !full) current = s.orders[0].id;
    if (full && event.action === "reserve") $("filtro").value = "Todos";
    if (event.action === "reserve" && full) $("qtd").value = "1";
    save();
    report(
      {
        reserve: full
          ? "Pedido #" + s.orders[0]?.id + " reservado. Em Pedidos, toque em Receber para registrar o pagamento."
          : "Reserva feita. O estoque livre diminuiu e o saldo continua o mesmo.",
        pay: full
          ? "Pagamento registrado no caixa. Toque em Entregar quando o cliente retirar o pedido."
          : "Pagamento registrado. Confira o novo saldo em caixa.",
        deliver: "Pedido entregue. O estoque e o saldo continuam os mesmos.",
        cancel: "Reserva cancelada. Estoque devolvido.",
        restock: "Entrada registrada no estoque.",
      }[event.action],
    );
  } catch (e) {
    report(e.message, true);
  }
}
function report(message, error = false) {
  $("retorno").textContent = message;
  $("retorno").classList.toggle("erro", error);
  if (full) {
    $("estado-geral").textContent = message;
    $("estado-geral").classList.toggle("erro", error);
  }
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
    local = true;
  } catch {
    local = false;
  }
  render();
}
$("pedido").addEventListener("submit", (e) => {
  e.preventDefault();
  const o = s.orders.find((x) => x.id === current);
  if (!o) {
    commit({ action: "reserve", qty: Number($("qtd").value), sku: $("produto").value });
    return;
  }
  if (o.status === "Pago" || o.status === "Reservado")
    commit({ action: o.status === "Pago" ? "deliver" : "pay", id: current });
  else {
    current = null;
    $("qtd").value = "1";
    report("");
    render();
  }
});
for (const dir of ["mais", "menos"])
  $(dir).onclick = () => {
    const q = $("qtd");
    q.value = Math.max(1, Math.min(9999, Number(q.value) + (dir === "mais" ? 1 : -1)));
    render();
    report("");
  };
$("produto").onchange = () => {
  $("qtd").value = "1";
  render();
  report("");
};
$("qtd").oninput = () => {
  render();
  report("");
};
if (!full) {
  const teste = $("teste-venda");
  teste.addEventListener("toggle", () => {
    if (teste.open && teste.getBoundingClientRect().bottom > window.innerHeight)
      teste.scrollIntoView({ block: "start" });
  });
  function revelarPedido() {
    if (location.hash === "#pedido") {
      teste.open = true;
      teste.scrollIntoView({ block: "start" });
    }
  }
  window.addEventListener("hashchange", revelarPedido);
  revelarPedido();
} else {
  $("filtro").onchange = render;
  $("entrada").onsubmit = (e) => {
    e.preventDefault();
    commit({ action: "restock", sku: $("repor").value, qty: Number($("volume").value) });
  };
  $("zerar").onclick = () => {
    if (confirm("Apagar os pedidos simulados e restaurar o estoque inicial neste navegador?")) {
      s = initial();
      current = null;
      $("filtro").value = "Todos";
      $("qtd").value = "1";
      save();
      report("Simulação reiniciada.");
    }
  };
  $("baixar").onclick = () => {
    const a = document.createElement("a"),
      url = URL.createObjectURL(new Blob(["\uFEFF" + toCSV(s)], { type: "text/csv;charset=utf-8" }));
    a.href = url;
    a.download = "domo-pedidos.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
}
function refresh() {
  if (local)
    try {
      s = restore(localStorage.getItem(key));
      render();
    } catch {
      local = false;
    }
}
window.addEventListener("storage", (e) => {
  if (e.key === key) refresh();
});
window.addEventListener("pageshow", refresh);
render();
