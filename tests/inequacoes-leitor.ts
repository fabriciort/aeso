import { expect } from 'vitest'

// Um leitor pequeno de condições em TeX, só para os testes da unidade 5 de
// Álgebra e Funções. Ele não usa o código do player nem o dos geradores:
// lê a condição e devolve uma função que diz se um número serve.
//
// Entende somas, subtrações, números com vírgula ({,}), x, parênteses,
// multiplicação por justaposição (2x, 3(x - 1), (x - 2)(x + 3)), x^2,
// \dfrac{a}{b} e cadeias de comparação (-1 \le 2x + 1 < 7). Uma opção de
// escolha pode juntar condições com "ou" e "e" fora do TeX, ou ser "Todos
// os números" ou "Nenhum número".

type F = (x: number) => number
const REL = /(≤|≥|<|>|=)/

function normaliza(tex: string): string {
  return tex
    .replace(/\\le\b/g, '≤')
    .replace(/\\ge\b/g, '≥')
    .replace(/\{,\}/g, '.')
    .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
}

/** Lê uma expressão: devolve a função de x. */
export function expressao(src: string): F {
  let i = 0
  const s = src
  const olha = () => s[i]
  const erro = (o: string) => {
    throw new Error(`não entendi "${src}" em ${i}: ${o}`)
  }
  function fator(): F {
    let f: F
    const c = olha()
    if (c === '(') {
      i++
      const e = soma()
      if (olha() !== ')') erro('falta )')
      i++
      f = e
    } else if (c === 'x') {
      i++
      f = (x) => x
    } else if (c !== undefined && /[0-9.]/.test(c)) {
      const m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i))
      if (!m) erro('número')
      i += m![0].length
      const v = Number(m![0])
      f = () => v
    } else return erro(`fator "${c}"`)
    if (olha() === '^') {
      i++
      const m = /^[0-9]+/.exec(s.slice(i))
      if (!m) erro('expoente')
      i += m![0].length
      const k = Number(m![0])
      const base = f
      f = (x) => base(x) ** k
    }
    return f
  }
  function termo(): F {
    let sinal = 1
    while (olha() === '-' || olha() === '+') {
      if (olha() === '-') sinal = -sinal
      i++
    }
    let f = fator()
    for (;;) {
      const c = olha()
      if (c === '(' || c === 'x' || (c !== undefined && /[0-9]/.test(c))) {
        const a = f
        const b = fator()
        f = (x) => a(x) * b(x)
      } else if (c === '/') {
        i++
        const a = f
        const b = fator()
        f = (x) => a(x) / b(x)
      } else break
    }
    const g = f
    return (x) => sinal * g(x)
  }
  function soma(): F {
    let f = termo()
    while (olha() === '+' || olha() === '-') {
      const menos = olha() === '-'
      i++
      const a = f
      const b = termo()
      f = menos ? (x) => a(x) - b(x) : (x) => a(x) + b(x)
    }
    return f
  }
  const f = soma()
  if (i !== s.length) erro('sobrou')
  return f
}

const compara = (r: string, a: number, b: number) => {
  const e = 1e-9
  if (r === '<') return a < b - e
  if (r === '>') return a > b + e
  if (r === '≤') return a <= b + e
  if (r === '≥') return a >= b - e
  return Math.abs(a - b) <= e
}

/** Lê uma condição em TeX (uma cadeia de comparações): '2x + 3 < 11', '-1 \le 2x + 1 < 7'. */
export function condicao(tex: string): (x: number) => boolean {
  const partes = normaliza(tex).split(REL)
  expect(partes.length, `"${tex}": precisa de uma comparação`).toBeGreaterThanOrEqual(3)
  const lados = partes.filter((_, k) => k % 2 === 0).map(expressao)
  const rels = partes.filter((_, k) => k % 2 === 1)
  return (x) => rels.every((r, k) => compara(r, lados[k](x), lados[k + 1](x)))
}

/** Os trechos em TeX de um texto, sem as chaves de fora: '$\{x > 3}$' → 'x > 3'. */
export const texs = (s: string) => [...s.matchAll(/\$([^$]+)\$/g)].map((m) => m[1].replace(/^\{(.*)\}$/, '$1'))

/** Uma opção de escolha: condições em TeX unidas por "ou" ou "e", ou "Todos os números" / "Nenhum número". */
export function opcao(texto: string): (x: number) => boolean {
  if (/^Todos os números$/.test(texto)) return () => true
  if (/^Nenhum número$/.test(texto)) return () => false
  const cs = texs(texto).map(condicao)
  expect(cs.length, `opção sem TeX: "${texto}"`).toBeGreaterThan(0)
  const fora = texto.replace(/\$[^$]+\$/g, '').trim()
  if (cs.length === 1) {
    expect(fora, `"${texto}"`).toBe('')
    return cs[0]
  }
  expect(['ou', 'e'], `"${texto}": une com "ou" ou "e"`).toContain(fora)
  return fora === 'ou' ? (x) => cs.some((c) => c(x)) : (x) => cs.every((c) => c(x))
}

/** Os números da grade de conferência: de −40 a 40, de 0,25 em 0,25 (pega as bordas inteiras e as de meio). */
export const GRADE = Array.from({ length: 321 }, (_, k) => -40 + k * 0.25)
/** As duas condições servem aos mesmos números da grade? */
export const iguais = (a: (x: number) => boolean, b: (x: number) => boolean) => GRADE.every((x) => a(x) === b(x))

/** Os inteiros de −100 a 100 que servem. */
export const inteirosQueServem = (c: (x: number) => boolean) => Array.from({ length: 201 }, (_, k) => k - 100).filter(c)

/** O número como o aluno digita a resposta errada: '−12' → −12. */
export const valor = (t: string) => {
  expect(t, 'o erro se escreve com o menos verdadeiro').not.toMatch(/-/)
  return Number(t.replace('−', '-').replace(',', '.'))
}
