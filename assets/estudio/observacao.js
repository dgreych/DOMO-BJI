(() => {
  if (new URLSearchParams(location.search).get("diagnostico") !== "1") return;
  const metrics = {
    pagina: location.pathname,
    largura: innerWidth,
    altura: innerHeight,
    excessoPx: 0,
    maiorPinturaMs: null,
    deslocamentoAcumulado: null,
    eventoMaisLentoMs: null,
    erros: 0,
  };
  function listen(type, callback, settings = {}) {
    if (!window.PerformanceObserver?.supportedEntryTypes?.includes(type)) return;
    const obs = new PerformanceObserver((list) => list.getEntries().forEach(callback));
    obs.observe({ type, buffered: true, ...settings });
  }
  listen("largest-contentful-paint", (e) => (metrics.maiorPinturaMs = Math.round(e.startTime)));
  listen("layout-shift", (e) => {
    if (!e.hadRecentInput)
      metrics.deslocamentoAcumulado = +(Number(metrics.deslocamentoAcumulado) + e.value).toFixed(4);
  });
  listen(
    "event",
    (e) => {
      metrics.eventoMaisLentoMs = Math.max(metrics.eventoMaisLentoMs || 0, e.duration);
    },
    { durationThreshold: 16 },
  );
  addEventListener("error", () => metrics.erros++, true);
  addEventListener("unhandledrejection", () => metrics.erros++);
  function update() {
    metrics.largura = innerWidth;
    metrics.altura = innerHeight;
    metrics.excessoPx = Math.max(0, document.documentElement.scrollWidth - innerWidth);
    metrics.imagensComFalha = Array.from(document.images).filter(
      (i) => i.complete && i.naturalWidth === 0,
    ).length;
    metrics.cargaMs = Math.round(performance.getEntriesByType("navigation")[0]?.loadEventEnd || 0);
  }
  addEventListener("resize", update);
  addEventListener("load", () => setTimeout(update, 30));
  const host = document.createElement("div");
  host.id = "medidas-locais";
  host.style.cssText = "position:fixed;inset:auto auto 12px 12px;z-index:2147483646";
  const pane = host.attachShadow({ mode: "open" });
  pane.innerHTML =
    "<style>details{background:#14257d;color:white;font:14px/1.5 system-ui;box-shadow:0 0 12px #2223;border-radius:10px;padding:12px;max-width:min(82vw,300px);max-height:72vh;overflow:auto}button,summary{cursor:pointer}button{min-height:44px;margin:6px;padding:9px}pre{font-size:13px;white-space:pre-wrap}</style><details><summary>Medições locais</summary><pre></pre><button>Baixar JSON</button><button>Fechar</button></details>";
  document.body.appendChild(host);
  function show() {
    update();
    const val = (x) => x ?? "—";
    pane.querySelector("pre").textContent = [
      metrics.largura + " × " + metrics.altura + " px",
      "Excesso horizontal " + metrics.excessoPx + " px",
      "Carga " + metrics.cargaMs + " ms",
      "Maior pintura " + val(metrics.maiorPinturaMs) + " ms",
      "Deslocamento " + val(metrics.deslocamentoAcumulado),
      "Evento mais lento " + val(metrics.eventoMaisLentoMs) + " ms",
      "Erros " + metrics.erros,
      "Imagens com falha " + metrics.imagensComFalha,
    ].join("\n");
  }
  const trigger = pane.querySelector("details");
  let timer;
  trigger.ontoggle = () => {
    clearInterval(timer);
    if (trigger.open) {
      show();
      timer = setInterval(show, 1000);
    }
  };
  const [save, close] = pane.querySelectorAll("button");
  save.onclick = () => {
    update();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(metrics, null, 2)], { type: "application/json" }));
    a.download = "domo-" + innerWidth + "px.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  close.onclick = () => {
    clearInterval(timer);
    host.remove();
  };
})();
