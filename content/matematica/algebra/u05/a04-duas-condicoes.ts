import type { Aula, Visual } from '@/lib/formation/schema'

// Duas condições. A vaga é para quem tem pelo menos 18 anos e menos de 30.
// Cada condição é um pedaço da reta; quem pode se inscrever é quem está nos
// DOIS pedaços ao mesmo tempo: onde as faixas se sobrepõem, 18 ≤ x < 30.
// O momento-chave é a faixa verde que aparece só onde as duas se cobrem.
// Depois, uma conta dupla: −1 ≤ 2x + 1 < 7, testada na reta e resolvida
// fazendo a mesma conta nas três partes. Por fim, duas condições sem
// sobreposição (nenhum número serve) e duas inequações resolvidas à parte.

const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })

const IDADES = { de: 10, ate: 40, passo: 5, marcas: [10, 18, 30, 40] }
const DUAS_IDADES = [{ condicao: 'x ≥ 18', rotulo: 'x ≥ 18' }, { condicao: 'x < 30', rotulo: 'x < 30' }]
const VAGA = reta({ ...IDADES, intervalos: DUAS_IDADES, sobreposicao: true, comparacao: '18 ≤ x < 30' }, 'As duas faixas acima da reta (âmbar, x ≥ 18; azul, x < 30) e, na reta, em verde, o pedaço que as duas cobrem: do 18, cheia, ao 30, vazia.')

const DUPLA = { de: -3, ate: 5, passo: 1, sinais: true, marcas: [-3, 0, 5] }
const MENOS_1_A_3 = reta({ ...DUPLA, intervalos: [{ condicao: 'x ≥ −1', rotulo: 'x ≥ −1' }, { condicao: 'x < 3', rotulo: 'x < 3' }], sobreposicao: true, comparacao: '−1 ≤ x < 3' }, 'As faixas x ≥ −1 (âmbar) e x < 3 (azul), e em verde, na reta, de −1 (cheia) a 3 (vazia).')

const SEM = { de: -2, ate: 7, passo: 1, sinais: true, marcas: [-2, 0, 7] }
const NENHUM = reta({ ...SEM, intervalos: [{ condicao: 'x < 1', rotulo: 'x < 1' }, { condicao: 'x > 4', rotulo: 'x > 4' }], sobreposicao: true, comparacao: 'Nenhum número serve às duas.' }, 'A faixa âmbar do 1 para a esquerda e a azul do 4 para a direita. Na reta, nada fica verde. Embaixo, "Nenhum número serve às duas."')

