import type { Gerador, Item, Rng, Visual } from '@/lib/formation/schema'

// Exercícios da unidade 5 de Álgebra e Funções, parte A. Aula 1,
// desigualdades e intervalos; aula 2, resolver uma inequação; aula 3,
// multiplicar por negativo.
//
// O teclado só digita números. Por isso os itens pedem o menor ou o maior
// inteiro que serve, quantos inteiros cabem num pedaço, ou uma escolha (a
// solução escrita, em TeX). A borda é sorteada primeiro, inteira (ou com
// meio, no nível 3 da aula 1), e as contas são montadas a partir dela.
// No TeX, o menos é o hífen; no texto e no palco, o menos verdadeiro.

// ---------------------------------------------------------------- ferramentas

export type Rel = '<' | '>' | '≤' | '≥'
const RELS: Rel[] = ['<', '>', '≤', '≥']
const TEX: Record<Rel, string> = { '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge' }
const INV: Record<Rel, Rel> = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }
/** O mesmo sentido, com ou sem o igual: < e ≤, > e ≥. */
const IGUAL: Record<Rel, Rel> = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' }
const estrito = (r: Rel) => r === '<' || r === '>'
const paraCima = (r: Rel) => r === '>' || r === '≥'

/** O número como se escreve no texto, com o menos verdadeiro e a vírgula: −2,5. */
const num = (n: number) => (n < 0 ? `−${String(-n).replace('.', ',')}` : String(n).replace('.', ','))
/** O número em TeX: -2{,}5. */
const tex = (n: number) => String(n).replace('.', '{,}')

/** k·x + q em TeX: 'x + 2', '-3x - 5', '4'. */
function lin(k: number, q: number): string {
  const x = k === 0 ? '' : k === 1 ? 'x' : k === -1 ? '-x' : `${k}x`
  if (!x) return tex(q)
  return q === 0 ? x : `${x} ${q < 0 ? '-' : '+'} ${tex(Math.abs(q))}`
}
/** q − k·x em TeX (o número primeiro): '5 - 3x'. */
const numMenos = (q: number, k: number) => `${tex(q)} - ${k === 1 ? '' : k}x`
/** k·x + q com o menos verdadeiro, para o palco. */
const linTexto = (k: number, q: number) => lin(k, q).replace(/-/g, '−').replace(/\{,\}/g, ',')

/** Tirar q dos dois lados, dito em palavras: 'tirando 5', 'somando 5' (q = −5). */
const tirando = (q: number) => (q < 0 ? `somando ${-q}` : `tirando ${q}`)

/** O menor (> e ≥) ou o maior (< e ≤) inteiro de x R b. */
const inteiroDe = (r: Rel, b: number) => (r === '>' ? Math.floor(b) + 1 : r === '≥' ? Math.ceil(b) : r === '<' ? Math.ceil(b) - 1 : Math.floor(b)) || 0
const pede = (r: Rel) => (paraCima(r) ? 'menor' : 'maior')

/**
 * Erros previsíveis (como o aluno digitaria), sem a certa, sem valores que
 * não são inteiros e sem repetir: o primeiro par de um valor é o que vale.
 */
export function mapa(certa: number, pares: [number, string][]): Record<string, string> {
  const erros: Record<string, string> = {}
  for (const [valor, erro] of pares) {
    if (!Number.isInteger(valor) || valor === certa) continue
    const k = num(valor)
    if (!(k in erros)) erros[k] = erro
  }
  return erros
}

/**
 * As opções de uma escolha, cada uma em TeX ($...$ por fora): a certa num
 * lugar sorteado e as erradas na ordem dada, sem repetir. Os erros apontam
 * para o índice de cada errada que tem um erro comum.
 */
export function escolha(r: Rng, certa: string, erradas: [string, string | undefined][], emTex = true): Pick<Item, 'opcoes' | 'resposta' | 'erros'> {
  const vistas = new Set([certa])
  const outras = erradas.filter(([t]) => (vistas.has(t) ? false : (vistas.add(t), true)))
  const pos = r.int(0, outras.length)
  const textos = outras.map(([t]) => t)
  textos.splice(pos, 0, certa)
  const erros: Record<string, string> = {}
  textos.forEach((t, i) => {
    const e = outras.find(([o]) => o === t)?.[1]
    if (i !== pos && e) erros[String(i)] = e
  })
  return { opcoes: textos.map((t) => (emTex ? `$${t}$` : t)), resposta: pos, erros }
}

