import type { Gerador, Visual } from '@/lib/formation/schema'
import { escolha, mapa, type Rel } from './inequacoes-a'

// Exercícios da unidade 5 de Álgebra e Funções, parte B. Aula 4, duas
// condições; aula 5, inequações do 2º grau; aula 6, problemas com
// inequações.
//
// Como na parte A, os itens pedem um número (quantos inteiros servem, o
// menor ou o maior que serve) ou uma escolha da solução escrita, em TeX.
// As bordas e as raízes são sorteadas primeiro, inteiras; as contas são
// montadas a partir delas. Nos problemas, os números são escolhidos para a
// borda às vezes não ser inteira, e a resposta é o inteiro de dentro.

// ---------------------------------------------------------------- ferramentas

const TEX: Record<Rel, string> = { '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge' }
const INV: Record<Rel, Rel> = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }
const IGUAL: Record<Rel, Rel> = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' }
const estrito = (r: Rel) => r === '<' || r === '>'

/** O número com o menos verdadeiro e a vírgula: −2,5. */
const num = (n: number) => (n < 0 ? `−${String(-n).replace('.', ',')}` : String(n).replace('.', ','))
/** O número em TeX: -2{,}5. */
const tex = (n: number) => String(n).replace('.', '{,}')
/** Dinheiro no texto: R$ 2,50; R$ 40. */
const rs = (v: number) => `R$ ${Number.isInteger(v) ? v : v.toFixed(2).replace('.', ',')}`
/** Número do texto, com vírgula: 2,5; 45. */
const dec = (v: number) => String(v).replace('.', ',')

/** k·x + q em TeX. */
function lin(k: number, q: number): string {
  const x = k === 0 ? '' : k === 1 ? 'x' : k === -1 ? '-x' : `${k}x`
  if (!x) return tex(q)
  return q === 0 ? x : `${x} ${q < 0 ? '-' : '+'} ${tex(Math.abs(q))}`
}
/** O fator (x − p) em TeX: '(x - 3)', '(x + 2)', 'x' (p = 0). */
const fator = (p: number) => (p === 0 ? 'x' : `(x ${p < 0 ? '+' : '-'} ${Math.abs(p)})`)
/** O fator com o menos verdadeiro, para o palco. */
const fatorTexto = (p: number) => fator(p).replace('-', '−')
/** x² + bx + c em TeX: 'x^2 - 7x + 10', 'x^2 - 9', 'x^2 - 4x'. */
function trinomio(b: number, c: number): string {
  let s = 'x^2'
  if (b !== 0) s += ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`
  if (c !== 0) s += ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`
  return s
}

/** O número com até duas casas, e "e pouco" se ele foi cortado: '24,5' ou '6,49 e pouco'. */
function corta(v: number): string {
  const c = Math.floor(v * 100 + 1e-9) / 100
  return `${dec(c)}${Math.abs(c - v) > 1e-9 ? ' e pouco' : ''}`
}

/** Uma reta de `de` a `ate`, de 1 em 1, com o zero marcado quando ele está dentro. */
const reta = (de: number, ate: number, extra: Record<string, unknown>, esboco: string): Visual => ({
  modelo: 'reta',
  estado: { de, ate, passo: 1, sinais: de < 0, marcas: [...new Set([de, ...(de < 0 && ate > 0 ? [0] : []), ate])], ...extra },
  esboco,
})

/** A ponta de um pedaço que começa em a: 'a < x' ou 'a \le x'. */
const deBaixo = (rel: Rel) => (rel === '>' ? '<' : '\\le')

// ---------------------------------------------------------------- aula 4: duas condições

