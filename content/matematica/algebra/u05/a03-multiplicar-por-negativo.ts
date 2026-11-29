import type { Aula, Visual } from '@/lib/formation/schema'

// Multiplicar por negativo. Você deve R$ 3 e sua amiga deve R$ 5: 3 < 5,
// mas −3 > −5. Na reta, multiplicar por −1 espelha os números em torno do
// zero, e quem estava à direita passa para a esquerda. O momento-chave é o
// Mexa "espelhar": o aluno toca × (−1) e vê o 3 e o 5 trocarem de ordem.
// Depois, testando números em −2x < 6, ele vê que o pedaço vai para a
// DIREITA do −3: dividir por −2 inverte o sinal, x > −3. O alerta: só
// multiplicar ou dividir por negativo inverte; somar ou tirar, não.

const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })

const ESPELHO = { de: -6, ate: 6, passo: 1, sinais: true, marcas: [-6, 0, 6] }
const TRES_CINCO = reta({ ...ESPELHO, numeros: [3, 5], espelhado: true }, 'O 3 e o 5 viajam por arcos tracejados até o −3 e o −5. Embaixo, −3 > −5, com o > em âmbar.')
const X_MAIOR_MENOS_3 = reta({ ...ESPELHO, condicao: '−2x < 6', testados: [-4, -1, 2], testado: -4, solucao: true }, 'Os testes do Mexa e a faixa do −3 para a direita. Embaixo, a conta do −4: −2 · (−4) = 8, 8 < 6 ✗.')

const PASSO = { de: -5, ate: 3, passo: 1, sinais: true, marcas: [-5, 0, 3] }