/** Uma reta de `de` a `ate`, de 1 em 1. */
const reta = (de: number, ate: number, extra: Record<string, unknown>, esboco: string): Visual => ({
  modelo: 'reta',
  estado: { de, ate, passo: 1, sinais: de < 0, marcas: [...new Set([de, ...(de < 0 && ate > 0 ? [0] : []), ate])], ...extra },
  esboco,
})

// ---------------------------------------------------------------- aula 1: desigualdades e intervalos

export const intervaloN1: Gerador = {
  id: 'inequacoes-intervalo-n1',
  aula: 'AF.U5.A1',
  nivel: 1,
  gerar(r) {
    // Qual número serve a x R k? Uma só opção serve.
    const rel = r.pick(RELS)
    const k = r.int(1, 8)
    const cima = paraCima(rel)
    const dentro = (d: number) => (cima ? k + d : k - d)
    const fora = (d: number) => (cima ? k - d : k + d)
    const certa = !estrito(rel) && r.int(0, 1) === 0 ? k : dentro(r.int(1, 3))
    const erradas: [string, string | undefined][] = estrito(rel)
      ? [[num(k), 'inequacao-inclui-a-borda'], [num(fora(r.int(1, 2))), 'inequacao-sentido-trocado'], [num(fora(r.int(3, 4))), undefined]]
      : [[num(fora(1)), 'inequacao-sentido-trocado'], [num(fora(r.int(2, 3))), undefined], [num(fora(r.int(4, 5))), undefined]]
    const cond = `x ${rel} ${k}`
    return {
      enunciado: `Qual destes números serve a $\{x ${TEX[rel]} ${k}}$?`,
      formato: 'escolha',
      ...escolha(r, num(certa), erradas, false),
      dicas: [
        `Ponha cada número no lugar do x e veja se a comparação fica verdadeira.`,
        `${cima ? 'Maiores' : 'Menores'} que ${k} ficam ${cima ? 'à direita' : 'à esquerda'} do ${k}. ${estrito(rel) ? `O ${k} não entra: bolinha vazia.` : `O ${k} entra: bolinha cheia.`}`,
        `Serve o ${num(certa)}: $${tex(certa)} ${TEX[rel]} ${k}$.`,
      ],
      visual: reta(k - 6, k + 6, { intervalos: [cond], comparacao: cond }, `A faixa de ${cond} na reta, com a bolinha ${estrito(rel) ? 'vazia' : 'cheia'} no ${k}.`),
    }
  },
}

export const intervaloN2: Gerador = {
  id: 'inequacoes-intervalo-n2',
  aula: 'AF.U5.A1',
  nivel: 2,
  gerar(r) {
    // Quantos inteiros cabem em a R1 x R2 b (R1 e R2 são < ou ≤)?
    const a = r.int(-6, 2)
    const b = a + r.int(3, 8)
    const r1: Rel = r.pick(['<', '≤'] as const)
    const r2: Rel = r.pick(['<', '≤'] as const)
    const abertas = (estrito(r1) ? 1 : 0) + (estrito(r2) ? 1 : 0)
    const todos = b - a + 1
    const certa = todos - abertas
    const pares: [number, string][] = abertas ? [[todos, 'inequacao-inclui-a-borda']] : [[todos - 2, 'troca-estrito-e-com-igual']]
    if (abertas === 1) pares.push([todos - 2, 'troca-estrito-e-com-igual'])
    const pontas = [estrito(r1) ? `o ${num(a)} fica de fora` : `o ${num(a)} entra`, estrito(r2) ? `o ${num(b)} fica de fora` : `o ${num(b)} entra`]
    return {
      enunciado: `Quantos números **inteiros** servem a $\{${tex(a)} ${TEX[r1]} x ${TEX[r2]} ${tex(b)}}$?`,
      formato: 'numero',
      resposta: certa,
      erros: mapa(certa, pares),
      dicas: [
        'Desenhe o pedaço na reta e olhe as duas pontas: bolinha vazia ou cheia?',
        `Nas pontas: ${pontas[0]}; ${pontas[1]}.`,
        `De ${num(a)} a ${num(b)} são ${todos} inteiros. ${abertas ? `Sem ${abertas === 1 ? 'a ponta vazia' : 'as duas pontas'}, ` : 'Com as duas pontas, '}${certa}.`,
      ],
    }
  },
}

