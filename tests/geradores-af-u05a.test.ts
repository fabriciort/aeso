import { describe, expect, it } from 'vitest'
import { GERADORES_AF_U05A } from '@/content/matematica/geradores/inequacoes-a'
import { rng } from '@/lib/formation/rng'
import type { Gerador, Item } from '@/lib/formation/schema'
import { condicao, iguais, inteirosQueServem, opcao, texs, valor } from './inequacoes-leitor'

// Cada teste lê o enunciado (a condição em TeX) com o leitor de
// tests/inequacoes-leitor.ts e refaz a conta sem usar as funções do
// gerador. Nas escolhas, a opção certa tem de servir exatamente aos mesmos
// números que a condição do enunciado (numa grade de −40 a 40, de 0,25 em
// 0,25), e as erradas, não. Nos números, os inteiros de −100 a 100 são
// testados um a um.

const g = (id: string) => GERADORES_AF_U05A.find((x) => x.id === id)!
const itens = (ger: Gerador) => Array.from({ length: 300 }, (_, i) => ger.gerar(rng(i + 1)))

/** A condição do enunciado (o primeiro TeX). */
const doEnunciado = (item: Item) => condicao(texs(item.enunciado)[0])

/** Na escolha, só a certa diz o mesmo que o enunciado. */
function soACertaEquivale(item: Item) {
  const c = doEnunciado(item)
  const eq = item.opcoes!.map((o) => iguais(opcao(o), c))
  expect(eq.filter(Boolean), `${item.enunciado}: ${item.opcoes!.join(' | ')}`).toHaveLength(1)
  expect(eq[Number(item.resposta)], `${item.enunciado}: a certa`).toBe(true)
}

/** O menor ou o maior inteiro que serve, refeito. */
function extremo(item: Item) {
  const m = item.enunciado.match(/\*\*(menor|maior) número inteiro\*\*/)
  expect(m, item.enunciado).not.toBeNull()
  const ok = inteirosQueServem(doEnunciado(item))
  expect(ok.length, `${item.enunciado}: algum inteiro serve`).toBeGreaterThan(0)
  const certa = m![1] === 'menor' ? Math.min(...ok) : Math.max(...ok)
  // O pedaço tem de ter um lado só: o extremo não pode ser a ponta da faixa testada.
  expect(Math.abs(certa), `${item.enunciado}: borda dentro da faixa testada`).toBeLessThan(90)
  expect(item.resposta, item.enunciado).toBe(certa)
  return { ok, certa }
}

/** O erro "conta a borda" aponta para um número que não serve. */
function errosNaoServem(item: Item) {
  const c = doEnunciado(item)
  for (const [t, e] of Object.entries(item.erros)) {
    if (e === 'inequacao-inclui-a-borda') expect(c(valor(t)), `${item.enunciado}: o erro ${t} (${e}) não serve`).toBe(false)
  }
}

describe('Álgebra e Funções, unidade 5 (aulas 1 a 3) · geradores', () => {
  it('9 geradores, 3 por aula, níveis 1 a 3', () => {
    expect(GERADORES_AF_U05A).toHaveLength(9)
    for (const aula of ['AF.U5.A1', 'AF.U5.A2', 'AF.U5.A3']) {
      expect(GERADORES_AF_U05A.filter((x) => x.aula === aula).map((x) => x.nivel)).toEqual([1, 2, 3])
    }
  })

  it('intervalo n1: só um número serve, e é o certo', () => {
    for (const item of itens(g('inequacoes-intervalo-n1'))) {
      const c = doEnunciado(item)
      const serve = item.opcoes!.map((o) => c(valor(o)))
      expect(serve.filter(Boolean), `${item.enunciado}: ${item.opcoes!.join(', ')}`).toHaveLength(1)
      expect(serve[Number(item.resposta)]).toBe(true)
      expect(item.visual?.modelo).toBe('reta')
    }
  })

  it('intervalo n2: conta os inteiros do pedaço', () => {
    const vistos = new Set<number>()
    for (const item of itens(g('inequacoes-intervalo-n2'))) {
      const ok = inteirosQueServem(doEnunciado(item))
      expect(item.resposta, item.enunciado).toBe(ok.length)
      vistos.add(ok.length)
      for (const t of Object.keys(item.erros)) expect(valor(t)).not.toBe(ok.length)
    }
    expect(vistos.size).toBeGreaterThan(4)
  })

  it('intervalo n3: o menor ou o maior inteiro, com bordas de meio e negativas', () => {
    let meio = 0
    for (const item of itens(g('inequacoes-intervalo-n3'))) {
      extremo(item)
      errosNaoServem(item)
      if (/\{,\}5/.test(item.enunciado)) meio++
    }
    expect(meio).toBeGreaterThan(100)
  })

  it('resolver n1: a solução escolhida diz o mesmo que a inequação', () => {
    for (const item of itens(g('inequacoes-resolver-n1'))) {
      soACertaEquivale(item)
      expect(item.visual?.modelo).toBe('balanca')
    }
  })

  it('resolver n2 e n3: o menor ou o maior inteiro, refeito', () => {
    for (const id of ['inequacoes-resolver-n2', 'inequacoes-resolver-n3']) {
      const neg = itens(g(id)).filter((item) => {
        const { certa } = extremo(item)
        errosNaoServem(item)
        return certa < 0
      }).length
      expect(neg, `${id}: alguma resposta negativa`).toBeGreaterThan(10)
    }
  })

  it('resolver n3: tem parênteses', () => {
    for (const item of itens(g('inequacoes-resolver-n3'))) expect(texs(item.enunciado)[0]).toMatch(/^\d\(x [+-] \d\)/)
  })

  it('negativo n1 e n2: a certa diz o mesmo que o enunciado; a que não inverte, não', () => {
    for (const id of ['inequacoes-negativo-n1', 'inequacoes-negativo-n2']) {
      for (const item of itens(g(id))) {
        soACertaEquivale(item)
        expect(Object.values(item.erros), item.enunciado).toContain('nao-inverte-com-negativo')
      }
    }
  })

  it('negativo n2: o x aparece com coeficiente negativo', () => {
    for (const item of itens(g('inequacoes-negativo-n2'))) expect(texs(item.enunciado)[0]).toMatch(/-\s?\d?x/)
  })

  it('negativo n3: o menor ou o maior inteiro, com o x que sobra negativo', () => {
    for (const item of itens(g('inequacoes-negativo-n3'))) {
      extremo(item)
      errosNaoServem(item)
      // Sem inverter, o aluno chega a um número que não serve.
      const c = doEnunciado(item)
      const t = Object.entries(item.erros).find(([, e]) => e === 'nao-inverte-com-negativo')?.[0]
      if (t !== undefined) expect(c(valor(t)), item.enunciado).toBe(false)
    }
  })
})
