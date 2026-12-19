const QUESTIONS = [
 {
  "title": "Alô, terminal",
  "prompt": "GM acabou de abrir o Python. O que aparece quando ele roda a linha abaixo?",
  "code": "print(\"Salve, GM!\")",
  "choices": [
   "Salve, GM!",
   "\"Salve, GM!\"",
   "print(\"Salve, GM!\")",
   "GM!"
  ],
  "explanation": "As aspas delimitam o texto no código. print() mostra só o conteúdo entre elas."
 },
 {
  "title": "Troca de codinome",
  "prompt": "Qual apelido vai parar no terminal?",
  "code": "nome = \"Recruta\"\nnome = \"Predador\"\nprint(nome)",
  "choices": [
   "Predador",
   "Recruta",
   "RecrutaPredador",
   "nome"
  ],
  "explanation": "A segunda atribuição faz nome apontar para o novo texto. O print usa o valor mais recente."
 },
 {
  "title": "Latinhas em dobro",
  "prompt": "GM guardou a quantidade como texto. O que o Python mostra?",
  "code": "latas = \"3\"\nprint(latas * 2)",
  "choices": [
   "33",
   "6",
   "32",
   "Erro"
  ],
  "explanation": "Multiplicar uma string por um inteiro repete seu conteúdo. Para calcular o dobro da quantidade, use int(latas) * 2."
 },
 {
  "title": "Conta de cabeça",
  "prompt": "Quanto XP aparece no terminal?",
  "code": "print(4 + 3 * 2)",
  "choices": [
   "10",
   "14",
   "9",
   "24"
  ],
  "explanation": "A multiplicação vem antes da soma. Primeiro o Python calcula 3 * 2, depois soma 4."
 },
 {
  "title": "Divisão do estoque",
  "prompt": "Cada caixa leva quatro latinhas. Quantas caixas completas cabem no estoque?",
  "code": "print(19 // 4)",
  "choices": [
   "4",
   "4.75",
   "5",
   "3"
  ],
  "explanation": "Com inteiros positivos, // devolve o número de grupos completos. As três latinhas restantes ficam fora das caixas."
 },
 {
  "title": "Número disfarçado",
  "prompt": "Qual conversão faz esse placar chegar a quinze?",
  "code": "pontos = \"12\"\n# Substitua CONVERTER por uma função.\nprint(CONVERTER(pontos) + 3)",
  "choices": [
   "int",
   "str",
   "len",
   "bool"
  ],
  "explanation": "int('12') produz o inteiro 12. Somar 3 a esse número resulta em 15."
 },
 {
  "title": "Última letra",
  "prompt": "Que letra GM selecionou com esse índice?",
  "code": "nick = \"Predador\"\nprint(nick[-1])",
  "choices": [
   "r",
   "P",
   "o",
   "d"
  ],
  "explanation": "O índice -1 aponta para o último caractere. Os índices negativos contam a partir do fim."
 },
 {
  "title": "Raio-X da string",
  "prompt": "Qual fatia do codinome aparece?",
  "code": "print(\"PYTHON\"[1:4])",
  "choices": [
   "YTH",
   "YTHO",
   "PYT",
   "THO"
  ],
  "explanation": "O índice inicial entra na fatia e o final fica de fora. Os caracteres nos índices 1, 2 e 3 são Y, T e H."
 },
 {
  "title": "Placar ao vivo",
  "prompt": "Qual mensagem a f-string monta?",
  "code": "gm = 7\nprint(f\"GM ganhou {gm + 2} XP\")",
  "choices": [
   "GM ganhou 9 XP",
   "GM ganhou {gm + 2} XP",
   "GM ganhou 72 XP",
   "GM ganhou gm + 2 XP"
  ],
  "explanation": "O prefixo f permite avaliar a expressão entre chaves. O Python calcula 7 + 2 e insere 9 no texto."
 },
 {
  "title": "Detector de Java",
  "prompt": "O que esse detector responde à promessa do frontend em Java?",
  "code": "linguagem = \"Java\"\nprint(linguagem.lower() == \"java\")",
  "choices": [
   "True",
   "False",
   "java",
   "Java"
  ],
  "explanation": "lower() devolve 'java'. O operador == compara os dois textos e produz o booleano True."
 },
 {
  "title": "Porta de entrada",
  "prompt": "Qual mensagem GM recebe com exatamente dez pontos?",
  "code": "xp = 10\nif xp >= 10:\n    print(\"Liberado\")\nelse:\n    print(\"Volte depois\")",
  "choices": [
   "Liberado",
   "Volte depois",
   "True",
   "10"
  ],
  "explanation": "O operador >= inclui a igualdade. Com dez pontos, o Python executa o primeiro bloco."
 },
 {
  "title": "Patente do GM",
  "prompt": "Que patente aparece para quem tem 18 XP?",
  "code": "xp = 18\nif xp >= 30:\n    print(\"Veterano\")\nelif xp >= 15:\n    print(\"Aprendiz\")\nelse:\n    print(\"Recruta\")",
  "choices": [
   "Aprendiz",
   "Veterano",
   "Recruta",
   "Veterano e Aprendiz"
  ],
  "explanation": "O Python testa as condições em ordem e executa o primeiro bloco verdadeiro. A segunda condição aceita 18."
 },
 {
  "title": "Plantão de madrugada",
  "prompt": "Qual condição aceita cada hora de 22 até 23 e de 0 até 5? Considere hora um inteiro entre 0 e 23.",
  "code": "hora = 23",
  "choices": [
   "hora >= 22 or hora < 6",
   "hora >= 22 and hora < 6",
   "22 <= hora < 6",
   "hora > 22 or hora <= 6"
  ],
  "explanation": "or aceita qualquer uma das duas faixas. Às 22 a primeira começa e às 6 a segunda já acabou."
 },
 {
  "title": "Contagem regressiva",
  "prompt": "Que números chegam ao terminal?",
  "code": "for n in range(3, 0, -1):\n    print(n)",
  "choices": [
   "3\n2\n1",
   "3\n2\n1\n0",
   "2\n1\n0",
   "1\n2\n3"
  ],
  "explanation": "range começa em 3, avança em passos de -1 e para antes do limite 0."
 },
 {
  "title": "Bateria no vermelho",
  "prompt": "Quantas vezes o laço consegue gastar a bateria?",
  "code": "carga = 5\nrodadas = 0\nwhile carga > 0:\n    carga -= 2\n    rodadas += 1\nprint(rodadas)",
  "choices": [
   "3",
   "2",
   "5",
   "1"
  ],
  "explanation": "A condição é testada com carga 5, 3 e 1. Depois da terceira rodada, a carga vale -1 e o laço termina."
 },
 {
  "title": "Primeiro alerta",
  "prompt": "Quantos eventos foram verificados até a interrupção?",
  "code": "contagem = 0\nfor evento in [\"ok\", \"alerta\", \"ok\"]:\n    contagem += 1\n    if evento == \"alerta\":\n        break\nprint(contagem)",
  "choices": [
   "2",
   "1",
   "3",
   "0"
  ],
  "explanation": "A contagem sobe antes do teste. Quando o segundo evento dispara break, o terceiro ainda não foi lido."
 },
 {
  "title": "Pula o café",
  "prompt": "Quais bebidas o GM realmente registra?",
  "code": "bebidas = [\"água\", \"café\", \"suco\"]\nfor item in bebidas:\n    if item == \"café\":\n        continue\n    print(item)",
  "choices": [
   "água\nsuco",
   "água\ncafé\nsuco",
   "água",
   "café"
  ],
  "explanation": "continue pula para a próxima volta do laço. Só a impressão do café é pulada."
 },
 {
  "title": "Porta fechada",
  "prompt": "Qual resultado aparece com as permissões atuais?",
  "code": "ativo = True\nbloqueado = True\nprint(ativo and not bloqueado)",
  "choices": [
   "False",
   "True",
   "None",
   "bloqueado"
  ],
  "explanation": "not bloqueado vale False. A expressão com and exige que os dois lados sejam verdadeiros."
 },
 {
  "title": "Sem eventos",
  "prompt": "O que acontece com a fila vazia?",
  "code": "fila = []\nmensagem = \"ocupado\" if fila else \"livre\"\nprint(mensagem)",
  "choices": [
   "livre",
   "ocupado",
   "[]",
   "None"
  ],
  "explanation": "Uma lista vazia é avaliada como falsa na condição. A expressão escolhe o valor depois de else."
 },
 {
  "title": "Busca até o fim",
  "prompt": "Qual mensagem aparece ao procurar 'erro' nesse registro?",
  "code": "for evento in [\"ok\", \"aviso\"]:\n    if evento == \"erro\":\n        break\nelse:\n    print(\"Busca completa\")",
  "choices": [
   "Busca completa",
   "erro",
   "ok\naviso",
   "Nenhuma saída"
  ],
  "explanation": "O else pertence ao for. Ele roda quando o laço termina normalmente, sem encontrar um break."
 },
 {
  "title": "Inventário de bolso",
  "prompt": "Que item ocupa a posição indicada?",
  "code": "inventario = [\"mouse\", \"teclado\", \"latinha\"]\nprint(inventario[1])",
  "choices": [
   "teclado",
   "mouse",
   "latinha",
   "1"
  ],
  "explanation": "Os índices começam em 0. Por isso inventario[1] é o segundo item."
 },
 {
  "title": "Lista dentro da lista",
  "prompt": "Quanto vale o tamanho da fila depois de append?",
  "code": "fila = [\"GM\"]\nfila.append([\"Lua\", \"Sol\"])\nprint(len(fila))",
  "choices": [
   "2",
   "3",
   "1",
   "4"
  ],
  "explanation": "append adiciona a lista inteira como um único item. Para inserir os dois nomes separadamente, use extend."
 },
 {
  "title": "Saiu da fila",
  "prompt": "Qual valor pop devolve e quantos itens sobram?",
  "code": "fila = [\"GM\", \"Bia\", \"Ivo\"]\nprimeiro = fila.pop(0)\nprint(primeiro, len(fila))",
  "choices": [
   "GM 2",
   "GM 3",
   "Bia 2",
   "Ivo 2"
  ],
  "explanation": "pop(0) remove e devolve o primeiro elemento. Restam Bia e Ivo."
 },
 {
  "title": "Ficha do operador",
  "prompt": "Qual expressão lê a patente que já existe neste dicionário?",
  "code": "ficha = {\"nick\": \"GM\", \"patente\": \"recruta\"}",
  "choices": [
   "ficha['patente']",
   "ficha[1]",
   "ficha.patente",
   "ficha['recruta']"
  ],
  "explanation": "O acesso por colchetes recebe a chave. A chave 'patente' corresponde ao valor 'recruta'."
 },
 {
  "title": "Chave desaparecida",
  "prompt": "O que get devolve quando falta o campo?",
  "code": "ficha = {\"nick\": \"GM\"}\nprint(ficha.get(\"xp\", 0))",
  "choices": [
   "0",
   "None",
   "xp",
   "KeyError"
  ],
  "explanation": "O segundo argumento de get é o valor padrão. Quando a chave 'xp' está ausente, o método devolve 0."
 },
 {
  "title": "Chamadas repetidas",
  "prompt": "Quantos operadores diferentes apareceram no registro?",
  "code": "registro = [\"GM\", \"Lua\", \"GM\", \"Ivo\", \"Lua\"]\nprint(len(set(registro)))",
  "choices": [
   "3",
   "5",
   "2",
   "4"
  ],
  "explanation": "Um conjunto guarda cada valor distinto uma vez. Sobram os nomes GM, Lua e Ivo."
 },
 {
  "title": "Coordenadas",
  "prompt": "O que o desempacotamento coloca no terminal?",
  "code": "ponto = (8, 3)\nx, y = ponto\nprint(y, x)",
  "choices": [
   "3 8",
   "8 3",
   "(8, 3)",
   "11"
  ],
  "explanation": "As atribuições seguem a ordem da tupla, com x igual a 8 e y igual a 3. O print pede y primeiro."
 },
 {
  "title": "Ranking intacto",
  "prompt": "Qual é a saída após montar o ranking?",
  "code": "pontos = [4, 9, 2]\nranking = sorted(pontos, reverse=True)\nprint(pontos[0], ranking[0])",
  "choices": [
   "4 9",
   "9 9",
   "4 2",
   "2 9"
  ],
  "explanation": "sorted cria outra lista. A original continua começando com 4, enquanto a ordenada começa com 9."
 },
 {
  "title": "Filtro de alertas",
  "prompt": "Que lista a compreensão produz?",
  "code": "tempos = [30, 80, 50, 95]\nprint([t for t in tempos if t >= 80])",
  "choices": [
   "[80, 95]",
   "[30, 50]",
   "[95]",
   "[True, False]"
  ],
  "explanation": "A expressão mantém os valores maiores ou iguais a 80, na mesma ordem em que aparecem."
 },
 {
  "title": "O clone do inventário",
  "prompt": "Que quantidade aparece depois da alteração no suposto clone?",
  "code": "original = [\"teclado\"]\nclone = original\nclone.append(\"mouse\")\nprint(len(original))",
  "choices": [
   "2",
   "1",
   "0",
   "3"
  ],
  "explanation": "As duas variáveis apontam para a mesma lista. Para criar uma cópia superficial independente, use original.copy()."
 },
 {
  "title": "XP em dobro",
  "prompt": "O que a função devolve ao placar?",
  "code": "def dobro(xp):\n    return xp * 2\n\nprint(dobro(7))",
  "choices": [
   "14",
   "7",
   "77",
   "None"
  ],
  "explanation": "A chamada atribui 7 ao parâmetro xp. return entrega o resultado da multiplicação ao print."
 },
 {
  "title": "A função tagarela",
  "prompt": "Quais linhas aparecem quando a função só usa print?",
  "code": "def avisar():\n    print(\"GM online\")\n\nresposta = avisar()\nprint(resposta)",
  "choices": [
   "GM online\nNone",
   "GM online",
   "None\nGM online",
   "GM online\nGM online"
  ],
  "explanation": "A função escreve a primeira linha durante a chamada. Ao terminar sem return explícito, ela devolve None."
 },
 {
  "title": "Bônus padrão",
  "prompt": "Quanto XP entra quando o segundo argumento fica de fora?",
  "code": "def premio(base, bonus=3):\n    return base + bonus\n\nprint(premio(12))",
  "choices": [
   "15",
   "12",
   "3",
   "TypeError"
  ],
  "explanation": "O argumento base recebe 12. Como bonus foi omitido, o Python usa o padrão 3."
 },
 {
  "title": "Argumentos nomeados",
  "prompt": "Como fica o placar com os argumentos fora da ordem da assinatura?",
  "code": "def placar(nick, xp):\n    return f\"{nick} +{xp}\"\n\nprint(placar(xp=6, nick=\"GM\"))",
  "choices": [
   "GM +6",
   "6 +GM",
   "GM +xp",
   "TypeError"
  ],
  "explanation": "Os nomes xp e nick associam cada argumento ao parâmetro certo, mesmo em outra ordem."
 },
 {
  "title": "Duas vidas",
  "prompt": "Qual número o GM vê fora da função?",
  "code": "vidas = 3\ndef treino():\n    vidas = 1\n    return vidas\n\ntreino()\nprint(vidas)",
  "choices": [
   "3",
   "1",
   "4",
   "None"
  ],
  "explanation": "A atribuição dentro de treino cria uma variável local. A variável de fora continua com valor 3."
 },
 {
  "title": "Retirada estratégica",
  "prompt": "Qual valor o retorno antecipado escolhe?",
  "code": "def acesso(nick):\n    if not nick.strip():\n        return \"sem nome\"\n    return \"entrou\"\n\nprint(acesso(\"   \"))",
  "choices": [
   "sem nome",
   "entrou",
   "False",
   "None"
  ],
  "explanation": "strip remove os espaços. A string fica vazia, o primeiro return roda e a função termina ali."
 },
 {
  "title": "Bônus em lote",
  "prompt": "Quanto vale o total de bônus desta rodada?",
  "code": "def bonus(*valores):\n    return sum(valores)\n\nprint(bonus(1, 3, 5))",
  "choices": [
   "9",
   "3",
   "135",
   "(1, 3, 5)"
  ],
  "explanation": "*valores agrupa os argumentos posicionais numa tupla. sum soma os três inteiros."
 },
 {
  "title": "Dupla de retorno",
  "prompt": "Qual resultado GM consegue desempacotar?",
  "code": "def limites(valores):\n    return min(valores), max(valores)\n\nbaixo, alto = limites([8, 3, 7])\nprint(alto - baixo)",
  "choices": [
   "5",
   "11",
   "8",
   "3"
  ],
  "explanation": "A função devolve a tupla (3, 8). Depois do desempacotamento, a diferença entre alto e baixo é 5."
 },
 {
  "title": "Critério do ranking",
  "prompt": "Quem lidera quando GM ordena pelo segundo campo?",
  "code": "jogadores = [(\"GM\", 8), (\"Lua\", 12), (\"Sol\", 3)]\nranking = sorted(jogadores, key=lambda j: j[1], reverse=True)\nprint(ranking[0][0])",
  "choices": [
   "Lua",
   "GM",
   "Sol",
   "12"
  ],
  "explanation": "A função passada em key extrai os pontos de cada dupla. reverse=True coloca o maior valor primeiro."
 },
 {
  "title": "Memória da função",
  "prompt": "Qual lista aparece na segunda chamada?",
  "code": "def guardar(nome, equipe=[]):\n    equipe.append(nome)\n    return equipe\n\nguardar(\"GM\")\nprint(guardar(\"Lua\"))",
  "choices": [
   "['GM', 'Lua']",
   "['Lua']",
   "['GM']",
   "[]"
  ],
  "explanation": "O valor padrão é criado uma vez, na definição. As chamadas sem equipe compartilham a lista. Use None e crie a lista no corpo para cada chamada começar vazia."
 },
 {
  "title": "Caderno de bordo",
  "prompt": "GM quer acrescentar uma linha ao fim de um arquivo existente. Qual modo deve usar em open?",
  "code": "",
  "choices": [
   "a",
   "w",
   "r",
   "x"
  ],
  "explanation": "O modo 'a' acrescenta dados no final e cria o arquivo se necessário. O modo 'w' apagaria o conteúdo anterior."
 },
 {
  "title": "Depois do with",
  "prompt": "O arquivo continua aberto quando o bloco termina?",
  "code": "with open(\"nota.txt\", \"w\", encoding=\"utf-8\") as arq:\n    arq.write(\"GM\")\nprint(arq.closed)",
  "choices": [
   "True",
   "False",
   "None",
   "GM"
  ],
  "explanation": "O gerenciador de contexto de open fecha o arquivo ao sair do bloco with. O atributo closed passa a valer True."
 },
 {
  "title": "Linhas do diário",
  "prompt": "Quantas linhas splitlines encontra no texto?",
  "code": "texto = \"início\\npausa\\nfim\\n\"\nprint(len(texto.splitlines()))",
  "choices": [
   "3",
   "4",
   "2",
   "1"
  ],
  "explanation": "splitlines separa as três linhas e remove os terminadores. A quebra no fim encerra a linha 'fim'."
 },
 {
  "title": "Espaço suspeito",
  "prompt": "Quais caracteres permanecem depois da limpeza?",
  "code": "linha = \"  GM Predador  \\n\"\nprint(linha.strip())",
  "choices": [
   "GM Predador",
   "GMPredador",
   "GM",
   "Predador"
  ],
  "explanation": "strip retira espaços e quebras de linha das extremidades. O espaço entre GM e Predador permanece."
 },
 {
  "title": "Pacote JSON",
  "prompt": "Qual valor sai do perfil JSON do GM?",
  "code": "import json\nbruto = '{\"nick\": \"GM\", \"xp\": 9}'\nperfil = json.loads(bruto)\nprint(perfil[\"xp\"] + 1)",
  "choices": [
   "10",
   "91",
   "9",
   "TypeError"
  ],
  "explanation": "json.loads converte o objeto em dicionário e o número JSON em um inteiro. Por isso a soma é numérica."
 },
 {
  "title": "Booleano no fio",
  "prompt": "Como o módulo json escreve um booleano de Python?",
  "code": "import json\nprint(json.dumps([True, None]))",
  "choices": [
   "[true, null]",
   "[True, None]",
   "['true', 'null']",
   "[1, 0]"
  ],
  "explanation": "Na serialização para JSON, True vira true e None vira null. As duas palavras são escritas sem aspas."
 },
 {
  "title": "Nome do relatório",
  "prompt": "Que nome pathlib extrai desse caminho?",
  "code": "from pathlib import Path\np = Path(\"registros/turno.final.csv\")\nprint(p.stem)",
  "choices": [
   "turno.final",
   "turno",
   "turno.final.csv",
   "registros"
  ],
  "explanation": "stem usa o último componente do caminho e remove o sufixo final. O ponto entre 'turno' e 'final' fica no nome."
 },
 {
  "title": "Vírgula intrusa",
  "prompt": "Quantos campos o leitor CSV encontra nesta linha?",
  "code": "import csv\nlinha = 'GM,\"café, gelo\",3'\ncampos = next(csv.reader([linha]))\nprint(len(campos))",
  "choices": [
   "3",
   "4",
   "2",
   "5"
  ],
  "explanation": "O leitor respeita as aspas duplas do campo 'café, gelo'. A vírgula interna faz parte do texto desse campo."
 },
 {
  "title": "Linha quebrada",
  "prompt": "GM recebeu 'dez' onde esperava um inteiro. Qual exceção deve tratar?",
  "code": "valor = \"dez\"\nquantidade = int(valor)",
  "choices": [
   "ValueError",
   "KeyError",
   "IndexError",
   "FileNotFoundError"
  ],
  "explanation": "int aceita uma string, mas 'dez' não tem a representação numérica esperada. O tipo de exceção é ValueError."
 },
 {
  "title": "Resumo do plantão",
  "prompt": "Qual resumo esse processamento de eventos JSON produz?",
  "code": "import json\nlinhas = ['{\"tipo\":\"ok\"}', '{\"tipo\":\"erro\"}', '{}']\neventos = (json.loads(linha) for linha in linhas)\ntotal = sum(e.get(\"tipo\") == \"erro\" for e in eventos)\nprint(total)",
  "choices": [
   "1",
   "2",
   "3",
   "KeyError"
  ],
  "explanation": "get devolve None para o evento sem tipo. Só a comparação do segundo evento vale True, que conta como 1 na soma."
 },
 {
  "title": "Número de mentirinha",
  "prompt": "GM recebeu um código digitado pelo usuário. Qual mensagem aparece?",
  "code": "try:\n    codigo = int(\"4O\")\nexcept ValueError:\n    print(\"formato inválido\")\nelse:\n    print(codigo)",
  "choices": [
   "formato inválido",
   "40",
   "4O",
   "TypeError"
  ],
  "explanation": "O último caractere é a letra O. int() aceita uma sequência de dígitos e levanta ValueError ao encontrar essa letra."
 },
 {
  "title": "Senha do dicionário",
  "prompt": "Que tipo de exceção este acesso produz?",
  "code": "registro = {\"nivel\": \"info\"}\ntry:\n    print(registro[\"hora\"])\nexcept LookupError as erro:\n    print(type(erro).__name__)",
  "choices": [
   "KeyError",
   "IndexError",
   "LookupError",
   "AttributeError"
  ],
  "explanation": "O acesso por chave ausente gera KeyError. O bloco captura essa exceção porque KeyError herda de LookupError."
 },
 {
  "title": "Plantão tranquilo",
  "prompt": "Qual trecho registra o resultado de uma leitura bem-sucedida?",
  "code": "historico = []\ntry:\n    valor = int(\"12\")\nexcept ValueError:\n    historico.append(\"falha\")\nelse:\n    historico.append(\"leu\")\nfinally:\n    historico.append(\"fim\")\nprint(historico)",
  "choices": [
   "['leu', 'fim']",
   "['leu']",
   "['falha', 'fim']",
   "['fim', 'leu']"
  ],
  "explanation": "O bloco else roda quando o try termina sem exceção. Em seguida, finally acrescenta o registro de encerramento."
 },
 {
  "title": "Último recado",
  "prompt": "Quantos eventos o programa imprime antes de encerrar?",
  "code": "def consultar(eventos):\n    try:\n        eventos.append(\"início\")\n        return 200\n    finally:\n        eventos.append(\"fim\")\n\neventos = []\nconsultar(eventos)\nprint(len(eventos))",
  "choices": [
   "2",
   "0",
   "1",
   "200"
  ],
  "explanation": "Ao encontrar return, Python prepara o retorno e executa finally antes de sair da função. A mesma lista recebe ambos os eventos."
 },
 {
  "title": "Rastro do erro",
  "prompt": "Qual classe aparece como causa explícita da falha?",
  "code": "try:\n    try:\n        int(\"GM\")\n    except ValueError as erro:\n        raise RuntimeError(\"campo inválido\") from erro\nexcept RuntimeError as erro:\n    print(type(erro.__cause__).__name__)",
  "choices": [
   "ValueError",
   "RuntimeError",
   "TypeError",
   "NoneType"
  ],
  "explanation": "raise ... from erro liga a nova exceção à exceção original pelo atributo __cause__."
 },
 {
  "title": "Teste de fronteira",
  "prompt": "Qual entrada faz este teste acusar a falha na regra «18 anos ou mais»?",
  "code": "def liberado(idade):\n    return idade > 18\n\ndef testar(idade):\n    assert liberado(idade) == (idade >= 18)",
  "choices": [
   "18",
   "17",
   "19",
   "0"
  ],
  "explanation": "Aos 18, a regra esperada retorna True e a implementação retorna False. Essa entrada testa exatamente a fronteira."
 },
 {
  "title": "Relógio de bolso",
  "prompt": "O GM injeta um relógio falso no teste. Qual duração aparece?",
  "code": "def duracao(relogio):\n    inicio = relogio()\n    return relogio() - inicio\n\nhoras = iter([100, 106])\nprint(duracao(lambda: next(horas)))",
  "choices": [
   "6",
   "100",
   "106",
   "206"
  ],
  "explanation": "A dependência recebida fornece valores conhecidos em sequência. O teste calcula 106 − 100 sem esperar seis segundos."
 },
 {
  "title": "Quase um décimo",
  "prompt": "Qual função é apropriada para o teste de números de ponto flutuante?",
  "code": "import math\nobtido = 0.1 + 0.2\nesperado = 0.3\n# A comparação deve tolerar um pequeno erro.",
  "choices": [
   "math.isclose(obtido, esperado)",
   "math.isnan(obtido)",
   "math.isinf(esperado)",
   "math.factorial(obtido)"
  ],
  "explanation": "isclose compara valores usando tolerâncias. A representação binária de 0.1 e 0.2 pode causar uma pequena diferença na soma."
 },
 {
  "title": "Alarme de teste",
  "prompt": "Quantas chamadas o teste registra ao avaliar os três níveis?",
  "code": "from unittest.mock import Mock\navisar = Mock()\nfor nivel in [\"INFO\", \"ERRO\", \"ERRO\"]:\n    if nivel == \"ERRO\":\n        avisar(nivel)\nprint(avisar.call_count)",
  "choices": [
   "2",
   "1",
   "3",
   "0"
  ],
  "explanation": "Mock registra cada invocação. Só os dois itens ERRO alcançam a chamada avisar(nivel)."
 },
 {
  "title": "O café fica aberto?",
  "prompt": "Depois de sair do with por uma exceção, qual estado aparece?",
  "code": "from io import StringIO\narquivo = StringIO(\"café\")\ntry:\n    with arquivo:\n        raise ValueError(\"faltou açúcar\")\nexcept ValueError:\n    pass\nprint(arquivo.closed)",
  "choices": [
   "True",
   "False",
   "None",
   "ValueError"
  ],
  "explanation": "O gerenciador de contexto de StringIO fecha o objeto ao sair do with, inclusive quando ocorre uma exceção."
 },
 {
  "title": "Inventário particular",
  "prompt": "Quantos itens ficaram na mochila de B?",
  "code": "class Mochila:\n    def __init__(self):\n        self.itens = []\n\na, b = Mochila(), Mochila()\na.itens.append(\"moletom\")\nprint(len(b.itens))",
  "choices": [
   "0",
   "1",
   "2",
   "None"
  ],
  "explanation": "Cada chamada de __init__ cria uma nova lista e a armazena na instância criada."
 },
 {
  "title": "Sabotagem do clã",
  "prompt": "GM coloca um adesivo no mural de A. O que B vê?",
  "code": "class Perfil:\n    mural = []\n\na, b = Perfil(), Perfil()\na.mural.append(\"Java no frontend\")\nprint(len(b.mural))",
  "choices": [
   "1",
   "0",
   "2",
   "AttributeError"
  ],
  "explanation": "mural é um atributo de classe. Como as instâncias acessam o mesmo objeto lista, B vê o adesivo de A."
 },
 {
  "title": "Detector de tamanho",
  "prompt": "Que método responde à chamada de len()?",
  "code": "class Lote:\n    def __init__(self, eventos):\n        self.eventos = eventos\n\n    def __len__(self):\n        return len(self.eventos)\n\nprint(len(Lote([\"ok\", \"ok\"])))",
  "choices": [
   "__len__",
   "__iter__",
   "__repr__",
   "__call__"
  ],
  "explanation": "Para obter o tamanho, len() usa o método especial __len__ definido no tipo. Neste lote, ele devolve 2."
 },
 {
  "title": "Apelido sob demanda",
  "prompt": "Qual é o valor exibido pelo acesso à propriedade?",
  "code": "class Perfil:\n    def __init__(self, nome):\n        self.nome = nome\n\n    @property\n    def tag(self):\n        return self.nome.upper()\n\nprint(Perfil(\"gm\").tag)",
  "choices": [
   "GM",
   "gm",
   "tag",
   "None"
  ],
  "explanation": "@property faz o acesso a .tag executar o método. upper() devolve o nome convertido para maiúsculas."
 },
 {
  "title": "Ficha congelada",
  "prompt": "O que acontece quando o GM tenta trocar o nível de um registro congelado?",
  "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Ficha:\n    nivel: int\n\nf = Ficha(1)\nf.nivel = 2",
  "choices": [
   "A atribuição levanta FrozenInstanceError.",
   "O nível muda para 2.",
   "A atribuição cria outra ficha automaticamente.",
   "O nível passa a ser uma string."
  ],
  "explanation": "frozen=True instala uma proteção contra atribuições normais aos campos depois da inicialização."
 },
 {
  "title": "Crachás iguais",
  "prompt": "O que as duas comparações mostram, na ordem?",
  "code": "from dataclasses import dataclass\n\n@dataclass\nclass Cracha:\n    dono: str\n\na, b = Cracha(\"GM\"), Cracha(\"GM\")\nprint(a == b, a is b)",
  "choices": [
   "True False",
   "True True",
   "False True",
   "False False"
  ],
  "explanation": "O dataclass gera igualdade com base nos campos. Cada chamada do construtor cria uma instância distinta, então a identidade difere."
 },
 {
  "title": "Fábrica de perfis",
  "prompt": "Qual classe a fábrica cria quando é chamada pela subclasse?",
  "code": "class Perfil:\n    @classmethod\n    def criar(cls):\n        return cls()\n\nclass Analista(Perfil):\n    pass\n\nprint(type(Analista.criar()).__name__)",
  "choices": [
   "Analista",
   "Perfil",
   "classmethod",
   "type"
  ],
  "explanation": "Um método de classe recebe a classe usada na chamada. Aqui, cls é Analista e cls() constrói um Analista."
 },
 {
  "title": "Quem responde primeiro?",
  "prompt": "Qual implementação de nome() o Python encontra primeiro?",
  "code": "class Base:\n    def nome(self):\n        return \"base\"\n\nclass A(Base):\n    pass\n\nclass B(Base):\n    def nome(self):\n        return \"B\"\n\nclass C(A, B):\n    pass\n\nprint(C().nome())",
  "choices": [
   "B",
   "base",
   "A",
   "C"
  ],
  "explanation": "A ordem de resolução é C, A, B, Base e object. O primeiro método nome definido nessa ordem está em B."
 },
 {
  "title": "Objeto que atende",
  "prompt": "Após duas chamadas, qual valor aparece?",
  "code": "class Contador:\n    def __init__(self):\n        self.n = 0\n\n    def __call__(self):\n        self.n += 1\n        return self.n\n\ncontar = Contador()\ncontar()\nprint(contar())",
  "choices": [
   "2",
   "1",
   "0",
   "TypeError"
  ],
  "explanation": "__call__ permite chamar a instância como função. As duas chamadas modificam self.n na mesma instância."
 },
 {
  "title": "Duplicata no conjunto",
  "prompt": "Quantos identificadores distintos ficam no conjunto?",
  "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Chave:\n    id: int\n\nchaves = {Chave(7), Chave(7), Chave(8)}\nprint(len(chaves))",
  "choices": [
   "2",
   "1",
   "3",
   "TypeError"
  ],
  "explanation": "Com frozen=True e a igualdade padrão, o dataclass gera um hash baseado nos campos. Os dois objetos Chave(7) são equivalentes para o conjunto."
 },
 {
  "title": "Um passo de cada vez",
  "prompt": "Após consumir o primeiro item, o que ainda sai do iterador?",
  "code": "eventos = iter([\"início\", \"aviso\", \"fim\"])\nnext(eventos)\nprint(list(eventos))",
  "choices": [
   "['aviso', 'fim']",
   "['início', 'aviso', 'fim']",
   "['início']",
   "[]"
  ],
  "explanation": "next() avança o iterador uma posição. list() consome apenas os itens restantes."
 },
 {
  "title": "Cadê o segundo lote?",
  "prompt": "Qual é a segunda soma de pontos?",
  "code": "pontos = (n * 2 for n in range(4))\nsum(pontos)\nprint(sum(pontos))",
  "choices": [
   "0",
   "12",
   "6",
   "StopIteration"
  ],
  "explanation": "A primeira soma percorre todo o gerador. Na segunda passagem não há elementos e sum() devolve seu valor inicial, zero."
 },
 {
  "title": "Filtro preguiçoso",
  "prompt": "Quantos números precisaram ser visitados para produzir o primeiro par?",
  "code": "vistos = []\ndef pares():\n    for n in [1, 3, 4, 8]:\n        vistos.append(n)\n        if n % 2 == 0:\n            yield n\n\nnext(pares())\nprint(len(vistos))",
  "choices": [
   "3",
   "1",
   "2",
   "4"
  ],
  "explanation": "O gerador visita 1, 3 e 4. A execução pausa no primeiro yield, antes de visitar 8."
 },
 {
  "title": "Amostra do log",
  "prompt": "Quais índices aparecem nesta amostra?",
  "code": "from itertools import islice\nindices = iter(range(10))\nprint(list(islice(indices, 1, 7, 2)))",
  "choices": [
   "[1, 3, 5]",
   "[1, 3, 5, 7]",
   "[2, 4, 6]",
   "[1, 2, 3, 4, 5, 6]"
  ],
  "explanation": "islice começa no índice 1, avança de dois em dois e para antes do índice 7."
 },
 {
  "title": "Grupos que se separam",
  "prompt": "Quantos grupos consecutivos o relatório encontra?",
  "code": "from itertools import groupby\nniveis = [\"OK\", \"OK\", \"ERRO\", \"OK\"]\nprint(sum(1 for _, grupo in groupby(niveis)))",
  "choices": [
   "3",
   "2",
   "4",
   "1"
  ],
  "explanation": "groupby agrupa valores adjacentes. O último OK forma outro grupo porque ERRO interrompe a sequência."
 },
 {
  "title": "Duas trilhas, uma fila",
  "prompt": "Qual saída o gerador produz?",
  "code": "def trilha():\n    yield \"A\"\n    yield from (\"B\", \"C\")\n\nprint(\"\".join(trilha()))",
  "choices": [
   "ABC",
   "A('B', 'C')",
   "ACB",
   "AB"
  ],
  "explanation": "yield from entrega, em ordem, cada elemento do iterável recebido. join reúne A, B e C numa string."
 },
 {
  "title": "Cadê minha tarefa?",
  "prompt": "Qual valor aparece depois que a corrotina foi criada e antes de ela ser fechada?",
  "code": "visitas = []\nasync def registrar():\n    visitas.append(\"GM\")\n\ntarefa = registrar()\nprint(len(visitas))\ntarefa.close()",
  "choices": [
   "0",
   "1",
   "2",
   "RuntimeError"
  ],
  "explanation": "Chamar uma função async cria um objeto corrotina. O corpo começa a rodar quando a corrotina é aguardada ou agendada."
 },
 {
  "title": "Ordem de chegada",
  "prompt": "Qual lista gather devolve, mesmo que a segunda tarefa termine primeiro?",
  "code": "import asyncio\n\nasync def ler(nome, espera):\n    await asyncio.sleep(espera)\n    return nome\n\nasync def main():\n    busca = asyncio.gather(ler(\"A\", 0.01), ler(\"B\", 0))\n    print(await busca)\n\nasyncio.run(main())",
  "choices": [
   "['A', 'B']",
   "['B', 'A']",
   "['A']",
   "[]"
  ],
  "explanation": "asyncio.gather devolve os resultados na ordem dos argumentos. A ordem de término das corrotinas pode ser diferente."
 },
 {
  "title": "Uma chave, duas tarefas",
  "prompt": "Qual recurso coordena o acesso exclusivo destas duas corrotinas à mesma seção crítica?",
  "code": "import asyncio\n\ntrava = asyncio.Lock()\n\nasync def atualizar(estado):\n    async with trava:\n        saldo = estado[\"saldo\"]\n        await asyncio.sleep(0)\n        estado[\"saldo\"] = saldo + 1",
  "choices": [
   "O mesmo asyncio.Lock usado pelas duas tarefas.",
   "A chamada a asyncio.sleep(0).",
   "O fato de saldo ser inteiro.",
   "O nome atualizar."
  ],
  "explanation": "Enquanto uma tarefa segura a trava, a outra aguarda para entrar no bloco async with. A trava precisa ser compartilhada."
 },
 {
  "title": "Fila de plantão",
  "prompt": "De qual item o consumidor cuida primeiro?",
  "code": "from queue import Queue\nfila = Queue()\nfor item in [\"A\", \"B\", \"C\"]:\n    fila.put(item)\nprint(fila.get())",
  "choices": [
   "A",
   "B",
   "C",
   "O último item inserido pela thread atual."
  ],
  "explanation": "Queue segue a ordem de chegada. O primeiro put() colocou A na frente da fila."
 },
 {
  "title": "Log sem segredo",
  "prompt": "Qual valor o relatório exibe no lugar do token?",
  "code": "evento = {\"usuario\": \"GM\", \"token\": \"exemplo\"}\npublico = {\n    k: \"[oculto]\" if k == \"token\" else v\n    for k, v in evento.items()\n}\nprint(publico[\"token\"])",
  "choices": [
   "[oculto]",
   "exemplo",
   "GM",
   "None"
  ],
  "explanation": "A compreensão preserva as chaves e substitui o valor associado a token na cópia destinada ao relatório."
 },
 {
  "title": "A impressão digital",
  "prompt": "Quantos caracteres tem o resumo hexadecimal de SHA-256?",
  "code": "from hashlib import sha256\nresumo = sha256(b\"relatorio local\").hexdigest()\nprint(len(resumo))",
  "choices": [
   "64",
   "32",
   "128",
   "256"
  ],
  "explanation": "SHA-256 produz 256 bits, ou 32 bytes. Cada byte é representado por dois caracteres hexadecimais."
 },
 {
  "title": "A assinatura confere?",
  "prompt": "GM recebeu um arquivo e o SHA-256 de referência por um canal confiável. Qual comparação verifica se o conteúdo coincide com essa referência?",
  "code": "from hashlib import sha256\nconteudo = b\"relatorio de ontem\"\n# referencia guarda o SHA-256 hexadecimal esperado.",
  "choices": [
   "sha256(conteudo).hexdigest() == referencia",
   "len(conteudo) == len(referencia)",
   "conteudo.hex() == referencia",
   "sha256(referencia.encode()).hexdigest() == referencia"
  ],
  "explanation": "O resumo deve ser calculado sobre os bytes recebidos e comparado ao valor de referência. O canal confiável dá significado à comparação."
 },
 {
  "title": "Crachá com prazo",
  "prompt": "No exato instante de expiração, qual resultado a regra produz?",
  "code": "def vigente(agora, expira):\n    return agora < expira\n\nprint(vigente(120, 120))",
  "choices": [
   "False",
   "True",
   "None",
   "120"
  ],
  "explanation": "A comparação é estrita. Quando agora e expira são iguais, o intervalo de validade já terminou."
 },
 {
  "title": "Comparação de etiquetas",
  "prompt": "Qual função foi projetada para comparar duas etiquetas de autenticação de mesmo tipo reduzindo vazamentos por tempo de comparação?",
  "code": "import hmac\nrecebida = b\"exemplo-a\"\nesperada = b\"exemplo-b\"",
  "choices": [
   "hmac.compare_digest(recebida, esperada)",
   "len(recebida) == len(esperada)",
   "recebida.startswith(esperada[:1])",
   "set(recebida) == set(esperada)"
  ],
  "explanation": "compare_digest foi projetada para evitar atalhos de comparação baseados no conteúdo. Aqui ela recebe duas sequências de bytes."
 },
 {
  "title": "Sorteio de fichas",
  "prompt": "Qual expressão cria um token imprevisível de 16 bytes e o devolve em hexadecimal?",
  "code": "import secrets\n# O laboratório usa tokens fictícios para esta questão.",
  "choices": [
   "secrets.token_hex(16)",
   "hex(16)",
   "str(16) * 16",
   "secrets.choice('a') * 32"
  ],
  "explanation": "token_hex(16) sorteia 16 bytes usando a fonte de aleatoriedade do sistema e os representa com 32 dígitos hexadecimais."
 },
 {
  "title": "Entrada com RG",
  "prompt": "Qual das quatro entradas faz a função devolver True?",
  "code": "import re\n\ndef valido(tag):\n    return re.fullmatch(r\"GM-[0-9]{3}\", tag) is not None",
  "choices": [
   "GM-007",
   "GM-77",
   "xGM-007",
   "GM-007!"
  ],
  "explanation": "fullmatch exige a correspondência da string inteira. O padrão pede o prefixo GM- e três algarismos de 0 a 9."
 },
 {
  "title": "Configuração desconfiada",
  "prompt": "O código exige um booleano real. O que acontece ao ler a configuração abaixo?",
  "code": "import json\nconfig = json.loads('{\"debug\": \"false\"}')\nprint(isinstance(config[\"debug\"], bool))",
  "choices": [
   "False",
   "True",
   "None",
   "JSONDecodeError"
  ],
  "explanation": "As aspas tornam \"false\" uma string JSON. O literal JSON false, sem aspas, seria convertido em False do Python."
 },
 {
  "title": "Contagem por origem",
  "prompt": "Qual estação acumulou mais avisos neste lote local?",
  "code": "from collections import Counter\nlote = [(\"A\", \"OK\"), (\"B\", \"AVISO\"),\n        (\"A\", \"AVISO\"), (\"B\", \"AVISO\")]\nc = Counter(pc for pc, nivel in lote if nivel == \"AVISO\")\nprint(c.most_common(1)[0][0])",
  "choices": [
   "B",
   "A",
   "AVISO",
   "OK"
  ],
  "explanation": "O filtro descarta o único OK. B sobra com dois avisos e A com um. most_common(1) seleciona B."
 },
 {
  "title": "Cópia para auditoria",
  "prompt": "Qual operação preserva o original quando o GM vai remover nomes de listas aninhadas na cópia?",
  "code": "import copy\noriginal = {\"nomes\": [\"GM\", \"Lia\"]}\n# Depois de copiar, o GM chamará copia[\"nomes\"].clear().",
  "choices": [
   "copia = copy.deepcopy(original)",
   "copia = original.copy()",
   "copia = dict(original)",
   "copia = original"
  ],
  "explanation": "deepcopy copia também a lista interna neste exemplo. As duas cópias rasas ainda compartilhariam a lista nomes com o original."
 },
 {
  "title": "Hora de juntar os fusos",
  "prompt": "Após normalizar para UTC, qual é a hora do evento?",
  "code": "from datetime import datetime, timezone\ntexto = \"2026-01-15T23:30:00-03:00\"\nevento = datetime.fromisoformat(texto)\nprint(evento.astimezone(timezone.utc).strftime(\"%d/%m %H:%M\"))",
  "choices": [
   "16/01 02:30",
   "15/01 20:30",
   "15/01 23:30",
   "16/01 23:30"
  ],
  "explanation": "Para converter de UTC−03:00 para UTC, some três horas. A conversão atravessa a meia-noite."
 },
 {
  "title": "Reentrega de eventos",
  "prompt": "O mesmo identificador pode chegar duas vezes. Quantos pontos entram no total?",
  "code": "vistos = set()\ntotal = 0\nfor chave, valor in [(\"a\", 2), (\"a\", 2), (\"b\", 3)]:\n    if chave in vistos:\n        continue\n    vistos.add(chave)\n    total += valor\nprint(total)",
  "choices": [
   "5",
   "7",
   "3",
   "4"
  ],
  "explanation": "O conjunto impede que a segunda ocorrência de a seja contabilizada. Restam 2 pontos de a e 3 de b."
 },
 {
  "title": "Dados fora do esquema",
  "prompt": "Qual registro passa pela validação que exige um inteiro positivo, excluindo booleanos?",
  "code": "def aceito(valor):\n    return type(valor) is int and valor > 0",
  "choices": [
   "3",
   "True",
   "0",
   "'3'"
  ],
  "explanation": "O teste de tipo exato rejeita True, apesar de bool ser subclasse de int. A comparação também exclui zero."
 },
 {
  "title": "Janela deslizante",
  "prompt": "Depois do quarto evento, quais valores a janela preserva?",
  "code": "from collections import deque\njanela = deque(maxlen=3)\nfor atraso in [10, 20, 1, 4]:\n    janela.append(atraso)\nprint(list(janela))",
  "choices": [
   "[20, 1, 4]",
   "[10, 20, 1]",
   "[10, 20, 1, 4]",
   "[1, 4, 10]"
  ],
  "explanation": "Com maxlen=3, adicionar um item à direita de uma deque cheia descarta o item mais antigo à esquerda."
 },
 {
  "title": "Virada do relatório",
  "prompt": "Qual marcador vem primeiro ao ordenar só pela prioridade?",
  "code": "itens = [(\"B\", 2), (\"C\", 1), (\"A\", 1)]\nordenados = sorted(itens, key=lambda item: item[1])\nprint(ordenados[0][0])",
  "choices": [
   "C",
   "A",
   "B",
   "1"
  ],
  "explanation": "A prioridade 1 vem primeiro. A ordenação é estável, então C continua antes de A no empate."
 },
 {
  "title": "Nova tentativa",
  "prompt": "Após esta simulação de releitura, quantas tentativas foram feitas?",
  "code": "respostas = iter([None, None, \"ok\", \"ok\"])\nfor tentativa in range(1, 5):\n    if next(respostas) is not None:\n        break\nprint(tentativa)",
  "choices": [
   "3",
   "2",
   "4",
   "1"
  ],
  "explanation": "As duas primeiras tentativas recebem None. A terceira recebe ok e o break encerra o laço antes da quarta."
 },
 {
  "title": "O preço do energético",
  "prompt": "Que valor decimal o caixa do GM exibe?",
  "code": "from decimal import Decimal\npreco = Decimal(\"2.35\")\ndesconto = Decimal(\"0.05\")\nprint((preco - desconto) * 3)",
  "choices": [
   "6.90",
   "7.00",
   "6.8999999999999995",
   "6.85"
  ],
  "explanation": "Decimal criado a partir dessas strings decimais representa os centavos exatamente. São três unidades a 2,30."
 },
 {
  "title": "Ordem no cache",
  "prompt": "Quantas vezes a leitura real é executada com apenas uma vaga no cache?",
  "code": "from functools import lru_cache\nleituras = []\n\n@lru_cache(maxsize=1)\ndef ler(chave):\n    leituras.append(chave)\n    return chave\n\nfor chave in [\"A\", \"A\", \"B\", \"A\"]:\n    ler(chave)\nprint(len(leituras))",
  "choices": [
   "3",
   "2",
   "1",
   "4"
  ],
  "explanation": "O segundo A usa o cache. B ocupa a única vaga e expulsa A. O último A precisa executar ler novamente."
 },
 {
  "title": "Dois lotes em ordem",
  "prompt": "Os lotes já chegam ordenados. Qual é o terceiro valor na saída combinada?",
  "code": "from heapq import merge\nlote_a = [1, 4, 8]\nlote_b = [2, 3, 9]\nfila = merge(lote_a, lote_b)\nprint([next(fila) for _ in range(3)][-1])",
  "choices": [
   "3",
   "4",
   "2",
   "8"
  ],
  "explanation": "merge intercala sequências já ordenadas. Os três primeiros itens são 1, 2 e 3, e o índice -1 pega o último deles."
 },
 {
  "title": "O laudo do Predador",
  "prompt": "O relatório só conta erros válidos com ID ainda não visto. Quantos entram no laudo final?",
  "code": "import json\nlinhas = ['{\"id\":1,\"nivel\":\"ERRO\"}', 'ops',\n          '{\"id\":1,\"nivel\":\"ERRO\"}', '{\"id\":2,\"nivel\":\"OK\"}',\n          '{\"id\":3,\"nivel\":\"ERRO\"}']\nids = set()\nfor linha in linhas:\n    try:\n        evento = json.loads(linha)\n    except json.JSONDecodeError:\n        continue\n    if evento[\"nivel\"] == \"ERRO\":\n        ids.add(evento[\"id\"])\nprint(len(ids))",
  "choices": [
   "2",
   "3",
   "4",
   "1"
  ],
  "explanation": "A linha inválida é descartada, o registro OK fica de fora e o ID 1 conta uma vez só. O laudo fica com os IDs 1 e 3. Pode fechar a lata, GM."
 }
];