export const intervaloN3: Gerador = {
  id: 'inequacoes-intervalo-n3',
  aula: 'AF.U5.A1',
  nivel: 3,
  gerar(r) {
    // O menor (> e ≥) ou o maior (< e ≤) inteiro de x R b, com a borda decimal ou inteira.
    const rel = r.pick(RELS)
    const meio = r.int(0, 2) > 0
    const b = meio ? r.int(-7, 6) + 0.5 : r.int(-8, 8)
    const certa = inteiroDe(rel, b)
    const cima = paraCima(rel)
    const pares: [number, string][] = meio
      ? [[cima ? certa - 1 : certa + 1, b < 0 ? 'compara-decimais-negativos-sem-o-sinal' : 'arredonda-a-borda']]
      : estrito(rel)
        ? [[b, 'inequacao-inclui-a-borda'], [cima ? b - 1 : b + 1, 'inequacao-sentido-trocado']]
        : [[cima ? b + 1 : b - 1, 'troca-estrito-e-com-igual']]
    return {
      enunciado: `Qual é o **${pede(rel)} número inteiro** que serve a $\{x ${TEX[rel]} ${tex(b)}}$?`,
      formato: 'numero',
      resposta: certa,
      sinal: true,
      erros: mapa(certa, pares),
      dicas: [
        `Os números que servem ficam ${cima ? 'à direita' : 'à esquerda'} do ${num(b)}.`,
        meio
          ? `O ${num(b)} não é inteiro. Que inteiro vem logo ${cima ? 'depois' : 'antes'} dele na reta?`
          : estrito(rel)
            ? `O ${num(b)} não entra: ${num(b)} ${rel} ${num(b)} é falso.`
            : `O ${num(b)} entra: ${num(b)} é igual a ${num(b)}.`,
        `O ${pede(rel)} inteiro é ${num(certa)}.`,
      ],
    }
  },
}

// ---------------------------------------------------------------- aula 2: resolver uma inequação

export const resolverN1: Gerador = {
  id: 'inequacoes-resolver-n1',
  aula: 'AF.U5.A2',
  nivel: 1,
  gerar(r) {
    // ax + b R c, com a, b e a borda positivos.
    const rel = r.pick(RELS)
    const a = r.int(1, 4)
    const b = r.int(1, 9)
    const borda = r.int(1, 8)
    const c = a * borda + b
    const erradas: [string, string | undefined][] = [
      [`x ${TEX[INV[rel]]} ${borda}`, 'inequacao-sentido-trocado'],
      [`x = ${borda}`, 'inequacao-como-equacao'],
    ]
    if (a > 1) erradas.push([`x ${TEX[rel]} ${c - b}`, 'esquece-de-dividir'])
    if ((c + b) % a === 0) erradas.push([`x ${TEX[rel]} ${(c + b) / a}`, 'desfaz-com-a-mesma-operacao'])
    erradas.push([`x ${TEX[IGUAL[rel]]} ${borda}`, 'troca-estrito-e-com-igual'])
    const desce = paraCima(rel) ? 'esquerda' : 'direita'
    const visual: Visual = {
      modelo: 'balanca',
      estado: { esquerda: { x: a, n: b }, direita: { n: c }, inclina: desce, inequacao: true, mostraEquacao: true },
      esboco: `A balança com ${a} caixa(s) e ${b} pesos contra ${c} pesos, pendendo para a ${desce}. Embaixo, ${linTexto(a, b)} ${rel} ${c}.`,
    }
    return {
      enunciado: `Resolva $\{${lin(a, b)} ${TEX[rel]} ${c}}$.`,
      formato: 'escolha',
      ...escolha(r, `x ${TEX[rel]} ${borda}`, erradas.slice(0, 3)),
      dicas: [
        'Resolva como a equação: a mesma conta dos dois lados mantém o sinal.',
        `Tire ${b} dos dois lados: $${lin(a, 0)} ${TEX[rel]} ${c - b}$.${a > 1 ? ` Depois divida por ${a}.` : ''}`,
        `$x ${TEX[rel]} ${borda}$. Confira: um número de dentro e um de fora.`,
      ],
      visual,
    }
  },
}

