import type { Aula, Visual } from '@/lib/formation/schema'

// Problemas com inequações. O plano de celular custa R$ 40 mais R$ 0,50
// por minuto, e a conta não pode passar de R$ 100. "Não passar de" vira ≤:
// R$ 100 cravados ainda servem. O momento-chave é traduzir as palavras em
// sinais (no máximo e até: ≤; pelo menos e no mínimo: ≥; mais de: >; menos
// de: <) e testar a borda, o 120. Depois, a nota que falta para a média
// (pelo menos 6), o elevador em que a borda não é inteira (fica-se com o
// inteiro de dentro, 11 caixas) e o táxi no caderno.

const reta = (estado: Record<string, unknown>, esboco: string): Visual => ({ modelo: 'reta', estado, esboco })
const tabela = (linhas: { rotulo: string; valores: (number | string)[] }[], destaque: number[], esboco: string): Visual => ({ modelo: 'livre', estado: { tabela: { linhas, destaque } }, esboco })

const MIN = { de: 0, ate: 150, passo: 30, marcas: [0, 150] }
const CELULAR = '40 + 0,5x ≤ 100'

const NOTAS = { de: 0, ate: 10, passo: 1, marcas: [0, 10] }
const MEDIA = '(7 + 8 + x) / 3 ≥ 6'

const ELEVADOR = (destaque: number[], esboco: string) =>
  tabela([{ rotulo: 'caixas', valores: [10, 11, 12] }, { rotulo: 'peso total (kg)', valores: [530, 575, 620] }], destaque, esboco)

