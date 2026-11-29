import type { Aula, Visual } from '@/lib/formation/schema'

// Resolver uma inequação. Duas caixas e 3 kg pesam menos que 11 kg: a
// balança pende para a direita. O aluno tira 3 kg de cada prato e ela
// continua pendendo para o mesmo lado; parte os dois pratos em 2 e fica
// 1 caixa contra 4 kg: x < 4. O momento-chave é a balança que não volta
// ao equilíbrio: a mesma conta dos dois lados mantém o sinal. Depois, o
// hábito da unidade: conferir com um número de dentro e um de fora, na
// reta. Por fim, x dos dois lados (3x + 2 > x + 10), um resultado negativo
// que não inverte nada (x + 5 < 2 dá x < −3) e um caderno.

const balanca = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'balanca', estado, esboco })
const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })

const INEQ = { inequacao: true, mostraEquacao: true }
/** 2x + 3 < 11: a direita pesa mais. */
const COMECO = { esquerda: { x: 2, n: 3 }, direita: { n: 11 }, inclina: 'direita', ...INEQ }

/** 3x + 2 > x + 10: a esquerda pesa mais. */
const DOIS_LADOS = { esquerda: { x: 3, n: 2 }, direita: { x: 1, n: 10 }, inclina: 'esquerda', ...INEQ }

const RETA_8 = { de: 0, ate: 8, passo: 1, marcas: [0, 8] }
const NEG = { de: -6, ate: 2, passo: 1, sinais: true, marcas: [-6, 0, 2] }