export const resolverN2: Gerador = {
  id: 'inequacoes-resolver-n2',
  aula: 'AF.U5.A2',
  nivel: 2,
  gerar(r) {
    // ax + b R cx + d, com a > c: sobra (a − c)x R d − b. O menor ou o maior inteiro.
    const rel = r.pick(RELS)
    const c = r.int(1, 3)
    const k = r.int(1, 4)
    const a = c + k
    const borda = r.int(-5, 8)
    const b = r.int(1, 9)
    const d = b + k * borda
    const certa = inteiroDe(rel, borda)
    const cima = paraCima(rel)
    const pares: [number, string][] = estrito(rel)
      ? [[borda, 'inequacao-inclui-a-borda'], [cima ? borda - 1 : borda + 1, 'inequacao-sentido-trocado']]
      : [[cima ? borda + 1 : borda - 1, 'troca-estrito-e-com-igual'], [cima ? borda - 1 : borda + 1, 'inequacao-sentido-trocado']]
    return {
      enunciado: `Qual é o **${pede(rel)} número inteiro** que serve a $\{${lin(a, b)} ${TEX[rel]} ${lin(c, d)}}$?`,
      formato: 'numero',
      resposta: certa,
      sinal: true,
      erros: mapa(certa, pares),
      dicas: [
        'Junte os x de um lado e os números do outro, com a mesma conta dos dois lados.',
        `Tirando ${c === 1 ? 'x' : `${c}x`} e ${b} dos dois lados: $${lin(k, 0)} ${TEX[rel]} ${tex(d - b)}$.`,
        `$x ${TEX[rel]} ${tex(borda)}$. O ${pede(rel)} inteiro é ${num(certa)}.`,
      ],
    }
  },
}

export const resolverN3: Gerador = {
  id: 'inequacoes-resolver-n3',
  aula: 'AF.U5.A2',
  nivel: 3,
  gerar(r) {
    // a(x + q) R bx + d, com a > b ≥ 0: sobra (a − b)x R d − aq.
    const rel = r.pick(RELS)
    const a = r.int(2, 4)
    const b = r.int(0, a - 1)
    const k = a - b
    let q = r.int(-5, 5)
    if (q === 0) q = 2
    const borda = r.int(-4, 8)
    const d = a * q + k * borda
    const certa = inteiroDe(rel, borda)
    const cima = paraCima(rel)
    // Sem distribuir o a no q: kx R d − q.
    const semDistribuir = (d - q) / k
    const pares: [number, string][] = [
      ...(estrito(rel) ? ([[borda, 'inequacao-inclui-a-borda']] as [number, string][]) : []),
      [inteiroDe(rel, semDistribuir), 'multiplica-so-um-termo'],
      [cima ? certa - 1 : certa + 1, 'inequacao-sentido-trocado'],
    ]
    const esq = `${a}(x ${q < 0 ? '-' : '+'} ${Math.abs(q)})`
    return {
      enunciado: `Qual é o **${pede(rel)} número inteiro** que serve a $\{${esq} ${TEX[rel]} ${lin(b, d)}}$?`,
      formato: 'numero',
      resposta: certa,
      sinal: true,
      erros: mapa(certa, pares),
      dicas: [
        `Primeiro, a distributiva: o ${a} multiplica o x e o ${num(q)}.`,
        `$${lin(a, a * q)} ${TEX[rel]} ${lin(b, d)}$. Junte os x de um lado e os números do outro.`,
        `${k === 1 ? '' : `$${lin(k, 0)} ${TEX[rel]} ${tex(d - a * q)}$, e `}$x ${TEX[rel]} ${tex(borda)}$. O ${pede(rel)} inteiro é ${num(certa)}.`,
      ],
    }
  },
}

// ---------------------------------------------------------------- aula 3: multiplicar por negativo

export const negativoN1: Gerador = {
  id: 'inequacoes-negativo-n1',
  aula: 'AF.U5.A3',
  nivel: 1,
  gerar(r) {
    const rel = r.pick(RELS)
    let k = r.int(-5, 5)
    if (k === 0) k = 3
    if (r.int(0, 1) === 0) {
      // x R k vezes −1: −x INV(R) −k.
      const cond = `x ${rel} ${num(k)}`
      return {
        enunciado: `Multiplique os dois lados de $\{x ${TEX[rel]} ${tex(k)}}$ por −1. Como fica?`,
        formato: 'escolha',
        ...escolha(r, `-x ${TEX[INV[rel]]} ${tex(-k)}`, [
          [`-x ${TEX[rel]} ${tex(-k)}`, 'nao-inverte-com-negativo'],
          [`-x ${TEX[INV[rel]]} ${tex(k)}`, 'esquece-sinal-do-resultado'],
          [`x ${TEX[INV[rel]]} ${tex(-k)}`, undefined],
        ]),
        dicas: [
          'Multiplicar por −1 espelha a reta em torno do zero: quem estava à direita vai para a esquerda.',
          `Os dois lados trocam de sinal: x vira −x, e ${num(k)} vira ${num(-k)}. E o sinal da comparação?`,
          `O sinal se inverte: $-x ${TEX[INV[rel]]} ${tex(-k)}$.`,
        ],
        visual: reta(-6, 6, { intervalos: [cond], espelhado: false }, `A faixa de ${cond} na reta de −6 a 6, antes do espelho.`),
      }
    }
    // −x R k: x INV(R) −k.
    return {
      enunciado: `Se $\{-x ${TEX[rel]} ${tex(k)}}$, então...`,
      formato: 'escolha',
      ...escolha(r, `x ${TEX[INV[rel]]} ${tex(-k)}`, [
        [`x ${TEX[rel]} ${tex(-k)}`, 'nao-inverte-com-negativo'],
        [`x ${TEX[INV[rel]]} ${tex(k)}`, 'esquece-sinal-do-resultado'],
        [`x ${TEX[rel]} ${tex(k)}`, undefined],
      ]),
      dicas: [
        'Para tirar o menos do x, multiplique os dois lados por −1.',
        `−x vira x, e ${num(k)} vira ${num(-k)}. Multiplicar por −1 inverte o sinal.`,
        `$x ${TEX[INV[rel]]} ${tex(-k)}$. Teste um número para conferir.`,
      ],
    }
  },
}

