import { describe, expect, it } from 'vitest'
import { GERADORES_AF_U05B } from '@/content/matematica/geradores/inequacoes-b'
import { rng } from '@/lib/formation/rng'
import type { Gerador, Item } from '@/lib/formation/schema'
import { condicao, iguais, inteirosQueServem, opcao, texs, valor } from './inequacoes-leitor'

// Cada teste lê o enunciado com o leitor de tests/inequacoes-leitor.ts e
// refaz a conta sem usar as funções do gerador. Duas condições no
// enunciado ("a ... e a ...") valem juntas. Nas escolhas, só a certa serve
// aos mesmos números que o enunciado. Nos problemas, os números são lidos
// do texto e os inteiros são testados um a um.

const g = (id: string) => GERADORES_AF_U05B.find((x) => x.id === id)!
const itens = (ger: Gerador) => Array.from({ length: 300 }, (_, i) => ger.gerar(rng(i + 1)))

/** Todas as condições em TeX do enunciado, valendo ao mesmo tempo. */
function doEnunciado(item: Item) {
  const cs = texs(item.enunciado).map(condicao)
  return (x: number) => cs.every((c) => c(x))
}

function soACertaEquivale(item: Item) {
  const c = doEnunciado(item)
  const eq = item.opcoes!.map((o) => iguais(opcao(o), c))
  expect(eq.filter(Boolean), `${item.enunciado}: ${item.opcoes!.join(' | ')}`).toHaveLength(1)
  expect(eq[Number(item.resposta)], `${item.enunciado}: a certa`).toBe(true)
}

function contaInteiros(item: Item) {
  const ok = inteirosQueServem(doEnunciado(item))
  expect(ok.length, `${item.enunciado}: um pedaço limitado`).toBeLessThan(150)
  expect(item.resposta, item.enunciado).toBe(ok.length)
  for (const t of Object.keys(item.erros)) expect(valor(t)).not.toBe(ok.length)
  return ok.length
}

/** Os valores em reais do texto, na ordem: 'R$ 2,50' → 2,5. */
const reais = (s: string) => [...s.matchAll(/R\$ (\d+(?:,\d+)?)/g)].map((m) => Number(m[1].replace(',', '.')))
/** Os números seguidos de kg, na ordem. */
const quilos = (s: string) => [...s.matchAll(/(\d+(?:,\d+)?) kg/g)].map((m) => Number(m[1].replace(',', '.')))

describe('Álgebra e Funções, unidade 5 (aulas 4 a 6) · geradores', () => {
  it('9 geradores, 3 por aula, níveis 1 a 3', () => {
    expect(GERADORES_AF_U05B).toHaveLength(9)
    for (const aula of ['AF.U5.A4', 'AF.U5.A5', 'AF.U5.A6']) {
      expect(GERADORES_AF_U05B.filter((x) => x.aula === aula).map((x) => x.nivel)).toEqual([1, 2, 3])
    }
  })

  it('duas n1: só a certa serve às duas condições, e às vezes nada serve', () => {
    let nenhum = 0
    for (const item of itens(g('inequacoes-duas-n1'))) {
      expect(texs(item.enunciado)).toHaveLength(2)
      soACertaEquivale(item)
      if (item.opcoes![Number(item.resposta)] === 'Nenhum número') nenhum++
      expect(Object.values(item.erros)).toContain('junta-em-vez-de-sobrepor')
    }
    expect(nenhum).toBeGreaterThan(30)
    expect(nenhum).toBeLessThan(150)
  })

  it('duas n2: conta os inteiros da conta dupla', () => {
    for (const item of itens(g('inequacoes-duas-n2'))) {
      expect(texs(item.enunciado)[0].match(/(<|\\le)/g), 'duas comparações').toHaveLength(2)
      contaInteiros(item)
    }
  })

  it('duas n3: duas inequações, uma com o x negativo; conta os inteiros das duas', () => {
    for (const item of itens(g('inequacoes-duas-n3'))) {
      const [, segunda] = texs(item.enunciado)
      expect(segunda).toMatch(/- \dx/)
      expect(contaInteiros(item)).toBeGreaterThan(0)
    }
  })

  it('2º grau n1 e n2: a solução escolhida serve aos mesmos números', () => {
    for (const id of ['inequacoes-2grau-n1', 'inequacoes-2grau-n2']) {
      const certas = new Set<string>()
      for (const item of itens(g(id))) {
        soACertaEquivale(item)
        certas.add(item.opcoes![Number(item.resposta)].includes(' ou ') ? 'fora' : 'entre')
      }
      expect([...certas].sort(), `${id}: dentro e fora`).toEqual(['entre', 'fora'])
    }
  })

  it('2º grau n2: há sempre a opção do "x < k" sozinho', () => {
    for (const item of itens(g('inequacoes-2grau-n2'))) expect(Object.values(item.erros)).toContain('quadrado-menor-so-positivo')
  })

  it('2º grau n3: conta os inteiros do trinômio', () => {
    for (const item of itens(g('inequacoes-2grau-n3'))) {
      expect(texs(item.enunciado)[0]).toMatch(/^x\^2/)
      expect(contaInteiros(item)).toBeGreaterThan(0)
    }
  })

  it('problema n1: a palavra dá o sinal', () => {
    const SINAL: [RegExp, string][] = [
      [/no máximo|até|passar de/, '\\le'],
      [/pelo menos|no mínimo/, '\\ge'],
      [/mais de/, '>'],
      [/menos de|abaixo de/, '<'],
    ]
    for (const item of itens(g('inequacoes-problema-n1'))) {
      const esperado = SINAL.find(([re]) => re.test(item.enunciado))
      expect(esperado, item.enunciado).toBeDefined()
      const n = item.enunciado.match(/(\d+)/)![1]
      expect(item.opcoes![Number(item.resposta)], item.enunciado).toBe(`$x ${esperado![1]} ${n}$`)
    }
  })

  it('problema n2: o maior inteiro que cabe no limite', () => {
    let quebrado = 0
    for (const item of itens(g('inequacoes-problema-n2'))) {
      let f: number, p: number, total: number
      if (/elevador/.test(item.enunciado)) [total, f, p] = quilos(item.enunciado)
      else [f, p, total] = reais(item.enunciado)
      let certa = 0
      while (f + p * (certa + 1) <= total + 1e-9) certa++
      expect(item.resposta, item.enunciado).toBe(certa)
      if (!Number.isInteger((total - f) / p)) quebrado++
      // A resposta e a de cima: uma cabe, a outra não.
      expect(f + p * certa).toBeLessThanOrEqual(total + 1e-9)
      expect(f + p * (certa + 1)).toBeGreaterThan(total)
    }
    expect(quebrado).toBeGreaterThan(100)
  })

  it('problema n3: o menor inteiro com "pelo menos"', () => {
    for (const item of itens(g('inequacoes-problema-n3'))) {
      let certa: number
      if (/média/.test(item.enunciado)) {
        const m = item.enunciado.match(/tirou \*\*(\d+)\*\* e \*\*(\d+)\*\*.*pelo menos (\d+)/)!
        const [a, b, media] = [Number(m[1]), Number(m[2]), Number(m[3])]
        certa = 0
        while ((a + b + certa) / 3 < media) certa++
        expect(certa).toBeLessThanOrEqual(10)
      } else {
        const [preco, custo, formas, lucro] = reais(item.enunciado)
        certa = 0
        while ((preco - custo) * certa - formas < lucro) certa++
      }
      expect(item.resposta, item.enunciado).toBe(certa)
    }
  })
})