export const duasN1: Gerador = {
  id: 'inequacoes-duas-n1',
  aula: 'AF.U5.A4',
  nivel: 1,
  gerar(r) {
    // x R1 a e x R2 b, R1 para cima (> ou ≥), R2 para baixo (< ou ≤). Às vezes não se sobrepõem.
    const r1: Rel = r.pick(['>', '≥'] as const)
    const r2: Rel = r.pick(['<', '≤'] as const)
    const sobrepoe = r.int(0, 3) > 0
    const a = r.int(-4, 3)
    const b = sobrepoe ? a + r.int(2, 5) : a - r.int(2, 4)
    const c1 = `x ${TEX[r1]} ${tex(a)}`
    const c2 = `x ${TEX[r2]} ${tex(b)}`
    const de = Math.min(a, b) - 2
    const visual = reta(de, Math.max(a, b) + 2, {
      intervalos: [
        { condicao: `x ${r1} ${num(a)}`, rotulo: `x ${r1} ${num(a)}` },
        { condicao: `x ${r2} ${num(b)}`, rotulo: `x ${r2} ${num(b)}` },
      ],
    }, `As duas faixas acima da reta: âmbar, x ${r1} ${num(a)}; azul, x ${r2} ${num(b)}. Sem a sobreposição pintada.`)
    const enunciado = `Que números servem a $\{${c1}}$ e a $\{${c2}}$ ao mesmo tempo?`
    const base = {
      enunciado,
      formato: 'escolha' as const,
      dicas: [
        'Com "e", o número tem de servir às duas. Procure onde as duas faixas se cobrem.',
        `A primeira vai do ${num(a)} para a direita; a segunda, do ${num(b)} para a esquerda.`,
        sobrepoe
          ? `Elas se cobrem do ${num(a)} ao ${num(b)}: $${tex(a)} ${deBaixo(r1)} x ${TEX[r2]} ${tex(b)}$.`
          : `O ${num(b)} fica antes do ${num(a)}: as faixas não se cobrem. Nenhum número serve.`,
      ] as [string, string, string],
      visual,
    }
    if (sobrepoe) {
      const certa = `$${tex(a)} ${deBaixo(r1)} x ${TEX[r2]} ${tex(b)}$`
      return {
        ...base,
        ...escolha(r, certa, [
          [`$${tex(a)} ${deBaixo(IGUAL[r1] as Rel)} x ${TEX[IGUAL[r2]]} ${tex(b)}$`, 'troca-estrito-e-com-igual'],
          ['Todos os números', 'junta-em-vez-de-sobrepor'],
          ['Nenhum número', undefined],
        ], false),
      }
    }
    return {
      ...base,
      ...escolha(r, 'Nenhum número', [
        ['Todos os números', 'junta-em-vez-de-sobrepor'],
        [`$${tex(b)} < x < ${tex(a)}$`, 'inequacao-sentido-trocado'],
        [`$${c2}$ ou $${c1}$`, 'junta-em-vez-de-sobrepor'],
      ], false),
    }
  },
}

