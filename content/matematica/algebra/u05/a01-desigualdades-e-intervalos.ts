import type { Aula, Visual } from '@/lib/formation/schema'

// Desigualdades e intervalos. "Pense num número maior que 3": quantos
// números servem? O aluno testa números na reta e os que servem ficam
// verdes. O momento-chave é o fim do Mexa "testar": aparece o pedaço
// inteiro, do 3 para a direita, com a bolinha do 3 vazia e a seta. Depois,
// o 3,5 também serve (a faixa é cheia, não só inteiros), x ≥ 3 enche a
// bolinha, e um pedaço entre dois números, 2 < x ≤ 5, com as duas pontas
// testadas. Por fim, ler um desenho e escrever a inequação, e contar os
// inteiros de um pedaço no caderno.

const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })

const BASE = { de: 0, ate: 8, passo: 1, marcas: [0, 8] }
const MAIOR_3 = reta({ ...BASE, intervalos: ['x > 3'], comparacao: 'x > 3' }, 'A faixa âmbar do 3 em diante: bolinha vazia no 3, seta depois do 8. Embaixo, x > 3.')
const MAIOR_IGUAL_3 = reta({ ...BASE, intervalos: [{ de: 3, inclui: true }], comparacao: 'x ≥ 3' }, 'A mesma faixa, agora com a bolinha do 3 cheia. Embaixo, x ≥ 3.')

const NEG = { de: -3, ate: 5, passo: 1, sinais: true, marcas: [-3, 0, 5] }
const DE_MENOS_1_A_4 = reta({ ...NEG, intervalos: ['−1 ≤ x < 4'], comparacao: '−1 ≤ x < 4' }, 'A faixa entre −1 e 4: bolinha cheia no −1, vazia no 4. Embaixo, −1 ≤ x < 4.')

const ATE_1 = { de: -4, ate: 4, passo: 1, sinais: true, marcas: [-4, 0, 4], intervalos: [{ ate: 1, inclui: [false, true] }] }

