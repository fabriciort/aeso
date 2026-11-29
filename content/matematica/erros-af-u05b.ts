import type { ErroComum } from '@/lib/formation/schema'

// Erros comuns novos da unidade 5 de Álgebra e Funções, parte B (somados ao catálogo em erros.ts).
// Aulas 4 a 6: duas condições; inequações do 2º grau; problemas com inequações.
// Reaproveitados: os da parte A e da unidade 15, opera-so-de-um-lado, divide-por-x-e-perde-o-zero,
// esquece-valor-fixo, multiplica-so-um-termo.
export const ERROS_AF_U05B: ErroComum[] = [
  {
    id: 'junta-em-vez-de-sobrepor',
    nome: 'junta as duas condições em vez de sobrepor',
    causa: 'Vê dois pedaços na reta e fica com tudo o que cada um cobre, como se bastasse servir a uma das condições. Com "e", o número tem de servir às duas.',
    exemplo: 'x ≥ −1 e x < 3 vira "a reta toda". Ou: x < 1 e x > 4 vira "x < 1 ou x > 4".',
    desmonte: 'Teste um número de fora da sobreposição: x = 5 serve a x ≥ −1, mas 5 < 3 é falso. Com "e", ele cai fora. Só o pedaço em que as duas faixas se sobrepõem serve.',
  },
  {
    id: 'quadrado-menor-so-positivo',
    nome: 'resolve x² < 9 como x < 3',
    causa: 'Tira a raiz dos dois lados como numa equação e esquece a raiz negativa. Não testa um número negativo grande.',
    exemplo: 'x² < 9 dá x < 3, aceitando o −5. Ou: x² > 16 dá só x > 4, perdendo o −5.',
    desmonte: 'Teste o −5: (−5)² = 25, e 25 < 9 é falso. O quadrado de um negativo grande é grande. x² < 9 vale entre as duas raízes: −3 < x < 3.',
  },
  {
    id: 'produto-negativo-fora-das-raizes',
    nome: 'pega o pedaço errado do produto',
    causa: 'Acha as raízes certas, mas não testa o sinal de cada pedaço e escolhe o pedaço pelo jeito do sinal: "menor que zero é fora, para os lados".',
    exemplo: '(x − 2)(x − 5) < 0 com a resposta x < 2 ou x > 5 (é 2 < x < 5).',
    desmonte: 'Teste um número de cada pedaço: x = 0 dá (−2)(−5) = 10, positivo; x = 3 dá 1 · (−2) = −2, negativo. Só o pedaço do meio dá menos que zero.',
  },
  {
    id: 'cada-fator-com-o-sinal',
    nome: 'põe o sinal da inequação em cada fator',
    causa: 'Copia a regra do produto que zera (um fator é zero) para a inequação e exige que cada fator tenha o sinal da conta inteira.',
    exemplo: '(x − 2)(x − 5) < 0 vira x − 2 < 0 e x − 5 < 0, e a resposta x < 2.',
    desmonte: 'Teste o 0: os dois fatores são negativos, (−2)(−5) = 10, e 10 < 0 é falso. Menos vezes menos dá mais. O produto é negativo quando os fatores têm sinais diferentes.',
  },
  {
    id: 'traduz-sem-o-igual',
    nome: 'traduz "no máximo" ou "pelo menos" sem o igual',
    causa: 'Lê "no máximo 100" como "menos que 100" e "pelo menos 6" como "mais que 6". O número dito na frase também vale.',
    exemplo: '"A conta não pode passar de R$ 100" vira 40 + 0,5x < 100, e os 120 minutos ficam de fora.',
    desmonte: 'Pergunte: uma conta de R$ 100 cravados passou de R$ 100? Não. Então o 100 entra: ≤. "Pelo menos 6": tirar 6 basta, então ≥.',
  },
  {
    id: 'arredonda-a-borda',
    nome: 'arredonda a borda para o lado que não serve',
    causa: 'Resolve a inequação e arredonda o número da borda como numa conta comum, sem perguntar se o número arredondado ainda serve.',
    exemplo: '80 + 45x ≤ 600 dá x ≤ 11,6, e a resposta 12 caixas (12 caixas pesam 620 kg).',
    desmonte: 'Teste o número arredondado: 80 + 45 · 12 = 620, e 620 ≤ 600 é falso. Com "no máximo", fique com o inteiro de dentro: 11. Com "pelo menos", o de dentro é o de cima.',
  },
]