export const duasN2: Gerador = {
  id: 'inequacoes-duas-n2',
  aula: 'AF.U5.A4',
  nivel: 2,
  gerar(r) {
    // p R1 ax + b R2 q: L R1 x R2 U, com L = (p − b)/a e U = (q − b)/a inteiros.
    const a = r.int(2, 4)
    const b = r.int(-5, 5)
    const L = r.int(-4, 3)
    const U = L + r.int(2, 5)
    const p = a * L + b
    const q = a * U + b
    const r1: Rel = r.pick(['<', '≤'] as const)
    const r2: Rel = r.pick(['<', '≤'] as const)
    const abertas = (estrito(r1) ? 1 : 0) + (estrito(r2) ? 1 : 0)
    const todos = U - L + 1
    const certa = todos - abertas
    const pares: [number, string][] = [
      ...(abertas ? ([[todos, 'inequacao-inclui-a-borda']] as [number, string][]) : ([[todos - 2, 'troca-estrito-e-com-igual']] as [number, string][])),
      [a * (U - L) + 1 - abertas, 'esquece-de-dividir'],
    ]
    return {
      enunciado: `Quantos números **inteiros** servem a $\{${tex(p)} ${TEX[r1]} ${lin(a, b)} ${TEX[r2]} ${tex(q)}}$?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: [
        'Faça a mesma conta nas três partes até sobrar só o x no meio.',
        `${b < 0 ? `Somando ${-b} às` : `Tirando ${b} das`} três: $${tex(p - b)} ${TEX[r1]} ${a}x ${TEX[r2]} ${tex(q - b)}$. Divida as três por ${a}.`,
        `$${tex(L)} ${TEX[r1]} x ${TEX[r2]} ${tex(U)}$: ${certa} inteiro${certa === 1 ? '' : 's'}.`,
      ],
    }
  },
}

export const duasN3: Gerador = {
  id: 'inequacoes-duas-n3',
  aula: 'AF.U5.A4',
  nivel: 3,
  gerar(r) {
    // a1x + b1 R1 c1 dá x R1 L (para cima); q − a2x R2 c2 dá x INV(R2) U (para baixo).
    const r1: Rel = r.pick(['>', '≥'] as const)
    const r2: Rel = r.pick(['>', '≥'] as const)
    const a1 = r.int(2, 4)
    const b1 = r.int(1, 8)
    const L = r.int(-4, 2)
    const c1 = a1 * L + b1
    const a2 = r.int(2, 4)
    const q = r.int(1, 9)
    const U = L + r.int(2, 6)
    const c2 = q - a2 * U
    const abertas = (estrito(r1) ? 1 : 0) + (estrito(r2) ? 1 : 0)
    const todos = U - L + 1
    const certa = todos - abertas
    const pares: [number, string][] = abertas ? [[todos, 'inequacao-inclui-a-borda']] : [[todos - 2, 'troca-estrito-e-com-igual']]
    return {
      enunciado: `Quantos números **inteiros** servem a $\{${lin(a1, b1)} ${TEX[r1]} ${tex(c1)}}$ e a $\{${tex(q)} - ${a2}x ${TEX[r2]} ${tex(c2)}}$?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: [
        'Resolva cada uma sozinha. Depois procure onde os dois pedaços se sobrepõem.',
        `A primeira dá $x ${TEX[r1]} ${tex(L)}$. Na segunda, ao dividir por −${a2}, o sinal se inverte.`,
        `A segunda dá $x ${TEX[INV[r2]]} ${tex(U)}$. Juntas: ${certa} inteiro${certa === 1 ? '' : 's'}.`,
      ],
    }
  },
}

// ---------------------------------------------------------------- aula 5: inequações do 2º grau

export const segundoN1: Gerador = {
  id: 'inequacoes-2grau-n1',
  aula: 'AF.U5.A5',
  nivel: 1,
  gerar(r) {
    // (x − p)(x − q) < 0 (entre as raízes) ou > 0 (fora).
    const p = r.int(-4, 3)
    const q = p + r.int(2, 5)
    const menor = r.int(0, 1) === 0
    const rel: Rel = menor ? '<' : '>'
    const dentro = `$${tex(p)} < x < ${tex(q)}$`
    const fora = `$x < ${tex(p)}$ ou $x > ${tex(q)}$`
    const prod = `${fator(p)}${fator(q)}`
    const visual = reta(p - 2, q + 2, {
      regioes: [{ ate: p, sinal: '+' }, { de: p, ate: q, sinal: '−' }, { de: q, sinal: '+' }],
      comparacao: `${fatorTexto(p)}${fatorTexto(q)} ${rel} 0`,
    }, `Os sinais do produto em cada pedaço, + − +, com traços fortes no ${num(p)} e no ${num(q)}, sem nada pintado.`)
    return {
      enunciado: `Qual é a solução de $\{${prod} ${rel} 0}$?`,
      formato: 'escolha',
      ...escolha(r, menor ? dentro : fora, [
        [menor ? fora : dentro, 'produto-negativo-fora-das-raizes'],
        [menor ? `$x < ${tex(p)}$` : `$x > ${tex(q)}$`, 'cada-fator-com-o-sinal'],
        [`$x = ${tex(p)}$ ou $x = ${tex(q)}$`, 'inequacao-como-equacao'],
      ], false),
      dicas: [
        `O produto só troca de sinal onde zera: no ${num(p)} e no ${num(q)}.`,
        `Teste um número do meio, como o ${num(p + 1)}: os fatores dão 1 e ${num(p + 1 - q)}, e o produto é negativo.`,
        `${menor ? 'Menor' : 'Maior'} que zero: ${menor ? 'o pedaço do meio' : 'os dois pedaços de fora'}.`,
      ],
      visual,
    }
  },
}