export const aula: Aula = {
  id: 'AF.U5.A6',
  titulo: 'Problemas com inequações',
  objetivo: 'Montar a inequação de um problema, traduzindo "no máximo", "até", "pelo menos", "no mínimo", "mais de" e "menos de" em ≤, ≥, > e <; resolver, conferir a borda e responder com o inteiro que serve quando a resposta precisa ser inteira.',
  modelo: 'reta',
  esboco: 'Abre com o plano de celular: R$ 40 mais R$ 0,50 por minuto, sem passar de R$ 100. A aposta traduz "não passar de" em ≤. O aluno testa minutos na reta, inclusive o 120, que dá R$ 100 cravados e serve. Momento-chave: o anote com as palavras e os sinais. Depois, a nota que falta para a média de 6 no passo a passo, o elevador em que 11,6 caixas viram 11 e o táxi no caderno.',
  vega: 'Ideia central: num problema, as palavras dizem o sinal. "No máximo", "até" e "não passar de" viram ≤; "pelo menos" e "no mínimo" viram ≥; "mais de" e "acima de" viram >; "menos de" e "abaixo de" viram <. Monta-se a conta, resolve-se como nas aulas anteriores e confere-se a borda: ela entra ou não? Quando a resposta precisa ser inteira (caixas, pessoas, km inteiros), fica-se com o inteiro de dentro do pedaço: 11,6 caixas no máximo são 11, não 12. Erros esperados: "no máximo" como <; "pelo menos" como >; esquecer o valor fixo (0,5x ≤ 100); arredondar a borda para fora; responder com o número da borda quando ele não entra. Guie com "R$ 100 cravados passou de R$ 100?", "Teste o número que você arredondou", "O que é fixo e o que muda a cada minuto?".',
  cartoes: [
    {
      tipo: 'gancho',
      texto: 'Um plano de celular custa **R$ 40** mais **R$ 0,50** por minuto. A conta não pode passar de **R$ 100**. Quanto dá para falar?',
      fala: 'Um plano de celular custa quarenta reais mais cinquenta centavos por minuto. A conta não pode passar de cem reais. Quanto dá para falar?',
      visual: reta({ ...MIN, marcas: [0, 60, 120, 150] }, 'A reta dos minutos, de 0 a 150, de 30 em 30.'),
      esboco: 'Uma conta que todo mundo já fez de cabeça. A pergunta pede um limite, não um número exato.',
    },
    {
      tipo: 'aposta',
      pergunta: 'Com x minutos, a conta é ${40 + 0{,}5x}$. "Não passar de R$ 100" vira qual sinal?',
      fala: 'Com x minutos, a conta é quarenta mais meio x. Não passar de cem reais vira qual sinal?',
      visual: reta({ ...MIN, marcas: [0, 60, 120, 150] }, 'A mesma reta dos minutos.'),
      opcoes: [
        {
          texto: '$40 + 0{,}5x < 100$',
          erro: 'traduz-sem-o-igual',
          explica: 'Uma conta de R$ 100 cravados passou de R$ 100? Não. Então o 100 vale: ≤.',
          fala: 'Uma conta de cem reais cravados passou de cem reais? Não. Então o cem vale: menor ou igual.',
        },
        {
          texto: '$40 + 0{,}5x \\le 100$',
          certa: true,
          explica: 'Isso. Pode ser menos que R$ 100 ou R$ 100 cravados.',
          fala: 'Isso. Pode ser menos que cem reais ou cem reais cravados.',
        },
        {
          texto: '$40 + 0{,}5x > 100$',
          erro: 'inequacao-sentido-trocado',
          explica: 'Assim a conta passaria de R$ 100, e é isso que não pode.',
          fala: 'Assim a conta passaria de cem reais, e é isso que não pode.',
        },
      ],
      esboco: 'A tradução antes da conta. A explicação de cada errada lê a frase de volta.',
    },
    {
      tipo: 'mexa',
      texto: 'Teste minutos na conta ${40 + 0{,}5x \\le 100}$. O 120 serve?',
      fala: 'Teste minutos na conta quarenta mais meio x menor ou igual a cem. O cento e vinte serve?',
      visual: reta({ ...MIN, condicao: CELULAR }, 'A reta dos minutos com a condição 40 + 0,5x ≤ 100.'),
      acao: {
        tipo: 'tocar',
        instrucao: 'Toque em 3 números. Teste também o 120.',
        sucesso: { testados: 3, testar: [120] },
        mostre: 'O 120 dá R$ 100 cravados e serve: x ≤ 120.',
      },
      descoberta: 'Com 120 minutos, 40 + 0,5 · 120 = 100, e 100 ≤ 100 vale. Com 150, a conta dá R$ 115. Dá para falar até 120 minutos.',
      esboco: 'A borda testada de propósito: é o "no máximo" que deixa o 120 entrar. No fim, a faixa de 0 a 120, cheia no 120.',
    },
    {
      tipo: 'anote',
      titulo: 'Das palavras ao sinal',
      definicao: '**No máximo** e **até**: ≤. **Pelo menos** e **no mínimo**: ≥. **Mais de**: >. **Menos de**: <.',
      exemplo: { tex: '40 + 0{,}5x \\le 100 \\;\\to\\; 0{,}5x \\le 60 \\;\\to\\; x \\le 120', fala: 'quarenta mais meio x menor ou igual a cem; meio x menor ou igual a sessenta; x menor ou igual a cento e vinte' },
      alerta: '"No máximo 120" inclui o 120. "Mais de 120" não inclui.',
      esboco: 'Na página: as quatro frases e os sinais, e a conta do celular.',
    },
    {
      tipo: 'passo',
      problema: 'Você tirou 7 e 8. A média das 3 provas tem de ser **pelo menos 6**. Que nota falta?',
      fala: 'Você tirou sete e oito. A média das três provas tem de ser pelo menos seis. Que nota falta?',
      visual: reta({ ...NOTAS, comparacao: 'média ≥ 6' }, 'A reta das notas, de 0 a 10.'),
      passos: [
        {
          pergunta: 'Com x a terceira nota, que conta diz o problema?',
          fala: 'Com x a terceira nota, que conta diz o problema?',
          opcoes: [
            {
              texto: '$\\dfrac{7 + 8 + x}{3} > 6$',
              erro: 'traduz-sem-o-igual',
              explica: 'Média 6 cravada já basta: "pelo menos 6" é ≥.',
              fala: 'Média seis cravada já basta: pelo menos seis é maior ou igual.',
            },
            {
              texto: '$\\dfrac{7 + 8 + x}{3} \\ge 6$',
              certa: true,
              explica: 'Isso. A média é a soma das três dividida por 3, e 6 já serve.',
              fala: 'Isso. A média é a soma das três dividida por três, e seis já serve.',
            },
            {
              texto: '$x \\ge 6$',
              erro: 'media-esquece-valores',
              explica: 'A média usa as três notas. Com o 7 e o 8, a terceira pode ser menor que 6.',
              fala: 'A média usa as três notas. Com o sete e o oito, a terceira pode ser menor que seis.',
            },
          ],
          linha: { tex: '\\dfrac{7 + 8 + x}{3} \\ge 6', fala: 'sete mais oito mais x, dividido por três, maior ou igual a seis' },
        },
        {
          pergunta: 'Multiplique os dois lados por 3.',
          fala: 'Multiplique os dois lados por três.',
          opcoes: [
            {
              texto: '$15 + x \\ge 18$',
              certa: true,
              explica: 'Isso. Multiplicar por 3, positivo, mantém o sinal.',
              fala: 'Isso. Multiplicar por três, positivo, mantém o sinal.',
            },
            {
              texto: '$15 + x \\ge 6$',
              erro: 'opera-so-de-um-lado',
              explica: 'O 6 também é multiplicado por 3: ${6 \\cdot 3 = 18}$.',
              fala: 'O seis também é multiplicado por três: seis vezes três, dezoito.',
            },
          ],
          linha: { tex: '15 + x \\ge 18', fala: 'quinze mais x maior ou igual a dezoito' },
        },
        {
          pergunta: 'Tire 15 dos dois lados. Que nota falta?',
          fala: 'Tire quinze dos dois lados. Que nota falta?',
          opcoes: [
            {
              texto: 'Pelo menos 3',
              certa: true,
              explica: 'Isso. Com 3, a média é ${18 \\div 3 = 6}$, e serve.',
              fala: 'Isso. Com três, a média é dezoito dividido por três, seis, e serve.',
              mostra: reta({ ...NOTAS, condicao: MEDIA, testados: [2, 3], solucao: true }, 'O 2 rosa e o 3 verde, e a faixa do 3 ao 10, cheia no 3. Embaixo, a conta do 3: (7 + 8 + 3) ÷ 3 = 6, 6 ≥ 6 ✓.'),
            },
            {
              texto: 'Mais de 3',
              erro: 'inequacao-inclui-a-borda',
              explica: 'Com 3 a média dá 6 cravado, e "pelo menos 6" aceita o 6. O 3 entra.',
              fala: 'Com três a média dá seis cravado, e pelo menos seis aceita o seis. O três entra.',
            },
          ],
          linha: { tex: 'x \\ge 3', fala: 'x maior ou igual a três' },
        },
      ],
      esboco: 'Montar, resolver e conferir a borda, que aqui entra. A reta das notas mostra a faixa do 3 ao 10.',
    },
    {
      tipo: 'aposta',
      pergunta: 'O elevador leva **até 600 kg**: o operador, de 80 kg, e caixas de 45 kg. Pela conta, x vai até 11,55 e pouco. Quantas caixas, no máximo?',
      fala: 'O elevador leva até seiscentos quilos: o operador, de oitenta quilos, e caixas de quarenta e cinco. Pela conta, x vai até onze vírgula cinquenta e cinco e pouco. Quantas caixas, no máximo?',
      visual: ELEVADOR([], 'A tabela de caixas (10, 11, 12) e o peso total (530, 575, 620 kg).'),
      opcoes: [
        {
          texto: '12, arredondando para cima',
          erro: 'arredonda-a-borda',
          explica: '12 caixas e o operador pesam ${80 + 45 \\cdot 12 = 620}$ kg: passa de 600.',
          fala: 'Doze caixas e o operador pesam oitenta mais quarenta e cinco vezes doze, seiscentos e vinte quilos: passa de seiscentos.',
          mostra: ELEVADOR([2], 'A coluna das 12 caixas acesa: 620 kg, mais que 600.'),
        },
        {
          texto: '11',
          certa: true,
          explica: 'Isso. 11 caixas dão 575 kg. Com "no máximo", fica-se com o inteiro de dentro.',
          fala: 'Isso. Onze caixas dão quinhentos e setenta e cinco quilos. Com no máximo, fica-se com o inteiro de dentro.',
          mostra: ELEVADOR([1], 'A coluna das 11 caixas acesa: 575 kg, dentro do limite.'),
        },
        {
          texto: '13',
          erro: 'esquece-valor-fixo',
          explica: 'Isso seria sem o operador: ${600 \\div 45}$. Ele também pesa: ${80 + 45x \\le 600}$.',
          fala: 'Isso seria sem o operador: seiscentos dividido por quarenta e cinco. Ele também pesa: oitenta mais quarenta e cinco x menor ou igual a seiscentos.',
          mostra: ELEVADOR([2], 'A coluna das 12 caixas acesa: 620 kg, mais que 600. Com 13, seria ainda mais.'),
        },
      ],
      esboco: 'A borda que não é inteira. A tabela mostra o peso de 11 e de 12 caixas, e o arredondamento comum falha.',
    },
    {
      tipo: 'caderno',
      instrucao: 'No papel: um táxi cobra R$ 6 mais R$ 2,50 por km. Você tem **R$ 50**. Até quantos km inteiros dá para andar?',
      fala: 'No papel: um táxi cobra seis reais mais dois e cinquenta por quilômetro. Você tem cinquenta reais. Até quantos quilômetros inteiros dá para andar?',
      resposta: 17,
      resolucao: [
        { tex: '6 + 2{,}5x \\le 50', fala: 'seis mais dois e meio x menor ou igual a cinquenta' },
        { tex: '2{,}5x \\le 44 \\;\\to\\; x \\le 17{,}6', fala: 'dois e meio x menor ou igual a quarenta e quatro; x menor ou igual a dezessete vírgula seis' },
        { tex: '17 \\text{ km: } 6 + 42{,}5 = 48{,}5 \\le 50 \\;\\checkmark', fala: 'dezessete quilômetros: seis mais quarenta e dois e meio, quarenta e oito e cinquenta, confere' },
        { tex: '18 \\text{ km: } 6 + 45 = 51 > 50', fala: 'dezoito quilômetros: cinquenta e um, passa de cinquenta' },
      ],
      esboco: 'O problema inteiro, sozinho: montar, resolver e escolher o inteiro de dentro, conferindo o de fora.',
    },
    {
      tipo: 'sua-vez',
      geradores: ['inequacoes-problema-n1', 'inequacoes-problema-n2', 'inequacoes-problema-n3'],
      esboco: 'Nível 1: traduzir uma frase ("no máximo", "pelo menos", "mais de", "menos de") num sinal. Nível 2: o maior inteiro de um problema com valor fixo e preço por unidade, às vezes com a borda decimal. Nível 3: o menor inteiro com "pelo menos": a nota que falta para a média ou as vendas para um lucro, sem apoio.',
    },
    {
      tipo: 'fecho',
      texto: 'Dá para falar até **120 minutos**: a conta fica em R$ 100 cravados. As palavras do problema dizem se a borda entra.',
      fala: 'Dá para falar até cento e vinte minutos: a conta fica em cem reais cravados. As palavras do problema dizem se a borda entra.',
      visual: reta({ ...MIN, marcas: [0, 120, 150], intervalos: [{ de: 0, ate: 120, inclui: true }], comparacao: '0 ≤ x ≤ 120' }, 'A faixa dos minutos, do 0 ao 120, cheia nas duas pontas. Embaixo, 0 ≤ x ≤ 120.'),
      esboco: 'Responde ao gancho e fecha a unidade: resolver, mostrar na reta e conferir a borda.',
    },
  ],
}