export const aula: Aula = {
  id: 'AF.U5.A1',
  titulo: 'Desigualdades e intervalos',
  objetivo: 'Ler e escrever desigualdades como x > 3, x ≥ 3 e 2 < x ≤ 5, mostrar as soluções como um pedaço da reta (bolinha vazia, bolinha cheia e seta) e saber que os números entre os inteiros também servem.',
  modelo: 'reta',
  esboco: 'Abre com "pense num número maior que 3". O aluno testa números na reta: os que servem ficam verdes, os outros rosa, e o 3 dá empate. Momento-chave: no fim do Mexa aparece o pedaço inteiro, com a bolinha vazia e a seta. A aposta do 3,5 mostra que a faixa é cheia. Depois, x ≥ 3 enche a bolinha, o pedaço 2 < x ≤ 5 tem as duas pontas testadas, e o aluno lê um desenho e escreve a inequação.',
  vega: 'Ideia central: uma desigualdade como x > 3 não tem uma resposta só; as soluções formam um pedaço da reta. Bolinha vazia: a ponta não entra (< e >). Bolinha cheia: entra (≤ e ≥). A seta: o pedaço segue sem fim. Entre dois números (2 < x ≤ 5), cada ponta tem a sua bolinha. Os números que não são inteiros também servem (3,5 > 3). Erros esperados: dar um número só (4); achar que só inteiros servem; confundir a bolinha vazia com a cheia; virar a seta para o lado errado. Guie com "Teste o 3: dá empate ou passa?", "E o 3,5?", "O tracinho embaixo do sinal diz o quê?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Pense num número **maior que 3**. Quantos números você poderia ter pensado?',
      fala: 'Pense num número maior que três. Quantos números você poderia ter pensado?',
      visual: reta({ ...BASE, comparacao: 'x > 3' }, 'A reta de 0 a 8, vazia. Embaixo, x > 3.'),
      esboco: 'Uma pergunta que não tem uma resposta só. O aluno logo pensa em 4, mas 5 e 100 também servem.',
    },
    {
      tipo: 'mexa',
      texto: 'Ponha números na condição ${x > 3}$. Os que servem ficam verdes.',
      fala: 'Ponha números na condição x maior que três. Os que servem ficam verdes.',
      visual: reta({ ...BASE, condicao: 'x > 3' }, 'A reta de 0 a 8 com a condição x > 3. Nenhum número testado.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 4 números da reta. Teste também o 3.',
        sucesso: { testados: 4, testar: [3] },
        mostre: 'Do 3 para a direita, sem o 3: x > 3.',
      },
      descoberta: 'Os números que servem formam um pedaço da reta, do 3 para a direita. O 3 não entra: 3 > 3 é falso.',
      esboco: 'Momento-chave. Cada toque põe um número: verde com ✓ ou rosa com ✗, e a comparação embaixo (5 > 3 ✓; 3 > 3 ✗, "3 é igual a 3: não é maior."). No fim, a faixa inteira aparece.',
    },
    {
      tipo: 'aposta',
      pergunta: 'E o **3,5**? Ele serve a ${x > 3}$?',
      fala: 'E o três e meio? Ele serve a x maior que três?',
      visual: reta({ ...BASE, condicao: 'x > 3', testados: [1, 3, 5, 7], solucao: true }, 'Os testes do Mexa, com a faixa do 3 em diante.'),
      opcoes: [
        {
          texto: 'Não: só os inteiros servem',
          erro: 'inequacao-so-inteiros',
          explica: '${3{,}5 > 3}$ é verdade. E 3,1 e 3,01 também. Entre dois números que servem há sempre outro.',
          fala: 'Três e meio é maior que três: é verdade. E três vírgula um, e três vírgula zero um também. Entre dois números que servem há sempre outro.',
          mostra: reta({ ...BASE, condicao: 'x > 3', testados: [3.5], solucao: true }, 'O 3,5 testado, verde, dentro da faixa. Embaixo, 3,5 > 3 ✓.'),
        },
        {
          texto: 'Sim: 3,5 é maior que 3',
          certa: true,
          explica: 'Isso. Todo número depois do 3 serve. Por isso o pedaço é uma faixa cheia, sem buracos.',
          fala: 'Isso. Todo número depois do três serve. Por isso o pedaço é uma faixa cheia, sem buracos.',
          mostra: reta({ ...BASE, condicao: 'x > 3', testados: [3.5], solucao: true }, 'O 3,5 testado, verde, dentro da faixa. Embaixo, 3,5 > 3 ✓.'),
        },
      ],
      esboco: 'A faixa não é uma fila de pontos. O 3,5 cai no meio da faixa, verde.',
    },
    {
      tipo: 'ideia',
      texto: '${x > 3}$ é um **pedaço da reta**. A bolinha **vazia** diz que o 3 fica de fora. A **seta** diz que o pedaço não tem fim.',
      fala: 'x maior que três é um pedaço da reta. A bolinha vazia diz que o três fica de fora. A seta diz que o pedaço não tem fim.',
      visual: MAIOR_3,
      esboco: 'Só a faixa, sem os testes: a bolinha vazia e a seta, as duas peças do desenho.',
    },
    {
      tipo: 'aposta',
      pergunta: 'E ${x \\ge 3}$, maior **ou igual** a 3? O que muda no desenho?',
      fala: 'E x maior ou igual a três? O que muda no desenho?',
      visual: MAIOR_3,
      opcoes: [
        {
          texto: 'Nada: é o mesmo pedaço',
          erro: 'troca-estrito-e-com-igual',
          explica: 'Agora o 3 serve: ${3 \\ge 3}$ é verdade, porque 3 é igual a 3. A bolinha do 3 fica cheia.',
          fala: 'Agora o três serve: três maior ou igual a três é verdade, porque três é igual a três. A bolinha do três fica cheia.',
          mostra: MAIOR_IGUAL_3,
        },
        {
          texto: 'A bolinha do 3 fica cheia',
          certa: true,
          explica: 'Isso. O tracinho embaixo do sinal é o "ou igual": o 3 entra, e a bolinha enche.',
          fala: 'Isso. O tracinho embaixo do sinal é o ou igual: o três entra, e a bolinha enche.',
          mostra: MAIOR_IGUAL_3,
        },
        {
          texto: 'A seta vira para a esquerda',
          erro: 'inequacao-sentido-trocado',
          explica: 'Os números continuam maiores que 3, à direita. Só o 3 passa a entrar: bolinha cheia.',
          fala: 'Os números continuam maiores que três, à direita. Só o três passa a entrar: bolinha cheia.',
          mostra: MAIOR_IGUAL_3,
        },
      ],
      esboco: 'A bolinha enche na frente do aluno: a única diferença entre > e ≥ é a ponta.',
    },
    {
      tipo: 'anote',
      titulo: 'Desigualdades na reta',
      definicao: 'As soluções de uma desigualdade formam um **pedaço da reta**. Bolinha **vazia**: a ponta não entra (< ou >). **Cheia**: entra (≤ ou ≥).',
      exemplo: { tex: 'x > 3 \\qquad x \\ge 3 \\qquad 2 < x \\le 5', fala: 'x maior que três; x maior ou igual a três; x maior que dois e menor ou igual a cinco' },
      alerta: '${x > 3}$ não é só 4, 5 e 6: o 3,5 e o 3,01 também servem.',
      esboco: 'Na página: as três desigualdades, cada uma com a sua reta (bolinha vazia e seta; bolinha cheia e seta; vazia no 2 e cheia no 5).',
    },
    {
      tipo: 'mexa',
      texto: 'Um pedaço também pode ter duas pontas: ${2 < x \\le 5}$. Teste as duas.',
      fala: 'Um pedaço também pode ter duas pontas: x maior que dois e menor ou igual a cinco. Teste as duas.',
      visual: reta({ ...BASE, condicao: '2 < x ≤ 5' }, 'A reta de 0 a 8 com a condição 2 < x ≤ 5.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 4 números. Teste também o 2 e o 5.',
        sucesso: { testados: 4, testar: [2, 5] },
        mostre: 'Do 2 ao 5: o 2 fica de fora, o 5 entra.',
      },
      descoberta: 'Em 2 < x ≤ 5, o 2 não serve (2 < 2 é falso) e o 5 serve (5 ≤ 5). O pedaço tem a bolinha vazia no 2 e cheia no 5.',
      esboco: 'A conta embaixo lê as duas comparações juntas: 2 < 5 ≤ 5 ✓; 2 < 2 ≤ 5 ✗. No fim, a faixa do 2 ao 5.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Em ${-1 \\le x < 4}$, quais pontas entram?',
      fala: 'Em menos um menor ou igual a x, menor que quatro, quais pontas entram?',
      visual: reta({ ...NEG, comparacao: '−1 ≤ x < 4' }, 'A reta de −3 a 5, vazia. Embaixo, −1 ≤ x < 4.'),
      opcoes: [
        {
          texto: 'As duas',
          erro: 'troca-estrito-e-com-igual',
          explica: 'O 4 não entra: ${4 < 4}$ é falso. Só o −1 entra, pelo ≤.',
          fala: 'O quatro não entra: quatro menor que quatro é falso. Só o menos um entra, pelo menor ou igual.',
          mostra: DE_MENOS_1_A_4,
        },
        {
          texto: 'Só o −1',
          certa: true,
          explica: 'Isso. O ≤ põe o −1 para dentro; o < deixa o 4 de fora.',
          fala: 'Isso. O menor ou igual põe o menos um para dentro; o menor deixa o quatro de fora.',
          mostra: DE_MENOS_1_A_4,
        },
        {
          texto: 'Só o 4',
          erro: 'troca-estrito-e-com-igual',
          explica: 'É o contrário: o ≤ fica do lado do −1, e o < fica do lado do 4.',
          fala: 'É o contrário: o menor ou igual fica do lado do menos um, e o menor fica do lado do quatro.',
          mostra: DE_MENOS_1_A_4,
        },
      ],
      esboco: 'Cada sinal cuida da ponta que está do lado dele. A reta tem negativos, em azul.',
    },
    {
      tipo: 'passo',
      problema: 'Escreva a desigualdade deste pedaço da reta.',
      fala: 'Escreva a desigualdade deste pedaço da reta.',
      visual: reta(ATE_1, 'A faixa do 1 para a esquerda: bolinha cheia no 1, seta depois do −4.'),
      passos: [
        {
          pergunta: 'A faixa vai do 1 para a esquerda. Os números que servem são...',
          fala: 'A faixa vai do um para a esquerda. Os números que servem são...',
          opcoes: [
            {
              texto: 'menores que 1',
              certa: true,
              explica: 'Isso. Na reta, à esquerda ficam os menores: x < 1 ou x ≤ 1.',
              fala: 'Isso. Na reta, à esquerda ficam os menores: x menor que um, ou menor ou igual.',
              mostra: reta({ ...ATE_1, numeros: [-2, 0] }, 'O −2 e o 0 acesos dentro da faixa.'),
            },
            {
              texto: 'maiores que 1',
              erro: 'inequacao-sentido-trocado',
              explica: 'Olhe o 0 e o −2: estão na faixa e são menores que 1.',
              fala: 'Olhe o zero e o menos dois: estão na faixa e são menores que um.',
              mostra: reta({ ...ATE_1, numeros: [-2, 0] }, 'O −2 e o 0 acesos dentro da faixa.'),
            },
          ],
          linha: { tex: 'x \\;?\\; 1 \\quad \\text{(menores)}', fala: 'x, alguma coisa, um: os menores' },
        },
        {
          pergunta: 'A bolinha do 1 é cheia. Qual sinal?',
          fala: 'A bolinha do um é cheia. Qual sinal?',
          opcoes: [
            {
              texto: '$x < 1$',
              erro: 'troca-estrito-e-com-igual',
              explica: 'Com <, o 1 ficaria de fora, e a bolinha seria vazia. Cheia pede o "ou igual".',
              fala: 'Com menor, o um ficaria de fora, e a bolinha seria vazia. Cheia pede o ou igual.',
            },
            {
              texto: '$x \\le 1$',
              certa: true,
              explica: 'Isso. Menor ou igual a 1: o 1 entra.',
              fala: 'Isso. Menor ou igual a um: o um entra.',
              mostra: reta({ ...ATE_1, comparacao: 'x ≤ 1' }, 'A faixa com x ≤ 1 escrito embaixo.'),
            },
          ],
          linha: { tex: 'x \\le 1', fala: 'x menor ou igual a um' },
        },
      ],
      esboco: 'O caminho de volta: do desenho para a escrita. Primeiro o lado (menores), depois a ponta (cheia).',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: desenhe ${-2 < x \\le 3}$. Quantos números **inteiros** cabem nesse pedaço?',
      fala: 'No papel: desenhe x maior que menos dois e menor ou igual a três. Quantos números inteiros cabem nesse pedaço?',
      resposta: 5,
      resolucao: [
        { tex: '\\text{o } {-2} \\text{ fica de fora; o 3 entra}', fala: 'o menos dois fica de fora; o três entra' },
        { tex: '-1,\\; 0,\\; 1,\\; 2,\\; 3', fala: 'menos um, zero, um, dois e três' },
        { tex: '5 \\text{ inteiros}', fala: 'cinco inteiros' },
      ],
      esboco: 'Desenhar no papel e contar: o cuidado com as duas pontas é o que decide a conta.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-intervalo-n1', 'inequacoes-intervalo-n2', 'inequacoes-intervalo-n3'],
      esboco: 'Nível 1: qual número serve a uma desigualdade, com a faixa no palco. Nível 2: quantos inteiros cabem num pedaço com duas pontas, com negativos. Nível 3: o menor ou o maior inteiro de uma desigualdade com a borda decimal ou negativa.',
    },
    {
      tipo: 'fecho',
      texto: 'Maior que 3: infinitos números, um pedaço da reta. A seguir: achar o pedaço de uma conta como ${2x + 3 < 11}$.',
      fala: 'Maior que três: infinitos números, um pedaço da reta. A seguir: achar o pedaço de uma conta como dois x mais três menor que onze.',
      visual: MAIOR_3,
      esboco: 'Responde ao gancho com a faixa e aponta para a próxima aula, em que a condição é uma conta.',
    },
  ],
}