export const segundoN2: Gerador = {
  id: 'inequacoes-2grau-n2',
  aula: 'AF.U5.A5',
  nivel: 2,
  gerar(r) {
    // x² R m²: entre −m e m (< e ≤) ou fora (> e ≥).
    const m = r.int(2, 7)
    const rel = r.pick(['<', '>', '≤', '≥'] as const)
    const k = m * m
    const t = TEX[rel]
    const ig = TEX[IGUAL[rel]]
    const entre = (s: string) => `$${-m} ${s} x ${s} ${m}$`
    const lados = (de: string, para: string) => `$x ${de} ${-m}$ ou $x ${para} ${m}$`
    const menor = rel === '<' || rel === '≤'
    const certa = menor ? entre(t) : lados(TEX[INV[rel]], t)
    const erradas: [string, string | undefined][] = menor
      ? [[`$x ${t} ${m}$`, 'quadrado-menor-so-positivo'], [estrito(rel) ? lados('<', '>') : lados('\\le', '\\ge'), 'produto-negativo-fora-das-raizes'], [entre(ig), 'troca-estrito-e-com-igual']]
      : [[`$x ${t} ${m}$`, 'quadrado-menor-so-positivo'], [entre(TEX[INV[rel]]), 'produto-negativo-fora-das-raizes'], [lados(TEX[INV[IGUAL[rel]]], ig), 'troca-estrito-e-com-igual']]
    return {
      enunciado: `Qual é a solução de $\{x^2 ${t} ${k}}$?`,
      formato: 'escolha',
      ...escolha(r, certa, erradas, false),
      dicas: [
        `$x^2 = ${k}$ tem duas raízes: ${m} e −${m}. O sinal só muda nelas.`,
        `Teste o 0 (${menor ? 'serve' : 'não serve'}) e o −${m + 2}: $(-${m + 2})^2 = ${(m + 2) ** 2}$ (${menor ? 'não serve' : 'serve'}).`,
        `${menor ? 'Serve o pedaço entre −' + m + ' e ' + m : 'Servem os dois pedaços de fora'}: ${certa}.`,
      ],
    }
  },
}