export const aula: Aula = {
  id: 'AF.U5.A4',
  titulo: 'Duas condições',
  objetivo: 'Resolver duas desigualdades que valem ao mesmo tempo, achando na reta o pedaço em que as duas soluções se sobrepõem; resolver uma conta dupla como −1 ≤ 2x + 1 < 7 fazendo a mesma conta nas três partes; reconhecer quando nenhum número serve.',
  modelo: 'reta',
  esboco: 'Abre com uma vaga para quem tem pelo menos 18 e menos de 30 anos. A aposta pergunta quem pode, e a reta mostra as duas faixas e, em verde, só o que as duas cobrem. Momento-chave: a sobreposição verde. Depois o aluno testa números numa conta dupla, −1 ≤ 2x + 1 < 7, e a resolve no passo a passo, com a mesma conta nas três partes. A aposta das condições x < 1 e x > 4 mostra que às vezes nada serve. O caderno resolve duas inequações separadas e conta os inteiros do pedaço comum.',
  vega: 'Ideia central: com "e", o número tem de servir às duas condições ao mesmo tempo. Cada condição é um pedaço da reta; a solução é onde os dois pedaços se sobrepõem. Às vezes eles não se sobrepõem, e nenhum número serve. Uma conta dupla, como −1 ≤ 2x + 1 < 7, são duas condições escritas juntas; resolve-se fazendo a mesma conta nas três partes (tirar 1 de todas, dividir todas por 2). Erros esperados: juntar os dois pedaços em vez de sobrepor (a reta toda); operar só no meio da conta dupla; trocar a bolinha cheia pela vazia; achar que sempre existe solução. Guie com "Esse número serve às duas?", "Onde as duas faixas se cobrem?", "Você tirou 1 das três partes?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Uma vaga é para quem tem **pelo menos 18 anos** e **menos de 30**. Quem pode se inscrever?',
      fala: 'Uma vaga é para quem tem pelo menos dezoito anos e menos de trinta. Quem pode se inscrever?',
      visual: reta({ ...IDADES, intervalos: DUAS_IDADES }, 'A reta das idades, de 10 a 40, com as duas faixas acima dela: âmbar do 18 em diante, azul do 30 para trás.'),
      esboco: 'Duas regras ao mesmo tempo. O aluno vê os dois pedaços, ainda sem a sobreposição.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Quem pode se inscrever?',
      fala: 'Quem pode se inscrever?',
      visual: reta({ ...IDADES, intervalos: DUAS_IDADES }, 'As duas faixas, sem a sobreposição.'),
      opcoes: [
        {
          texto: 'Qualquer idade: cada uma cumpre uma regra',
          erro: 'junta-em-vez-de-sobrepor',
          explica: 'Com 40 anos, a pessoa tem pelo menos 18, mas não tem menos de 30. Precisa cumprir as **duas**.',
          fala: 'Com quarenta anos, a pessoa tem pelo menos dezoito, mas não tem menos de trinta. Precisa cumprir as duas.',
          mostra: VAGA,
        },
        {
          texto: 'De 18 a 30 anos, sem os 30',
          certa: true,
          explica: 'Isso. Só ali as duas faixas se cobrem: ${18 \\le x < 30}$.',
          fala: 'Isso. Só ali as duas faixas se cobrem: dezoito menor ou igual a x, menor que trinta.',
          mostra: VAGA,
        },
        {
          texto: 'Só quem tem 18',
          erro: 'inequacao-como-equacao',
          explica: 'Com 25 anos também dá: tem pelo menos 18 e menos de 30. É um pedaço, não um número.',
          fala: 'Com vinte e cinco anos também dá: tem pelo menos dezoito e menos de trinta. É um pedaço, não um número.',
          mostra: VAGA,
        },
      ],
      esboco: 'A sobreposição aparece em verde na própria reta, com a bolinha cheia no 18 e a vazia no 30.',
    },
    {
      tipo: 'ideia',
      texto: 'Cada condição é um pedaço. Com **e**, a solução é onde os dois se **sobrepõem**: ${18 \\le x < 30}$.',
      fala: 'Cada condição é um pedaço. Com e, a solução é onde os dois se sobrepõem: dezoito menor ou igual a x, menor que trinta.',
      visual: VAGA,
      esboco: 'A palavra que importa: sobrepor. A conta dupla é só o jeito curto de escrever as duas.',
    },
    {
      tipo: 'mexa',
      texto: 'Uma conta dupla: ${-1 \\le 2x + 1 < 7}$. O número tem de servir às duas comparações.',
      fala: 'Uma conta dupla: menos um menor ou igual a dois x mais um, menor que sete. O número tem de servir às duas comparações.',
      visual: reta({ ...DUPLA, condicao: '−1 ≤ 2x + 1 < 7' }, 'A reta de −3 a 5 com a condição −1 ≤ 2x + 1 < 7.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 5 números. Teste também o −1 e o 3.',
        sucesso: { testados: 5, testar: [-1, 3] },
        mostre: 'Servem de −1 até antes do 3: −1 ≤ x < 3.',
      },
      descoberta: 'O −1 dá −1 ≤ −1 < 7 e serve; o 3 dá 7 < 7 e não serve; o −2 dá −3 e não chega a −1. O pedaço é −1 ≤ x < 3.',
      esboco: 'A conta embaixo lê as duas comparações juntas: 2 · (−1) + 1 = −1, −1 ≤ −1 < 7 ✓. No fim, a faixa de −1 a 3.',
    },
    {
      tipo: 'passo',
      problema: 'Resolva ${-1 \\le 2x + 1 < 7}$ sem testar.',
      fala: 'Resolva menos um menor ou igual a dois x mais um, menor que sete, sem testar.',
      visual: reta({ ...DUPLA, comparacao: '−1 ≤ 2x + 1 < 7' }, 'A reta vazia, com a conta dupla embaixo.'),
      passos: [
        {
          pergunta: 'Primeiro, tire 1. De onde?',
          fala: 'Primeiro, tire um. De onde?',
          opcoes: [
            {
              texto: 'Só do meio: ${-1 \\le 2x < 7}$',
              erro: 'opera-so-de-um-lado',
              explica: 'São duas comparações. Tirando 1 só do meio, as duas mudam. Tire das **três** partes.',
              fala: 'São duas comparações. Tirando um só do meio, as duas mudam. Tire das três partes.',
            },
            {
              texto: 'Das três partes: ${-2 \\le 2x < 6}$',
              certa: true,
              explica: 'Isso. A mesma conta em cada parte mantém as duas comparações.',
              fala: 'Isso. A mesma conta em cada parte mantém as duas comparações.',
            },
          ],
          linha: { tex: '-2 \\le 2x < 6', fala: 'menos dois menor ou igual a dois x, menor que seis' },
        },
        {
          pergunta: 'Agora divida as três partes por 2.',
          fala: 'Agora divida as três partes por dois.',
          opcoes: [
            {
              texto: '$-1 \\le x < 3$',
              certa: true,
              explica: 'Isso. Dividir por 2, positivo, mantém os dois sinais.',
              fala: 'Isso. Dividir por dois, positivo, mantém os dois sinais.',
              mostra: MENOS_1_A_3,
            },
            {
              texto: '$-1 < x < 3$',
              erro: 'troca-estrito-e-com-igual',
              explica: 'O primeiro sinal era ≤: o −1 entra. Fica ${-1 \\le x < 3}$.',
              fala: 'O primeiro sinal era menor ou igual: o menos um entra. Fica menos um menor ou igual a x, menor que três.',
            },
            {
              texto: '$-2 \\le x < 3$',
              erro: 'opera-so-de-um-lado',
              explica: 'O −2 também tem de ser dividido por 2: ${-2 \\div 2 = -1}$.',
              fala: 'O menos dois também tem de ser dividido por dois: menos dois dividido por dois, menos um.',
            },
          ],
          linha: { tex: '-1 \\le x < 3', fala: 'menos um menor ou igual a x, menor que três' },
        },
      ],
      esboco: 'A conta dupla resolvida como duas de uma vez. No fim, as duas faixas e a sobreposição, iguais ao que o Mexa achou.',
    },
    {
      tipo: 'anote',
      titulo: 'Duas condições ao mesmo tempo',
      definicao: 'Com **e**, o número tem de servir às **duas** condições: a solução é onde os dois pedaços se **sobrepõem**.',
      exemplo: { tex: '-1 \\le 2x + 1 < 7 \\;\\to\\; -1 \\le x < 3', fala: 'menos um menor ou igual a dois x mais um, menor que sete; menos um menor ou igual a x, menor que três' },
      alerta: 'Na conta dupla, faça a mesma conta nas **três** partes. Não junte os pedaços: a sobreposição é menor que cada um.',
      esboco: 'Na página: as duas faixas, uma em cima da outra, e o pedaço comum pintado.',
    },
    {
      tipo: 'aposta',
      pergunta: 'E se as condições forem ${x < 1}$ e ${x > 4}$, ao mesmo tempo?',
      fala: 'E se as condições forem x menor que um e x maior que quatro, ao mesmo tempo?',
      visual: reta({ ...SEM, intervalos: [{ condicao: 'x < 1', rotulo: 'x < 1' }, { condicao: 'x > 4', rotulo: 'x > 4' }] }, 'A faixa âmbar do 1 para a esquerda e a azul do 4 para a direita.'),
      opcoes: [
        {
          texto: 'Os dois pedaços servem',
          erro: 'junta-em-vez-de-sobrepor',
          explica: 'O 0 é menor que 1, mas não é maior que 4. Nenhum número está nas duas faixas.',
          fala: 'O zero é menor que um, mas não é maior que quatro. Nenhum número está nas duas faixas.',
          mostra: NENHUM,
        },
        {
          texto: 'Entre 1 e 4',
          erro: 'inequacao-sentido-trocado',
          explica: 'O 2 não é menor que 1 nem maior que 4: não serve a nenhuma das duas.',
          fala: 'O dois não é menor que um nem maior que quatro: não serve a nenhuma das duas.',
          mostra: NENHUM,
        },
        {
          texto: 'Nenhum número',
          certa: true,
          explica: 'Isso. As faixas não se cobrem: nenhum número é menor que 1 e maior que 4.',
          fala: 'Isso. As faixas não se cobrem: nenhum número é menor que um e maior que quatro.',
          mostra: NENHUM,
        },
      ],
      esboco: 'Às vezes não há sobreposição, como no sistema sem solução da unidade passada. A reta fica sem verde.',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: resolva ${3x + 2 > 5}$ e ${x - 1 \\le 4}$. Quantos números **inteiros** servem às duas?',
      fala: 'No papel: resolva três x mais dois maior que cinco e x menos um menor ou igual a quatro. Quantos números inteiros servem às duas?',
      resposta: 4,
      resolucao: [
        { tex: '3x > 3 \\;\\to\\; x > 1', fala: 'três x maior que três; x maior que um' },
        { tex: 'x \\le 5', fala: 'x menor ou igual a cinco' },
        { tex: '1 < x \\le 5', fala: 'juntas: x maior que um e menor ou igual a cinco' },
        { tex: '2,\\; 3,\\; 4,\\; 5 \\;\\to\\; 4', fala: 'dois, três, quatro e cinco: quatro inteiros' },
      ],
      esboco: 'Cada condição resolvida sozinha, e depois a sobreposição. O 1 não entra; o 5 entra.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-duas-n1', 'inequacoes-duas-n2', 'inequacoes-duas-n3'],
      esboco: 'Nível 1: o que serve a duas condições simples, com as duas faixas no palco (às vezes nada serve). Nível 2: quantos inteiros servem a uma conta dupla. Nível 3: duas inequações para resolver, uma delas com o x negativo, e os inteiros que servem às duas.',
    },
    {
      tipo: 'fecho',
      texto: 'Pode se inscrever quem tem de 18 a 29 anos completos. A seguir: inequações com ${x^2}$.',
      fala: 'Pode se inscrever quem tem de dezoito a vinte e nove anos completos. A seguir: inequações com x ao quadrado.',
      visual: VAGA,
      esboco: 'Responde ao gancho em idades inteiras (até 29 completos). Aponta para o 2º grau, em que a solução às vezes são dois pedaços.',
    },
  ],
}
