/* Exemplos em memória. Valores em centavos. Nenhum pedido sai do navegador. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const format = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const money = (v) => format.format(v / 100);

  // Em cada etapa a pessoa vê o resultado da ação anterior e decide a próxima.
  const scenarios = {
    restaurante: {
      photo: 'mesa', title: 'Mesa 03', caption: 'Do pedido ao caixa',
      next: 'Abrir cardápio', url: 'portfolio/mesa-onze/', start: 2, max: 12,
      steps(q) {
        const total = money(3200 * q);
        const items = q === 1 ? '1 prato do dia' : q + ' pratos do dia';
        return [
          ['Novo pedido', 'Prato do dia', 'R$ 32,00 por prato', 'Enviar à cozinha', total],
          ['Na cozinha', items, 'A cozinha já recebeu a comanda.', 'Marcar como servido', '', 'A receber', total],
          ['Servido', 'Conta da mesa', items + ' · caixa em R$ 0,00', 'Registrar pagamento', '', 'A receber', total],
          ['Pago', 'Mesa liberada', 'Conta fechada. Nada a receber.', 'Novo pedido', '', 'Em caixa', total]
        ];
      }
    },
    padaria: {
      photo: 'folhado', title: 'Fornada das 9h', caption: 'Da encomenda à retirada',
      next: 'Ver a padaria', url: 'portfolio/sete-fornadas/', start: 4, max: 18,
      steps(q) {
        const total = money(1200 * q);
        const items = q + (q === 1 ? ' croissant' : ' croissants');
        return [
          ['Encomenda', 'Croissant', '18 disponíveis · R$ 12,00 cada', 'Reservar', total],
          ['Separado', (18 - q) + ' disponíveis', items + ' em reserva.', 'Registrar pagamento', '', 'A receber', total],
          ['Pago', items, 'Tudo pronto para a retirada.', 'Confirmar retirada', '', 'Em caixa', total],
          ['Entregue', (18 - q) + ' disponíveis', 'A reserva já baixou o estoque.', 'Nova encomenda', '', 'Em caixa', total]
        ];
      }
    },
    pilates: {
      photo: 'aula', title: 'Aula de pilates', caption: 'Da escolha do horário à presença',
      next: 'Ver a agenda', url: 'portfolio/compasso/', start: 0, choices: ['8h', '18h'],
      steps(index) {
        const hour = this.choices[index];
        const free = index ? 1 : 3;
        const after = free - 1;
        const slots = after ? after + ' vagas livres' : 'Turma lotada';
        return [
          ['Terça-feira', 'Escolha a turma', free + (free === 1 ? ' vaga às ' : ' vagas às ') + hour, 'Reservar vaga', ''],
          ['Na agenda', 'Terça às ' + hour, 'Uma vaga foi reservada.', 'Confirmar a aula', '', 'Turma', slots],
          ['Confirmada', 'Aula das ' + hour, 'O aluno confirmou a presença.', 'Registrar presença', '', 'Turma', slots],
          ['Concluída', 'Presença registrada', 'Terça-feira, turma das ' + hour + '.', 'Testar outro horário', '', 'Aulas feitas', '1']
        ];
      }
    },
    oficina: {
      photo: 'bike', title: 'Revisão de bike', caption: 'Do orçamento ao saldo final',
      next: 'Ver a oficina', url: 'portfolio/duas-curvas/', start: 0, choices: ['25%', '50%'],
      steps(index) {
        const deposit = index ? 8000 : 4000;
        const due = money(16000 - deposit);
        return [
          ['Orçamento', 'Serviço de R$ 160', 'Escolha o valor do sinal.', 'Receber sinal', money(deposit)],
          ['Em serviço', 'Sinal de ' + money(deposit), 'Revisão autorizada.', 'Concluir revisão', '', 'A receber', due],
          ['Pronto', 'Bicicleta revisada', 'O sinal já foi descontado.', 'Receber saldo e entregar', '', 'Saldo', due],
          ['Entregue', 'Serviço quitado', 'Sinal e saldo recebidos.', 'Novo orçamento', '', 'Em caixa', money(16000)]
        ];
      }
    }
  };

  const interests = {
    restaurante: 'organizar os pedidos do restaurante e o fechamento do caixa',
    padaria: 'controlar minhas encomendas e o estoque da padaria',
    pilates: 'organizar turmas, vagas e confirmações no meu estúdio',
    oficina: 'acompanhar orçamentos e pagamentos na minha oficina'
  };
  const branchButtons = [...document.querySelectorAll('[data-ramo]')];
  const options = [$('opcao-a'), $('opcao-b')];
  const states = new Map();
  let branch = 'restaurante';
  function show(key, reset = false, selected = true) {
    const model = scenarios[key];
    if (!model) return;
    branch = key;
    if (selected) {
      $('orcamento').href = 'https://wa.me/5522997028553?text=' +
        encodeURIComponent('Olá, Domo! Gostaria de um orçamento para ' + interests[key] + '.');
    }
    if (reset || !states.has(key)) states.set(key, { step: 0, value: model.start });
    for (const btn of branchButtons) btn.setAttribute('aria-pressed', String(btn.dataset.ramo === key));
    $('ambiente').src = 'assets/estudio/fotos/' + model.photo + '.webp';
    $('cena').dataset.ramo = key;
    $('tarefa').textContent = model.title;
    $('legenda').textContent = model.caption;
    $('continuar').href = model.url;
    $('continuar').firstChild.textContent = model.next + ' ';
    render();
  }
  function render() {
    const model = scenarios[branch];
    const {step, value} = states.get(branch);
    const [status, line, note, action, total, label, result] = model.steps(value)[step];
    const select = Boolean(model.choices);
    $('fase').textContent = status;
    $('linha-item').textContent = line;
    $('linha-nota').textContent = note;
    $('proxima').textContent = action;
    $('total-conta').textContent = total;
    $('quantidade').hidden = step !== 0 || select;
    $('escolha').hidden = step !== 0 || !select;
    $('resumo-valor').hidden = step === 0;
    $('legenda-valor').textContent = label || '';
    $('resultado-valor').textContent = result || '';
    $('unidades').textContent = String(value);
    $('reduzir').disabled = value <= 1;
    $('aumentar').disabled = value >= model.max;
    if (select) options.forEach((btn, i) => {
      btn.textContent = model.choices[i];
      btn.setAttribute('aria-pressed', String(i === value));
    });
    $('comanda').dataset.step = String(step);
    document.querySelectorAll('.trilha i').forEach((bar, i) => bar.classList.toggle('cheio', i <= step));
    $('retorno-cena').textContent = [model.title, status, line, note, label, result, total, action].filter(Boolean).map(s => s.replace(/\.$/, '')).join('. ');
  }
  branchButtons.forEach(btn => btn.addEventListener('click', () => show(btn.dataset.ramo)));
  for (const [btn, delta] of [[$('reduzir'), -1], [$('aumentar'), 1]]) {
    btn.onclick = () => {
      const state = states.get(branch);
      if (state.step || scenarios[branch].choices) return;
      state.value = Math.max(1, Math.min(scenarios[branch].max, state.value + delta));
      render();
    };
  }
  options.forEach((btn, i) => {
    btn.onclick = () => {
      const state = states.get(branch);
      if (state.step || !scenarios[branch].choices) return;
      state.value = i;
      render();
    };
  });
  $('avancar').onclick = () => {
    const state = states.get(branch);
    if (state.step === 3) return show(branch, true);
    state.step++;
    render();
  };
  $('voltar-zero').onclick = () => show(branch, true);

  // O visitante escolhe a demonstração ou prepara a conversa. Não há envio automático.
  document.querySelectorAll('[data-mostrar]').forEach(a => a.onclick = () => {
    show(a.dataset.mostrar);
    $('demonstracao').focus({preventScroll:true});
  });
  const link = $('conversa'), text = $('assunto'), clear = $('limpar-assunto');
  const initial = { url: link.href, text: text.textContent };
  const messages = [...document.querySelectorAll('[data-motivo]')];
  let last;
  messages.forEach(a => a.onclick = () => {
    last = a;
    const intent = a.dataset.motivo;
    text.textContent = 'Quero ' + intent + '.';
    link.href = 'https://wa.me/5522997028553?text=' +
      encodeURIComponent('Olá, Domo! Quero ' + intent + '. Podemos conversar sobre um orçamento?');
    clear.hidden = false;
  });
  clear.onclick = () => {
    text.textContent = initial.text;
    link.href = initial.url;
    clear.hidden = true;
    if (last) last.closest('details').open = true;
    location.hash = 'entregas';
    last?.focus({preventScroll:true});
  };
  const issues = [...document.querySelectorAll('.perguntas details')];
  issues.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) issues.forEach(other => { if (other !== item) other.open = false; });
  }));
  show(branch, false, false);
})();