export const segundoN3: Gerador = {
  id: 'inequacoes-2grau-n3',
  aula: 'AF.U5.A5',
  nivel: 3,
  gerar(r) {
    // x² + bx + c R 0, com raízes inteiras p < q; R é < ou ≤. Quantos inteiros servem?
    const p = r.int(-5, 3)
    const q = p + r.int(2, 6)
    const rel: Rel = r.pick(['<', '≤'] as const)
    const b = -(p + q)
    const c = p * q
    const certa = rel === '<' ? q - p - 1 : q - p + 1
    const pares: [number, string][] = rel === '<' ? [[q - p + 1, 'inequacao-inclui-a-borda']] : [[q - p - 1, 'troca-estrito-e-com-igual']]
    pares.push([2, 'inequacao-como-equacao'])
    return {
      enunciado: `Quantos números **inteiros** servem a $\{${trinomio(b, c)} ${TEX[rel]} 0}$?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: [
        'Fatore e ache as raízes. Depois teste um número de cada pedaço.',
        `$${fator(p)}${fator(q)} ${TEX[rel]} 0$: as raízes são ${num(p)} e ${num(q)}, e o pedaço do meio é o negativo.`,
        `$${tex(p)} ${TEX[rel]} x ${TEX[rel]} ${tex(q)}$: ${certa} inteiro${certa === 1 ? '' : 's'}.`,
      ],
    }
  },
}

// ---------------------------------------------------------------- aula 6: problemas com inequações

/** Frases de limite: o texto (com N no lugar do número), a letra e o sinal. */
const FRASES: { frase: string; x: string; rel: Rel; de: [number, number] }[] = [
  { frase: 'A mala pode ter **no máximo** N kg.', x: 'o peso da mala, em kg', rel: '≤', de: [10, 32] },
  { frase: 'A meia-entrada é para crianças de **até** N anos.', x: 'a idade, em anos', rel: '≤', de: [10, 14] },
  { frase: 'O desconto vale para compras de **pelo menos** R$ N.', x: 'o valor da compra, em reais', rel: '≥', de: [50, 200] },
  { frase: 'A receita pede **no mínimo** N ovos.', x: 'o número de ovos', rel: '≥', de: [2, 6] },
  { frase: 'O frete é grátis para compras de **mais de** R$ N.', x: 'o valor da compra, em reais', rel: '>', de: [80, 150] },
  { frase: 'A turma tem **menos de** N alunos.', x: 'o número de alunos', rel: '<', de: [25, 40] },
  { frase: 'A conta de luz não pode **passar de** R$ N.', x: 'o valor da conta, em reais', rel: '≤', de: [100, 300] },
  { frase: 'O remédio deve ficar **abaixo de** N °C.', x: 'a temperatura, em °C', rel: '<', de: [20, 30] },
]

export const problemaN1: Gerador = {
  id: 'inequacoes-problema-n1',
  aula: 'AF.U5.A6',
  nivel: 1,
  gerar(r) {
    const f = r.pick(FRASES)
    const n = r.int(f.de[0], f.de[1])
    const rel = f.rel
    return {
      enunciado: `${f.frase.replace('N', String(n))} Com x ${f.x}, qual é a conta?`,
      formato: 'escolha',
      ...escolha(r, `x ${TEX[rel]} ${n}`, [
        [`x ${TEX[IGUAL[rel]]} ${n}`, estrito(rel) ? 'inequacao-inclui-a-borda' : 'traduz-sem-o-igual'],
        [`x ${TEX[INV[rel]]} ${n}`, 'inequacao-sentido-trocado'],
        [`x = ${n}`, 'inequacao-como-equacao'],
      ]),
      dicas: [
        'No máximo e até: ≤. Pelo menos e no mínimo: ≥. Mais de: >. Menos de: <.',
        `O próprio ${n} serve? ${estrito(rel) ? `Não: a frase deixa o ${n} de fora.` : `Sim: a frase aceita o ${n}.`}`,
        `$x ${TEX[rel]} ${n}$.`,
      ],
    }
  },
}

export const problemaN2: Gerador = {
  id: 'inequacoes-problema-n2',
  aula: 'AF.U5.A6',
  nivel: 2,
  gerar(r) {
    // f + g·x ≤ T: o maior inteiro. A borda (T − f)/g às vezes não é inteira.
    const ctx = r.int(0, 2)
    const g = ctx === 2 ? r.pick([35, 40, 45, 50, 60]) : r.pick([2, 2.5, 3, 3.5, 4, 5])
    const f = ctx === 2 ? r.int(60, 95) : r.int(3, 12)
    const borda = r.int(ctx === 2 ? 5 : 8, ctx === 2 ? 12 : 30)
    // O total: f + g·borda (a borda é exata) ou um pouco mais, sem chegar a mais uma unidade.
    const exata = r.int(0, 2) === 0
    const passo = ctx === 2 ? 1 : 0.5
    const sobra = exata ? 0 : passo * r.int(1, Math.round(g / passo) - 1)
    // No elevador, o limite é redondo (de 50 em 50 kg) e a borda sai do que der.
    const T = ctx === 2 ? 50 * Math.ceil((f + g * borda + sobra) / 50) : f + g * borda + sobra
    const lim = (T - f) / g
    const certa = Math.floor(lim + 1e-9)
    const pares: [number, string][] = [
      ...(Number.isInteger(lim) ? ([[certa - 1, 'traduz-sem-o-igual']] as [number, string][]) : ([[certa + 1, 'arredonda-a-borda']] as [number, string][])),
      [Math.floor(T / g + 1e-9), 'esquece-valor-fixo'],
    ]
    const dicas = (custo: string): [string, string, string] => [
      `"No máximo" e "até" viram ≤: $${custo} \\le ${tex(T)}$.`,
      `Tire ${dec(f)} dos dois lados e divida por ${dec(g)}: x vai até ${corta(lim)}.`,
      `Fica o inteiro de dentro: ${certa}. Confira: ${dec(f)} + ${dec(g)} · ${certa} = ${dec(Math.round((f + g * certa) * 100) / 100)}.`,
    ]
    if (ctx === 0)
      return {
        enunciado: `Um táxi cobra **${rs(f)}** mais **${rs(g)}** por km. Você tem **${rs(T)}**. Até quantos km inteiros dá para andar?`,
        formato: 'numero',
        resposta: certa,
        erros: mapa(certa, pares),
        dicas: dicas(`${tex(f)} + ${tex(g)}x`),
      }
    if (ctx === 1)
      return {
        enunciado: `O estacionamento cobra **${rs(f)}** de entrada e **${rs(g)}** por hora. Você quer gastar **no máximo ${rs(T)}**. Quantas horas inteiras, no máximo?`,
        formato: 'numero',
        resposta: certa,
        erros: mapa(certa, pares),
        dicas: dicas(`${tex(f)} + ${tex(g)}x`),
      }
    return {
      enunciado: `O elevador leva **até ${dec(T)} kg**. O operador pesa **${f} kg** e cada caixa, **${g} kg**. Quantas caixas, no máximo?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: dicas(`${f} + ${g}x`),
    }
  },
}

