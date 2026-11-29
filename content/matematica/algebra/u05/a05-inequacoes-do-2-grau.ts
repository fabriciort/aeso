import type { Aula, Visual } from '@/lib/formation/schema'

// Inequações do 2º grau. "Um número ao quadrado dá menos que 9": a resposta
// rápida é x < 3, mas o −5 é menor que 3 e (−5)² = 25. Testando na reta, o
// aluno acha −3 < x < 3: o pedaço entre as duas raízes. Depois, o porquê:
// o produto (x − 2)(x − 5) só troca de sinal onde zera, nas raízes. O
// momento-chave é o Mexa "testar" com um número em cada pedaço: um teste
// dá o sinal do pedaço inteiro (+ fora, − entre). Daí, > 0 são os dois
// pedaços de fora; x² − 4x < 0 se fatora (sem dividir por x); e o caderno
// fatora um trinômio e conta os inteiros.

const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })

const SIM = { de: -6, ate: 6, passo: 1, sinais: true, marcas: [-6, 0, 6] }
const ENTRE_3 = reta({ ...SIM, regioes: [{ ate: -3, sinal: '+' }, { de: -3, ate: 3, sinal: '−', serve: true }, { de: 3, sinal: '+' }], comparacao: 'x² − 9 < 0' }, 'Os sinais de x² − 9 em cada pedaço: + à esquerda do −3, − entre −3 e 3 (pintado), + depois do 3. Traços fortes no −3 e no 3.')

const PROD = { de: -1, ate: 7, passo: 1, marcas: [-1, 7] }
const SINAIS_25 = (dentro: boolean, comparacao: string, esboco: string) =>
  reta({ ...PROD, regioes: [{ ate: 2, sinal: '+', serve: !dentro }, { de: 2, ate: 5, sinal: '−', serve: dentro }, { de: 5, sinal: '+', serve: !dentro }], comparacao }, esboco)
const FORA_25 = SINAIS_25(false, 'x < 2 ou x > 5', 'Os sinais de (x − 2)(x − 5): os dois pedaços de fora, +, pintados em âmbar. Embaixo, x < 2 ou x > 5.')

const ZERO_4 = { de: -2, ate: 6, passo: 1, sinais: true, marcas: [-2, 0, 6] }

