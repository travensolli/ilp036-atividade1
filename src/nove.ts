/**
 * Exercício 9 - Interfaces, Types e Propriedades Opcionais
 *
 * O operador ? torna a propriedade opcional: ela pode existir ou não.
 * As demais continuam obrigatórias.
 */

type X = {
  a: number,
  b?: number,
};

type Y = {
  c: number,
  d?: number,
};

type W = X & Y & {
  e: string;
};

function testar(w: W) {
  console.log(w);
}

/**
 * W = X & Y & { e: string } exige:
 *   a: number  (obrigatória)
 *   c: number  (obrigatória)
 *   e: string  (obrigatória)
 *   b: number  (opcional)
 *   d: number  (opcional)
 *
 * 1) testar({ a: 10, c: 30, e: "oi" })            -> CORRETO
 *    Possui todas as obrigatórias (a, c, e). b e d são opcionais e podem
 *    ser omitidas.
 *
 * 2) testar({ a: 10, b: 20, c: 30, e: "oi" })     -> CORRETO
 *    Possui todas as obrigatórias e ainda informa a opcional b, com o
 *    tipo correto (number).
 *
 * 3) testar({ a: 10, d: 40, e: "oi" })            -> INCORRETO
 *    Falta a propriedade obrigatória c, exigida por Y. Informar a opcional
 *    d não substitui a obrigatória c.
 *
 * 4) testar({ c: 30, e: "oi" })                   -> INCORRETO
 *    Falta a propriedade obrigatória a, exigida por X.
 */

// 1) correto
testar({
  a: 10,
  c: 30,
  e: "oi"
});

// 2) correto
testar({
  a: 10,
  b: 20,
  c: 30,
  e: "oi"
});

// 3) incorreto
// @ts-expect-error falta a propriedade obrigatória c (de Y)
testar({
  a: 10,
  d: 40,
  e: "oi"
});

// 4) incorreto
// @ts-expect-error falta a propriedade obrigatória a (de X)
testar({
  c: 30,
  e: "oi"
});