export const problemaN3: Gerador = {
  id: 'inequacoes-problema-n3',
  aula: 'AF.U5.A6',
  nivel: 3,
  gerar(r) {
    if (r.int(0, 1) === 0) {
      // A média de 3 provas: (a + b + x)/3 ≥ m, x ≥ 3m − a − b.
      const m = r.int(5, 7)
      const certa = r.int(1, 9)
      const somaAB = 3 * m - certa
      const a = r.int(Math.max(1, somaAB - 10), Math.min(10, somaAB - 1))
      const b = somaAB - a
      return {
        enunciado: `Você tirou **${a}** e **${b}**. A média das 3 provas tem de ser **pelo menos ${m}**. Qual é a menor nota que serve na terceira?`,
        formato: 'numero',
        resposta: certa,
        erros: mapa(certa, [
          [certa + 1, 'traduz-sem-o-igual'],
          [m, 'media-esquece-valores'],
        ]),
        dicas: [
          `Com x a terceira nota: $\\dfrac{${a} + ${b} + x}{3} \\ge ${m}$.`,
          `Multiplique os dois lados por 3: $${a + b} + x \\ge ${3 * m}$.`,
          `$x \\ge ${certa}$. Com ${certa}, a média é ${3 * m} ÷ 3 = ${m}, e serve.`,
        ],
      }
    }
    // O lucro dos bolos: (p − c)·x − F ≥ L, x ≥ (L + F)/(p − c). O menor inteiro.
    const ganho = r.int(4, 9)
    const custo = r.int(3, 8)
    const preco = custo + ganho
    const F = 10 * r.int(3, 12)
    const L = 50 * r.int(2, 8)
    const lim = (L + F) / ganho
    const certa = Math.ceil(lim - 1e-9)
    const pares: [number, string][] = [
      ...(Number.isInteger(lim) ? ([[certa + 1, 'traduz-sem-o-igual']] as [number, string][]) : ([[certa - 1, 'arredonda-a-borda']] as [number, string][])),
      [Math.ceil(L / ganho - 1e-9), 'esquece-valor-fixo'],
    ]
    return {
      enunciado: `Cada bolo sai a **${rs(preco)}** e custa **${rs(custo)}** para fazer. As formas custaram **${rs(F)}**. Quantos bolos, no mínimo, para lucrar **pelo menos ${rs(L)}**?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: [
        `Cada bolo deixa ${rs(ganho)}. Com x bolos, o lucro é $${ganho}x - ${F}$.`,
        `"Pelo menos" vira ≥: $${ganho}x - ${F} \\ge ${L}$, e $${ganho}x \\ge ${L + F}$.`,
        `x tem de chegar a ${corta(lim)}. ${Number.isInteger(lim) ? 'Bastam' : 'Fica o inteiro de dentro:'} ${certa} bolos.`,
      ],
    }
  },
}

export const GERADORES_AF_U05B: Gerador[] = [
  duasN1,
  duasN2,
  duasN3,
  segundoN1,
  segundoN2,
  segundoN3,
  problemaN1,
  problemaN2,
  problemaN3,
]