export const aula: Aula = {
  id: 'AF.U5.A5',
  titulo: 'Inequações do 2º grau',
  objetivo: 'Resolver inequações do 2º grau como x² < 9 e (x − 2)(x − 5) < 0: achar as raízes, testar um número em cada pedaço da reta para saber o sinal do pedaço inteiro e escrever a solução (entre as raízes ou fora delas).',
  modelo: 'reta',
  esboco: 'Abre com "um número ao quadrado dá menos que 9". A aposta desmonta o x < 3 com o −5. O aluno testa números em x² < 9 e acha −3 < x < 3. A ideia mostra os sinais de x² − 9 em cada pedaço. Momento-chave: no Mexa de (x − 2)(x − 5) < 0, um número em cada pedaço basta, porque o sinal só muda nas raízes. A aposta do > 0 leva aos pedaços de fora. O passo a passo fatora x² − 4x < 0 (sem dividir por x), e o caderno conta os inteiros de x² − 7x + 10 ≤ 0.',
  vega: 'Ideia central: num produto como (x − 2)(x − 5), o sinal só pode mudar onde ele vale zero, nas raízes (2 e 5). Entre duas raízes, o sinal é um só; por isso testar um número de cada pedaço dá o sinal do pedaço inteiro. Para uma inequação do 2º grau: passar tudo para um lado, fatorar (ou achar as raízes), testar um número em cada pedaço e ficar com os pedaços do sinal pedido. Com x² na frente, o pedaço do meio é negativo e os de fora são positivos. x² < 9 é −3 < x < 3, não só x < 3. Erros esperados: x² < 9 dar x < 3; pegar os pedaços de fora no < 0; pôr o sinal em cada fator (x − 2 < 0 e x − 5 < 0); dividir por x e perder o 0. Guie com "Teste o −5", "Ponha um número de cada pedaço", "Onde o produto vale zero?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Um número ao quadrado dá **menos que 9**. Que números podem ser?',
      fala: 'Um número ao quadrado dá menos que nove. Que números podem ser?',
      visual: reta({ ...SIM, comparacao: 'x² < 9' }, 'A reta de −6 a 6, vazia. Embaixo, x² < 9.'),
      esboco: 'A pergunta parece a de x² = 9 da unidade 3, mas agora a resposta é um pedaço.',
    },
    {
      tipo: 'aposta',
      pergunta: '${3^2 = 9}$. Então ${x^2 < 9}$ é ${x < 3}$?',
      fala: 'Três ao quadrado é nove. Então x ao quadrado menor que nove é x menor que três?',
      visual: reta({ ...SIM, comparacao: 'x² < 9' }, 'A mesma reta vazia.'),
      opcoes: [
        {
          texto: 'Sim: todo número menor que 3',
          erro: 'quadrado-menor-so-positivo',
          explica: 'O −5 é menor que 3, mas ${(-5)^2 = 25}$, que não é menor que 9.',
          fala: 'O menos cinco é menor que três, mas menos cinco ao quadrado é vinte e cinco, que não é menor que nove.',
          mostra: reta({ ...SIM, condicao: 'x² < 9', testados: [-5] }, 'O −5 testado, rosa. Embaixo, (−5)² = 25, 25 < 9 ✗.'),
        },
        {
          texto: 'Não: o −5 é menor que 3 e não serve',
          certa: true,
          explica: 'Isso. ${(-5)^2 = 25}$. Um negativo grande tem um quadrado grande.',
          fala: 'Isso. Menos cinco ao quadrado é vinte e cinco. Um negativo grande tem um quadrado grande.',
          mostra: reta({ ...SIM, condicao: 'x² < 9', testados: [-5] }, 'O −5 testado, rosa. Embaixo, (−5)² = 25, 25 < 9 ✗.'),
        },
      ],
      esboco: 'O contraexemplo que convence: um número que cumpre x < 3 e não cumpre x² < 9.',
    },
    {
      tipo: 'mexa',
      texto: 'Teste números em ${x^2 < 9}$. Onde começam e onde terminam os que servem?',
      fala: 'Teste números em x ao quadrado menor que nove. Onde começam e onde terminam os que servem?',
      visual: reta({ ...SIM, condicao: 'x² < 9' }, 'A reta de −6 a 6 com a condição x² < 9.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 5 números. Teste também o −3 e o 3.',
        sucesso: { testados: 5, testar: [-3, 3] },
        mostre: 'Servem os que estão entre −3 e 3: −3 < x < 3.',
      },
      descoberta: 'x² < 9 vale entre as duas raízes de x² = 9: −3 < x < 3. Nas raízes, empata; fora, o quadrado passa de 9.',
      esboco: 'As duas raízes da unidade 3 viram as duas pontas do pedaço. A conta embaixo mostra os quadrados: (−4)² = 16 ✗; (−2)² = 4 ✓.',
    },
    {
      tipo: 'ideia',
      texto: '${x^2 - 9 = (x + 3)(x - 3)}$ só vale zero no −3 e no 3. Entre eles, o sinal não muda: é −.',
      fala: 'x ao quadrado menos nove, que é x mais três vezes x menos três, só vale zero no menos três e no três. Entre eles, o sinal não muda: é menos.',
      visual: ENTRE_3,
      esboco: 'Os sinais sobre cada pedaço. O sinal só pode trocar onde o produto passa pelo zero.',
    },
    {
      tipo: 'mexa',
      texto: '${(x - 2)(x - 5)}$ zera no 2 e no 5. Ponha **um número de cada pedaço**.',
      fala: 'x menos dois vezes x menos cinco zera no dois e no cinco. Ponha um número de cada pedaço.',
      visual: reta({ ...PROD, condicao: '(x − 2)(x − 5) < 0' }, 'A reta de −1 a 7 com a condição (x − 2)(x − 5) < 0.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Teste o 0, o 3 e o 6.',
        sucesso: { testar: [0, 3, 6] },
        mostre: 'Só o pedaço do meio dá negativo: 2 < x < 5.',
      },
      descoberta: 'O 0 dá (−2)(−5) = 10, positivo; o 3 dá 1 · (−2) = −2, negativo; o 6 dá 4 · 1 = 4, positivo. Um teste dá o sinal do pedaço inteiro: 2 < x < 5.',
      esboco: 'Momento-chave: três testes bastam para a reta toda. A conta embaixo mostra cada fator: (3 − 2)(3 − 5) = 1 · (−2) = −2.',
    },
    {
      tipo: 'aposta',
      pergunta: 'E ${(x - 2)(x - 5) > 0}$, maior que zero?',
      fala: 'E x menos dois vezes x menos cinco maior que zero?',
      visual: SINAIS_25(true, '(x − 2)(x − 5) < 0', 'Os sinais dos três pedaços (+, −, +), com o do meio pintado de azul.'),
      opcoes: [
        {
          texto: '$2 < x < 5$',
          erro: 'produto-negativo-fora-das-raizes',
          explica: 'Esse é o pedaço do −: o 3 dá −2. Maior que zero são os pedaços do +, os de fora.',
          fala: 'Esse é o pedaço do menos: o três dá menos dois. Maior que zero são os pedaços do mais, os de fora.',
          mostra: FORA_25,
        },
        {
          texto: '$x < 2$ ou $x > 5$',
          certa: true,
          explica: 'Isso. Os dois pedaços de fora dão +. A solução são **dois** pedaços, com "ou".',
          fala: 'Isso. Os dois pedaços de fora dão mais. A solução são dois pedaços, com ou.',
          mostra: FORA_25,
        },
        {
          texto: '$x > 2$ e $x > 5$',
          erro: 'cada-fator-com-o-sinal',
          explica: 'O 0 também serve: ${(-2)(-5) = 10}$. Menos vezes menos dá mais.',
          fala: 'O zero também serve: menos dois vezes menos cinco, dez. Menos vezes menos dá mais.',
          mostra: FORA_25,
        },
      ],
      esboco: 'Os mesmos sinais servem às duas perguntas: < 0 é o meio, > 0 são os lados.',
    },
    {
      tipo: 'anote',
      titulo: 'Inequação do 2º grau',
      definicao: 'O sinal de um produto só muda nas **raízes**. Teste um número de cada pedaço: ele dá o sinal do pedaço inteiro.',
      exemplo: { tex: '(x - 2)(x - 5) < 0 \\;\\to\\; 2 < x < 5', fala: 'x menos dois vezes x menos cinco menor que zero; x entre dois e cinco' },
      alerta: '${x^2 < 9}$ não é só ${x < 3}$: é ${-3 < x < 3}$.',
      esboco: 'Na página: a reta com as raízes 2 e 5, os sinais + − + e o pedaço do meio pintado.',
    },
    {
      tipo: 'passo',
      problema: 'Resolva ${x^2 - 4x < 0}$.',
      fala: 'Resolva x ao quadrado menos quatro x menor que zero.',
      visual: reta({ ...ZERO_4, comparacao: 'x² − 4x < 0' }, 'A reta de −2 a 6, vazia. Embaixo, x² − 4x < 0.'),
      passos: [
        {
          pergunta: 'Qual é o primeiro passo?',
          fala: 'Qual é o primeiro passo?',
          opcoes: [
            {
              texto: 'Dividir por x: ${x < 4}$',
              erro: 'divide-por-x-e-perde-o-zero',
              explica: 'Dividir por x pode ser dividir por negativo, ou por zero. O −1 dá ${1 + 4 = 5}$, que não é menor que 0.',
              fala: 'Dividir por x pode ser dividir por negativo, ou por zero. O menos um dá um mais quatro, cinco, que não é menor que zero.',
            },
            {
              texto: 'Pôr x em evidência: ${x(x - 4) < 0}$',
              certa: true,
              explica: 'Isso. Agora é um produto, e ele zera no 0 e no 4.',
              fala: 'Isso. Agora é um produto, e ele zera no zero e no quatro.',
              mostra: reta({ ...ZERO_4, marcas: [-2, 0, 4, 6], comparacao: 'x(x − 4) < 0' }, 'O 0 e o 4 marcados na reta. Embaixo, x(x − 4) < 0.'),
            },
          ],
          linha: { tex: 'x(x - 4) < 0', fala: 'x vezes x menos quatro menor que zero' },
        },
        {
          pergunta: 'As raízes são 0 e 4. O 1 dá ${1 \\cdot (-3) = -3}$. Que pedaço serve?',
          fala: 'As raízes são zero e quatro. O um dá um vezes menos três, menos três. Que pedaço serve?',
          opcoes: [
            {
              texto: '$x < 0$ ou $x > 4$',
              erro: 'produto-negativo-fora-das-raizes',
              explica: 'O 1, do meio, deu −3: o meio é o pedaço negativo. Os de fora dão +.',
              fala: 'O um, do meio, deu menos três: o meio é o pedaço negativo. Os de fora dão mais.',
            },
            {
              texto: '$0 < x < 4$',
              certa: true,
              explica: 'Isso. O teste do 1 deu negativo, e o pedaço inteiro é negativo.',
              fala: 'Isso. O teste do um deu negativo, e o pedaço inteiro é negativo.',
              mostra: reta({ ...ZERO_4, regioes: [{ ate: 0, sinal: '+' }, { de: 0, ate: 4, sinal: '−', serve: true }, { de: 4, sinal: '+' }], comparacao: '0 < x < 4' }, 'Os sinais + − + e o pedaço de 0 a 4 pintado. Embaixo, 0 < x < 4.'),
            },
          ],
          linha: { tex: '0 < x < 4', fala: 'x entre zero e quatro' },
        },
      ],
      esboco: 'O cuidado da unidade 3 de volta: não dividir por x. Aqui, dividir perderia o 0 e ainda erraria o lado dos negativos.',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: resolva ${x^2 - 7x + 10 \\le 0}$. Quantos números **inteiros** servem?',
      fala: 'No papel: resolva x ao quadrado menos sete x mais dez menor ou igual a zero. Quantos números inteiros servem?',
      resposta: 4,
      resolucao: [
        { tex: '(x - 2)(x - 5) \\le 0', fala: 'fatorando: x menos dois vezes x menos cinco menor ou igual a zero' },
        { tex: 'x = 3:\\; 1 \\cdot (-2) = -2 \\;\\to\\; \\text{o meio}', fala: 'o três dá menos dois: serve o pedaço do meio' },
        { tex: '2 \\le x \\le 5', fala: 'com o igual, as raízes entram: x de dois a cinco' },
        { tex: '2,\\; 3,\\; 4,\\; 5 \\;\\to\\; 4', fala: 'dois, três, quatro e cinco: quatro inteiros' },
      ],
      esboco: 'Fatorar como na unidade 2, testar como nesta aula. O ≤ põe as raízes para dentro.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-2grau-n1', 'inequacoes-2grau-n2', 'inequacoes-2grau-n3'],
      esboco: 'Nível 1: a solução de (x − p)(x − q) < 0 ou > 0, com os sinais na reta. Nível 2: x² < k, x² > k e com o igual, entre opções que trazem o x < k sozinho. Nível 3: quantos inteiros servem a x² + bx + c < 0 ou ≤ 0, fatorando sem apoio.',
    },
    {
      tipo: 'fecho',
      texto: 'Servem os números entre −3 e 3. A seguir: problemas com "no máximo" e "pelo menos".',
      fala: 'Servem os números entre menos três e três. A seguir: problemas com no máximo e pelo menos.',
      visual: ENTRE_3,
      esboco: 'Responde ao gancho com os sinais de x² − 9 e o pedaço do meio pintado.',
    },
  ],
}