export const aula: Aula = {
  id: 'AF.U5.A2',
  titulo: 'Resolver uma inequação',
  objetivo: 'Resolver inequações do 1º grau somando, tirando ou dividindo por um número positivo dos dois lados, inclusive com x dos dois lados, e conferir a resposta com um número de dentro e um de fora do pedaço.',
  modelo: 'balanca',
  esboco: 'Abre com a balança inclinada: 2 caixas e 3 kg pesam menos que 11 kg. O aluno tira 3 kg de cada prato e a balança continua pendendo para a direita; parte os pratos em 2 e sobra x < 4. Momento-chave: a balança não volta ao equilíbrio, continua inclinada para o mesmo lado. Depois o aluno confere na reta, com um número de dentro e um de fora. O passo a passo resolve 3x + 2 > x + 10, e a aposta mostra que um resultado negativo não inverte o sinal.',
  vega: 'Ideia central: resolver uma inequação é como resolver uma equação. Somar ou tirar o mesmo número dos dois lados, ou dividir os dois por um mesmo número positivo, não muda qual lado é o maior: a balança continua inclinada para o mesmo lado. A resposta é um pedaço (x < 4), e confere-se com um número de dentro (3: 9 < 11) e um de fora (5: 13 < 11 é falso). Fica para a próxima aula o que acontece ao multiplicar ou dividir por um negativo. Erros esperados: responder x = 4; fazer a conta só de um lado; somar em vez de tirar (2x < 14); inverter o sinal porque a resposta deu negativa (x + 5 < 2 vira x > −3). Guie com "A balança voltou a ficar reta?", "Teste o 3 e o 5 na conta de cima", "Você multiplicou ou dividiu por um negativo?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Duas caixas iguais e mais 3 kg pesam **menos** que 11 kg. Quanto pode pesar cada caixa?',
      fala: 'Duas caixas iguais e mais três quilos pesam menos que onze quilos. Quanto pode pesar cada caixa?',
      visual: balanca(COMECO, 'A balança pendendo para a direita: 2 caixas e 3 pesos em cima, 11 pesos embaixo. Embaixo, 2x + 3 < 11, com o < em azul.'),
      esboco: 'A balança da unidade 15 de volta. A pergunta é "quanto pode": a resposta vai ser um pedaço da reta.',
    },
    {
      tipo: 'mexa',
      texto: 'Tire o mesmo peso dos dois pratos. A balança fica reta?',
      fala: 'Tire o mesmo peso dos dois pratos. A balança fica reta?',
      visual: balanca({ ...COMECO, tirar: true }, 'A mesma balança, com os pesos tocáveis.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Tire 3 pesos de cada prato.',
        sucesso: { esquerda: { x: 2 }, direita: { n: 8 } },
        mostre: 'Sobra 2x < 8, ainda inclinada para a direita.',
      },
      descoberta: 'Tirar o mesmo dos dois lados não muda o lado que desce: 2x + 3 < 11 vira 2x < 8.',
      esboco: 'Tirando só de um lado, a balança pode virar ou ficar reta, e a frase avisa. Tirando o mesmo do outro, ela volta a pender para a direita.',
    },
    {
      tipo: 'mexa',
      texto: 'Agora parta cada prato em 2 grupos iguais e fique com um.',
      fala: 'Agora parta cada prato em dois grupos iguais e fique com um.',
      visual: balanca({ esquerda: { x: 2 }, direita: { n: 8 }, inclina: 'direita', ...INEQ, dividir: 2 }, 'Os pratos partidos em 2 grupos: uma caixa em cada grupo da esquerda, 4 pesos em cada grupo da direita.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque num dos grupos com a borda tracejada.',
        sucesso: { dividido: true },
        mostre: 'Fica 1 caixa contra 4 pesos, ainda inclinada: x < 4.',
      },
      descoberta: 'Dividir os dois lados por 2 não muda o lado que desce: 2x < 8 vira x < 4.',
      esboco: 'Momento-chave: a balança continua inclinada para o mesmo lado até o fim. Cada caixa pesa menos que 4 kg.',
    },
    {
      tipo: 'mexa',
      texto: 'Sobrou ${x < 4}$. Confira na conta do começo, ${2x + 3 < 11}$: um número de dentro e um de fora.',
      fala: 'Sobrou x menor que quatro. Confira na conta do começo, dois x mais três menor que onze: um número de dentro e um de fora.',
      visual: reta({ ...RETA_8, condicao: '2x + 3 < 11' }, 'A reta de 0 a 8 com a condição 2x + 3 < 11.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Teste 3 números, entre eles o 4.',
        sucesso: { testados: 3, testar: [4] },
        mostre: 'O 3 dá 9 < 11 ✓; o 5 dá 13 < 11 ✗; o 4 empata: x < 4.',
      },
      descoberta: 'Os números menores que 4 servem à conta do começo, e os outros não. A resposta confere.',
      esboco: 'O hábito da unidade. A conta aparece embaixo (2 · 3 + 3 = 9, 9 < 11 ✓). No fim, a faixa de x < 4.',
    },
    {
      tipo: 'anote',
      titulo: 'Resolver uma inequação',
      definicao: 'Somar ou tirar o mesmo número dos dois lados, ou dividir os dois por um mesmo número **positivo**, mantém o sinal.',
      exemplo: { tex: '2x + 3 < 11 \\;\\to\\; 2x < 8 \\;\\to\\; x < 4', fala: 'dois x mais três menor que onze; dois x menor que oito; x menor que quatro' },
      alerta: 'Confira com um número de **dentro** e um de **fora**: o 3 dá 9 < 11, e o 5 dá 13 < 11, que é falso.',
      esboco: 'Na página: a balança inclinada, as três linhas da conta e a reta com a bolinha vazia no 4.',
    },
    {
      tipo: 'passo',
      problema: 'Agora há caixas nos dois pratos: ${3x + 2 > x + 10}$. Resolva.',
      fala: 'Agora há caixas nos dois pratos: três x mais dois maior que x mais dez. Resolva.',
      visual: balanca(DOIS_LADOS, 'A balança pendendo para a esquerda: 3 caixas e 2 pesos contra 1 caixa e 10 pesos. Embaixo, 3x + 2 > x + 10.'),
      passos: [
        {
          pergunta: 'Primeiro, tire uma caixa de cada prato. Como fica?',
          fala: 'Primeiro, tire uma caixa de cada prato. Como fica?',
          opcoes: [
            {
              texto: '$2x + 2 > 10$',
              certa: true,
              explica: 'Isso. Uma caixa a menos de cada lado: a balança continua pendendo para a esquerda.',
              fala: 'Isso. Uma caixa a menos de cada lado: a balança continua pendendo para a esquerda.',
              mostra: balanca({ esquerda: { x: 2, n: 2 }, direita: { n: 10 }, riscadas: { esquerda: { x: 1 }, direita: { x: 1 } }, inclina: 'esquerda', ...INEQ }, 'Uma caixa riscada em cada prato. Embaixo, 2x + 2 > 10.'),
            },
            {
              texto: '$2x + 2 > x + 10$',
              erro: 'opera-so-de-um-lado',
              explica: 'A caixa saiu só da esquerda. Tire a mesma caixa do outro prato também.',
              fala: 'A caixa saiu só da esquerda. Tire a mesma caixa do outro prato também.',
            },
          ],
          linha: { tex: '2x + 2 > 10', fala: 'dois x mais dois maior que dez' },
        },
        {
          pergunta: 'Agora tire 2 kg de cada prato.',
          fala: 'Agora tire dois quilos de cada prato.',
          opcoes: [
            {
              texto: '$2x > 12$',
              erro: 'desfaz-com-a-mesma-operacao',
              explica: 'Isso seria pôr 2 kg. Tirando 2 dos dois lados: ${10 - 2 = 8}$.',
              fala: 'Isso seria pôr dois quilos. Tirando dois dos dois lados: dez menos dois, oito.',
            },
            {
              texto: '$2x > 8$',
              certa: true,
              explica: 'Isso. A esquerda ainda pesa mais: ${2x > 8}$.',
              fala: 'Isso. A esquerda ainda pesa mais: dois x maior que oito.',
              mostra: balanca({ esquerda: { x: 2 }, direita: { n: 8 }, inclina: 'esquerda', ...INEQ }, '2 caixas contra 8 pesos, pendendo para a esquerda.'),
            },
          ],
          linha: { tex: '2x > 8', fala: 'dois x maior que oito' },
        },
        {
          pergunta: 'Divida os dois lados por 2. Qual é a resposta?',
          fala: 'Divida os dois lados por dois. Qual é a resposta?',
          opcoes: [
            {
              texto: '$x = 4$',
              erro: 'inequacao-como-equacao',
              explica: 'Com 4, a balança fica reta. Ela pende para a esquerda: todo número maior que 4.',
              fala: 'Com quatro, a balança fica reta. Ela pende para a esquerda: todo número maior que quatro.',
            },
            {
              texto: '$x > 4$',
              certa: true,
              explica: 'Isso. Confere: o 5 dá ${17 > 15}$, e o 3 dá ${11 > 13}$, falso.',
              fala: 'Isso. Confere: o cinco dá dezessete maior que quinze, e o três dá onze maior que treze, falso.',
              mostra: reta({ ...RETA_8, condicao: '3x + 2 > x + 10', testados: [3, 5], solucao: true }, 'A reta com o 3 rosa e o 5 verde, e a faixa do 4 em diante. Embaixo, a conta do 5.'),
            },
          ],
          linha: { tex: 'x > 4', fala: 'x maior que quatro' },
        },
      ],
      esboco: 'Os mesmos passos da equação com x dos dois lados, mas a balança nunca fica reta. O último passo confere na reta.',
    },
    {
      tipo: 'aposta',
      pergunta: '${x + 5 < 2}$: tirando 5 dos dois lados, sobra ${x < -3}$. O sinal tem de virar por causa do −3?',
      fala: 'x mais cinco menor que dois: tirando cinco dos dois lados, sobra x menor que menos três. O sinal tem de virar por causa do menos três?',
      visual: reta({ ...NEG, condicao: 'x + 5 < 2' }, 'A reta de −6 a 2, com a condição x + 5 < 2.'),
      opcoes: [
        {
          texto: 'Vira: fica ${x > -3}$',
          erro: 'inverte-sem-negativo',
          explica: 'Teste o 0, que é maior que −3: ${0 + 5 = 5}$, e ${5 < 2}$ é falso. Não vira.',
          fala: 'Teste o zero, que é maior que menos três: zero mais cinco, cinco, e cinco menor que dois é falso. Não vira.',
          mostra: reta({ ...NEG, condicao: 'x + 5 < 2', testados: [0], solucao: true }, 'O 0 testado, rosa: 5 < 2 ✗. A faixa fica à esquerda do −3.'),
        },
        {
          texto: 'Não: só tirei 5 dos dois lados',
          certa: true,
          explica: 'Isso. Tirar um número não muda o sinal, mesmo que a resposta seja negativa. O −4 dá ${1 < 2}$.',
          fala: 'Isso. Tirar um número não muda o sinal, mesmo que a resposta seja negativa. O menos quatro dá um menor que dois.',
          mostra: reta({ ...NEG, condicao: 'x + 5 < 2', testados: [-4], solucao: true }, 'O −4 testado, verde: 1 < 2 ✓. A faixa do −3 para a esquerda.'),
        },
      ],
      esboco: 'Um negativo na resposta não é motivo para mexer no sinal. O teste na reta decide.',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: resolva ${5x - 4 \\ge 2x + 11}$ e confira. Qual é o **menor** número que serve?',
      fala: 'No papel: resolva cinco x menos quatro maior ou igual a dois x mais onze, e confira. Qual é o menor número que serve?',
      resposta: 5,
      resolucao: [
        { tex: '3x - 4 \\ge 11', fala: 'tirando dois x dos dois lados: três x menos quatro maior ou igual a onze' },
        { tex: '3x \\ge 15', fala: 'somando quatro: três x maior ou igual a quinze' },
        { tex: 'x \\ge 5', fala: 'dividindo por três: x maior ou igual a cinco' },
        { tex: 'x = 5:\\; 21 \\ge 21 \\;\\checkmark', fala: 'com cinco: vinte e um maior ou igual a vinte e um, confere' },
      ],
      esboco: 'Com ≥, a borda entra: o menor número que serve é o próprio 5. A conferência mostra o empate, que vale.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-resolver-n1', 'inequacoes-resolver-n2', 'inequacoes-resolver-n3'],
      esboco: 'Nível 1: a solução de ax + b < c, com a balança. Nível 2: o menor ou o maior inteiro com x dos dois lados, e a borda às vezes negativa. Nível 3: com parênteses, sem apoio.',
    },
    {
      tipo: 'fecho',
      texto: 'Cada caixa pesa **menos de 4 kg**. A seguir: o que acontece quando se divide por um número negativo.',
      fala: 'Cada caixa pesa menos de quatro quilos. A seguir: o que acontece quando se divide por um número negativo.',
      visual: reta({ ...RETA_8, intervalos: [{ de: 0, ate: 4 }], comparacao: 'x < 4' }, 'A faixa do 0 ao 4, com a bolinha vazia no 4: uma caixa pesa mais que 0 e menos que 4 kg.'),
      esboco: 'Responde ao gancho e aponta para o único passo que muda o sinal.',
    },
  ],
}