export const negativoN2: Gerador = {
  id: 'inequacoes-negativo-n2',
  aula: 'AF.U5.A3',
  nivel: 2,
  gerar(r) {
    // q − ax R c (ou −ax + q R c), com a > 0: x INV(R) borda.
    const rel = r.pick(RELS)
    const a = r.int(2, 5)
    let borda = r.int(-5, 6)
    if (borda === 0) borda = -2
    const q = r.int(-6, 9)
    const c = q - a * borda
    const lado = r.int(0, 1) === 0 ? numMenos(q, a) : lin(-a, q)
    return {
      enunciado: `Resolva $\{${lado} ${TEX[rel]} ${tex(c)}}$.`,
      formato: 'escolha',
      ...escolha(r, `x ${TEX[INV[rel]]} ${tex(borda)}`, [
        [`x ${TEX[rel]} ${tex(borda)}`, 'nao-inverte-com-negativo'],
        [`x ${TEX[INV[rel]]} ${tex(-borda)}`, 'esquece-sinal-do-resultado'],
        [`x ${TEX[rel]} ${tex(-borda)}`, undefined],
      ]),
      dicas: [
        'Tire o número dos dois lados. Na hora de dividir, olhe o sinal do número que divide.',
        `${tirando(q).replace(/^./, (c) => c.toUpperCase())} dos dois lados: $${lin(-a, 0)} ${TEX[rel]} ${tex(c - q)}$. Agora divida por −${a}.`,
        `Dividir por −${a} inverte o sinal: $x ${TEX[INV[rel]]} ${tex(borda)}$.`,
      ],
    }
  },
}

export const negativoN3: Gerador = {
  id: 'inequacoes-negativo-n3',
  aula: 'AF.U5.A3',
  nivel: 3,
  gerar(r) {
    // ax + b R cx + d, com c > a: sobra −kx R d − b, e x INV(R) borda.
    const rel = r.pick(RELS)
    const a = r.int(1, 3)
    const k = r.int(1, 4)
    const c = a + k
    const borda = r.int(-5, 7)
    const b = r.int(-6, 9)
    const d = b - k * borda
    const fim = INV[rel]
    const certa = inteiroDe(fim, borda)
    // Sem inverter, sobra x R borda, e o aluno dá o inteiro do outro lado da borda.
    const pares: [number, string][] = [
      [inteiroDe(rel, borda), 'nao-inverte-com-negativo'],
      ...(estrito(fim) ? ([[borda, 'inequacao-inclui-a-borda']] as [number, string][]) : []),
      [paraCima(fim) ? certa - 1 : certa + 1, 'nao-inverte-com-negativo'],
    ]
    return {
      enunciado: `Qual é o **${pede(fim)} número inteiro** que serve a $\{${lin(a, b)} ${TEX[rel]} ${lin(c, d)}}$?`,
      formato: 'numero',
      resposta: certa,
      sinal: true,
      erros: mapa(certa, pares),
      dicas: [
        'Junte os x de um lado. Se sobrar um x negativo, ao dividir o sinal se inverte.',
        `Tirando ${c}x e ${b < 0 ? `somando ${-b}` : `${b}`} dos dois lados: $${lin(-k, 0)} ${TEX[rel]} ${tex(d - b)}$. Divida por −${k}.`,
        `O sinal se inverte: $x ${TEX[fim]} ${tex(borda)}$. O ${pede(fim)} inteiro é ${num(certa)}.`,
      ],
    }
  },
}

export const GERADORES_AF_U05A: Gerador[] = [
  intervaloN1,
  intervaloN2,
  intervaloN3,
  resolverN1,
  resolverN2,
  resolverN3,
  negativoN1,
  negativoN2,
  negativoN3,
]
