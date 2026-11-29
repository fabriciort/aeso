import type { ErroComum } from '@/lib/formation/schema'

// Erros comuns novos da unidade 5 de Álgebra e Funções, parte A (somados ao catálogo em erros.ts).
// Aulas 1 a 3: desigualdades e intervalos; resolver uma inequação; multiplicar por negativo.
// Reaproveitados: inequacao-como-equacao, inequacao-inclui-a-borda e inequacao-sentido-trocado
// (unidade 15), opera-so-de-um-lado, desfaz-com-a-mesma-operacao, esquece-sinal-do-resultado.
export const ERROS_AF_U05A: ErroComum[] = [
  {
    id: 'troca-estrito-e-com-igual',
    nome: 'confunde < com ≤ (a bolinha vazia com a cheia)',
    causa: 'Lê os dois sinais como "menor" e não olha o tracinho de baixo, que diz se a ponta entra. No desenho, pinta a bolinha sem pensar se o número serve.',
    exemplo: 'x ≥ 3 desenhado com a bolinha do 3 vazia. Ou: em −1 ≤ x < 4, diz que o 4 serve e o −1 não.',
    desmonte: 'Teste a ponta: com x = 3, 3 ≥ 3 é verdade (3 é igual a 3), então o 3 entra e a bolinha é cheia. Em x > 3, 3 > 3 é falso: bolinha vazia.',
  },
  {
    id: 'inequacao-so-inteiros',
    nome: 'acha que só os números inteiros servem',
    causa: 'Pensa nas soluções como uma lista (4, 5, 6...) e esquece os números entre eles. Desenha pontinhos separados no lugar de uma faixa cheia.',
    exemplo: 'Diz que 3,5 não serve a x > 3. Ou: desenha x > 3 como os pontos 4, 5, 6 e 7.',
    desmonte: 'Ponha o 3,5 na condição: 3,5 > 3 é verdade. E 3,1, e 3,01. Entre dois pontos sempre há outro que serve: por isso a faixa é cheia.',
  },
  {
    id: 'nao-inverte-com-negativo',
    nome: 'não inverte o sinal ao multiplicar ou dividir por um negativo',
    causa: 'Aplica a regra da equação ("divide os dois lados") sem lembrar que um número negativo espelha a reta e troca quem é o maior.',
    exemplo: '−2x < 6 dividido por −2 dá x < −3 (o certo é x > −3).',
    desmonte: 'Teste um número da resposta: x = −4 dá −2 · (−4) = 8, e 8 < 6 é falso. Na reta, multiplicar por −1 leva 3 < 5 para −3 > −5: o sinal se inverte.',
  },
  {
    id: 'inverte-sem-negativo',
    nome: 'inverte o sinal quando não devia',
    causa: 'Decorou "com negativo, inverte" e aplica a qualquer negativo que aparece: ao somar ou tirar um negativo, ou quando a resposta dá negativa.',
    exemplo: 'x + 5 < 2 vira x > −3, porque apareceu o −3. Ou: 2x < −6 dividido por 2 vira x > −3.',
    desmonte: 'Teste: x = 0 em x + 5 < 2 dá 5 < 2, falso, e o 0 está em x > −3. Só inverte quando se multiplica ou se divide os dois lados por um número negativo.',
  },
]