export const aula: Aula = {
  id: 'AF.U5.A3',
  titulo: 'Multiplicar por negativo',
  objetivo: 'Saber que multiplicar ou dividir os dois lados de uma inequação por um número negativo inverte o sinal, explicar por quê com a reta espelhada, e resolver inequações como −2x < 6 e 5 − 3x ≥ 11 sem inverter quando não precisa.',
  modelo: 'reta',
  esboco: 'Abre com duas dívidas: dever R$ 3 é melhor que dever R$ 5, então −3 > −5, mesmo com 3 < 5. Momento-chave: o Mexa do espelho, em que o aluno toca × (−1) e vê os números trocarem de lado e de ordem. A aposta espelha x < 3 e mostra −x > −3. Depois o aluno testa números em −2x < 6 e descobre o pedaço à direita do −3. O anote dá a regra e o alerta; a aposta seguinte desmonta "apareceu negativo, inverte". Um passo a passo de 5 − 3x ≥ 11 e um caderno fecham.',
  vega: 'Ideia central: multiplicar ou dividir os dois lados por um número negativo inverte o sinal da inequação. O porquê: multiplicar por −1 espelha a reta em torno do zero, e quem estava à direita (o maior) passa para a esquerda (o menor): 3 < 5, mas −3 > −5. Dividir por −2 é dividir por 2 e espelhar. Somar ou tirar um negativo não inverte nada (x − 4 > −6 dá x > −2), e dividir por um positivo também não, mesmo que a resposta dê negativa (3x < −12 dá x < −4). Erros esperados: não inverter (−2x < 6 vira x < −3); inverter sem motivo; errar o sinal do número (x > 3). Um jeito de evitar o negativo: passar o termo com x para o outro lado (6 + 2x > 0). Guie com "Teste um número da sua resposta na conta de cima", "Você multiplicou ou dividiu por um negativo?", "Quem fica à direita na reta depois do espelho?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Você deve **R$ 3** e sua amiga deve **R$ 5**. ${3 < 5}$, mas quem está com o saldo maior?',
      fala: 'Você deve três reais e sua amiga deve cinco. Três é menor que cinco, mas quem está com o saldo maior?',
      visual: reta({ ...ESPELHO, numeros: [3, 5], comparacao: '3 < 5' }, 'A reta de −6 a 6 com o 3 e o 5 acesos, em âmbar. Embaixo, 3 < 5.'),
      esboco: 'As fichas de saldo da unidade 12 em palavras: dever menos é estar melhor. O aluno sente que a ordem se inverte antes de ver a regra.',
    },
    {
      tipo: 'mexa',
      texto: 'Os saldos são −3 e −5: os números multiplicados por −1. Veja o que acontece com eles na reta.',
      fala: 'Os saldos são menos três e menos cinco: os números multiplicados por menos um. Veja o que acontece com eles na reta.',
      visual: reta({ ...ESPELHO, numeros: [3, 5], espelhado: false }, 'O 3 e o 5 acesos. Em cima, o botão × (−1). Embaixo, 3 < 5.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em × (−1).',
        sucesso: { espelhado: true },
        mostre: 'Os dois vão para o outro lado do zero: −3 > −5.',
      },
      descoberta: 'Multiplicar por −1 espelha a reta em torno do zero. O 5, que estava mais à direita, fica mais à esquerda: −3 > −5. O sinal se inverte.',
      esboco: 'Momento-chave. Cada número viaja por um arco tracejado até o oposto. O 5, o maior, vira o −5, o menor. A frase embaixo troca 3 < 5 por −3 > −5, com o > grande, em âmbar.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Agora um pedaço: ${x < 3}$. Multiplicando os dois lados por −1, fica...',
      fala: 'Agora um pedaço: x menor que três. Multiplicando os dois lados por menos um, fica...',
      visual: reta({ ...ESPELHO, intervalos: ['x < 3'], espelhado: false }, 'A faixa de x < 3, do 3 para a esquerda. Embaixo, x < 3.'),
      opcoes: [
        {
          texto: '$-x < -3$',
          erro: 'nao-inverte-com-negativo',
          explica: 'O espelho leva a faixa para o outro lado do zero: ela vai do −3 para a **direita**. O sinal vira: ${-x > -3}$.',
          fala: 'O espelho leva a faixa para o outro lado do zero: ela vai do menos três para a direita. O sinal vira: menos x maior que menos três.',
          mostra: reta({ ...ESPELHO, intervalos: ['x < 3'], espelhado: true }, 'A faixa gira em torno do zero e fica do −3 para a direita. Embaixo, −x > −3, com o > em âmbar.'),
        },
        {
          texto: '$-x > -3$',
          certa: true,
          explica: 'Isso. A faixa espelhada vai do −3 para a direita: os opostos dos números menores que 3.',
          fala: 'Isso. A faixa espelhada vai do menos três para a direita: os opostos dos números menores que três.',
          mostra: reta({ ...ESPELHO, intervalos: ['x < 3'], espelhado: true }, 'A faixa gira em torno do zero e fica do −3 para a direita. Embaixo, −x > −3, com o > em âmbar.'),
        },
      ],
      esboco: 'O espelho agora leva uma faixa inteira. A seta que apontava para a esquerda passa a apontar para a direita.',
    },
    {
      tipo: 'mexa',
      texto: 'Teste números em ${-2x < 6}$. De que lado do −3 ficam os que servem?',
      fala: 'Teste números em menos dois x menor que seis. De que lado do menos três ficam os que servem?',
      visual: reta({ ...ESPELHO, condicao: '−2x < 6' }, 'A reta de −6 a 6 com a condição −2x < 6.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 4 números. Teste também o −3.',
        sucesso: { testados: 4, testar: [-3] },
        mostre: 'O −4 dá 8 < 6 ✗; o 2 dá −4 < 6 ✓. Servem os maiores que −3.',
      },
      descoberta: 'Em −2x < 6, servem os números à DIREITA do −3: x > −3. O −4, à esquerda, dá −2 · (−4) = 8, e 8 < 6 é falso.',
      esboco: 'O aluno espera a faixa à esquerda, como em x < algo, e ela aparece à direita. A conta embaixo mostra por quê.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Então dividir ${-2x < 6}$ por −2 dá o quê?',
      fala: 'Então dividir menos dois x menor que seis por menos dois dá o quê?',
      visual: X_MAIOR_MENOS_3,
      opcoes: [
        {
          texto: '$x < -3$',
          erro: 'nao-inverte-com-negativo',
          explica: 'Os números que servem estão à direita do −3, e são maiores. Dividir por −2 inverte: ${x > -3}$.',
          fala: 'Os números que servem estão à direita do menos três, e são maiores. Dividir por menos dois inverte: x maior que menos três.',
          mostra: X_MAIOR_MENOS_3,
        },
        {
          texto: '$x > -3$',
          certa: true,
          explica: 'Isso. Dividir por −2 é dividir por 2 e espelhar: o < vira >.',
          fala: 'Isso. Dividir por menos dois é dividir por dois e espelhar: o menor vira maior.',
          mostra: X_MAIOR_MENOS_3,
        },
        {
          texto: '$x > 3$',
          erro: 'esquece-sinal-do-resultado',
          explica: 'O sinal virou certo, mas ${6 \\div (-2) = -3}$. O 0 serve, e 0 não é maior que 3.',
          fala: 'O sinal virou certo, mas seis dividido por menos dois é menos três. O zero serve, e zero não é maior que três.',
          mostra: X_MAIOR_MENOS_3,
        },
      ],
      esboco: 'Os testes na reta decidem entre < e >. O espelho do começo explica.',
    },
    {
      tipo: 'anote',
      titulo: 'O sinal que se inverte',
      definicao: 'Multiplicar ou dividir os dois lados por um número **negativo** inverte o sinal: < vira >, ≤ vira ≥.',
      exemplo: { tex: '-2x < 6 \\;\\to\\; x > -3', fala: 'menos dois x menor que seis; dividindo por menos dois, x maior que menos três' },
      alerta: 'Só multiplicar ou dividir por negativo inverte. Somar ou tirar um negativo, não.',
      esboco: 'Na página: a reta com o 3 e o 5 espelhados (3 < 5, −3 > −5) e a conta de −2x < 6.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Em ${x - 4 > -6}$, o sinal se inverte?',
      fala: 'Em x menos quatro maior que menos seis, o sinal se inverte?',
      visual: reta({ ...ESPELHO, condicao: 'x − 4 > −6' }, 'A reta de −6 a 6 com a condição x − 4 > −6.'),
      opcoes: [
        {
          texto: 'Sim: apareceu um negativo',
          erro: 'inverte-sem-negativo',
          explica: 'Aqui só se soma 4 dos dois lados: ${x > -2}$. Teste o 0: ${-4 > -6}$, verdade.',
          fala: 'Aqui só se soma quatro dos dois lados: x maior que menos dois. Teste o zero: menos quatro maior que menos seis, verdade.',
          mostra: reta({ ...ESPELHO, condicao: 'x − 4 > −6', testados: [0], solucao: true }, 'O 0 testado, verde: −4 > −6 ✓. A faixa do −2 para a direita.'),
        },
        {
          texto: 'Não: só somo 4 dos dois lados',
          certa: true,
          explica: 'Isso. Somar não espelha nada: ${x > -2}$. Teste o 0: ${-4 > -6}$, verdade.',
          fala: 'Isso. Somar não espelha nada: x maior que menos dois. Teste o zero: menos quatro maior que menos seis, verdade.',
          mostra: reta({ ...ESPELHO, condicao: 'x − 4 > −6', testados: [0], solucao: true }, 'O 0 testado, verde: −4 > −6 ✓. A faixa do −2 para a direita.'),
        },
      ],
      esboco: 'Desmonta o "viu negativo, inverte". Só a multiplicação e a divisão por negativo espelham.',
    },
    {
      tipo: 'passo',
      problema: 'Resolva ${5 - 3x \\ge 11}$.',
      fala: 'Resolva cinco menos três x maior ou igual a onze.',
      visual: reta({ ...PASSO, condicao: '5 − 3x ≥ 11' }, 'A reta de −5 a 3 com a condição 5 − 3x ≥ 11.'),
      passos: [
        {
          pergunta: 'Tire 5 dos dois lados. Como fica?',
          fala: 'Tire cinco dos dois lados. Como fica?',
          opcoes: [
            {
              texto: '$-3x \\ge 6$',
              certa: true,
              explica: 'Isso. ${11 - 5 = 6}$, e o sinal fica: tirar não inverte.',
              fala: 'Isso. Onze menos cinco, seis, e o sinal fica: tirar não inverte.',
            },
            {
              texto: '$-3x \\ge 16$',
              erro: 'desfaz-com-a-mesma-operacao',
              explica: 'Isso seria somar 5. Tirando 5 dos dois lados: ${11 - 5 = 6}$.',
              fala: 'Isso seria somar cinco. Tirando cinco dos dois lados: onze menos cinco, seis.',
            },
            {
              texto: '$-3x \\le 6$',
              erro: 'inverte-sem-negativo',
              explica: 'Tirar 5 não inverte o sinal. Ele só vira na hora de dividir pelo −3.',
              fala: 'Tirar cinco não inverte o sinal. Ele só vira na hora de dividir pelo menos três.',
            },
          ],
          linha: { tex: '-3x \\ge 6', fala: 'menos três x maior ou igual a seis' },
        },
        {
          pergunta: 'Divida os dois lados por −3.',
          fala: 'Divida os dois lados por menos três.',
          opcoes: [
            {
              texto: '$x \\ge -2$',
              erro: 'nao-inverte-com-negativo',
              explica: 'Dividir por −3 inverte o sinal. Teste o 0: ${5 - 0 = 5}$, e ${5 \\ge 11}$ é falso.',
              fala: 'Dividir por menos três inverte o sinal. Teste o zero: cinco menos zero, cinco, e cinco maior ou igual a onze é falso.',
            },
            {
              texto: '$x \\le -2$',
              certa: true,
              explica: 'Isso. ${6 \\div (-3) = -2}$, e o ≥ virou ≤.',
              fala: 'Isso. Seis dividido por menos três, menos dois, e o maior ou igual virou menor ou igual.',
              mostra: reta({ ...PASSO, condicao: '5 − 3x ≥ 11', testados: [-3, 0], testado: -3, solucao: true }, 'O −3 verde e o 0 rosa; a faixa do −2 para a esquerda, com a bolinha cheia. Embaixo, a conta do −3: 5 − 3 · (−3) = 14, 14 ≥ 11 ✓.'),
            },
            {
              texto: '$x \\le 2$',
              erro: 'esquece-sinal-do-resultado',
              explica: 'O sinal virou certo, mas ${6 \\div (-3) = -2}$, negativo.',
              fala: 'O sinal virou certo, mas seis dividido por menos três é menos dois, negativo.',
            },
          ],
          linha: { tex: 'x \\le -2', fala: 'x menor ou igual a menos dois' },
        },
      ],
      esboco: 'A regra no lugar certo: o sinal fica ao tirar 5 e vira ao dividir por −3. O fim confere com o −3 e o 0.',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: resolva ${1 - 4x > 13}$. Qual é o **maior número inteiro** que serve?',
      fala: 'No papel: resolva um menos quatro x maior que treze. Qual é o maior número inteiro que serve?',
      resposta: -4,
      sinal: true,
      resolucao: [
        { tex: '-4x > 12', fala: 'tirando um dos dois lados: menos quatro x maior que doze' },
        { tex: 'x < -3', fala: 'dividindo por menos quatro, o sinal vira: x menor que menos três' },
        { tex: '{-3} \\text{ não entra; o maior inteiro é } {-4}', fala: 'o menos três não entra; o maior inteiro é menos quatro' },
        { tex: '1 - 4 \\cdot (-4) = 17 > 13 \\;\\checkmark', fala: 'um menos quatro vezes menos quatro dá dezessete, maior que treze, confere' },
      ],
      esboco: 'Dois cuidados juntos: o sinal que vira e a borda que não entra. A conferência fecha.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-negativo-n1', 'inequacoes-negativo-n2', 'inequacoes-negativo-n3'],
      esboco: 'Nível 1: −x < k e −x > k, com a reta espelhada. Nível 2: a solução de ax + b < c com a negativo, entre opções que trazem o sinal sem inverter e o número sem sinal. Nível 3: o maior ou o menor inteiro, com x dos dois lados, quando o x sobra com coeficiente negativo.',
    },
    {
      tipo: 'fecho',
      texto: 'Dever R$ 3 é melhor que dever R$ 5: ${-3 > -5}$. O espelho inverte a ordem, e o sinal vira junto.',
      fala: 'Dever três reais é melhor que dever cinco: menos três é maior que menos cinco. O espelho inverte a ordem, e o sinal vira junto.',
      visual: TRES_CINCO,
      esboco: 'Responde ao gancho com o espelho do começo. A próxima aula junta duas condições.',
    },
  ],
}
