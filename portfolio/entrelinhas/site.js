"use strict";
const books = {
  conto: [
    ["A Cartomante", "Machado de Assis", "Uma visita curta a uma cartomante e uma decisão que muda tudo."],
    ["A Causa Secreta", "Machado de Assis", "Repare no que Fortunato observa em silêncio."],
    ["Contos Novos", "Mário de Andrade", "Leia um conto por dia para acompanhar as mudanças de voz."],
  ],
  poesia: [
    ["Autopsicografia", "Fernando Pessoa", "Três estrofes para pensar no que sente quem escreve."],
    ["Mensagem", "Fernando Pessoa", "Comece por Mar Português e depois percorra os símbolos do livro."],
    [
      "O Guardador de Rebanhos",
      "Alberto Caeiro, heterônimo de Fernando Pessoa",
      "Leia aos poucos, perto de uma janela.",
    ],
  ],
  romance: [
    [
      "Memórias Póstumas de Brás Cubas",
      "Machado de Assis",
      "Comece pela dedicatória e pelos primeiros capítulos curtos.",
    ],
    ["O Alienista", "Machado de Assis", "Uma novela breve sobre os limites da razão em Itaguaí."],
    [
      "O Cortiço",
      "Aluísio Azevedo",
      "Reserve alguns dias para conhecer os moradores do Rio de Janeiro oitocentista.",
    ],
  ],
};
const picks = new Set();
let title;
function draw() {
  const [name, author, note] = books[el("genero").value][+el("foco").value];
  title = name + " — " + author;
  output(title);
  el("nota").textContent = note;
  el("lista").replaceChildren(
    ...(picks.size ? [...picks] : ["Sua lista está vazia."]).map((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      return li;
    }),
  );
  el("salvar").textContent = picks.has(title) ? "Remover da lista −" : "Guardar na lista +";
  el("limpar").disabled = !picks.size;
}
el("salvar").onclick = () => {
  picks.has(title) ? picks.delete(title) : picks.add(title);
  draw();
};
el("limpar").onclick = () => {
  picks.clear();
  draw();
};
watch(draw);
