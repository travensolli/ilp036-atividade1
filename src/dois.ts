/**
 * Exercício 2 - União e Interseção de Tipos em TypeScript
 *
 * | (union)        -> o valor obedece a UM tipo OU a outro.
 * & (intersection) -> o valor obedece a TODOS os tipos ao mesmo tempo.
 */

type X = {
  a: number,
  b: number,
};

type Y = {
  c: number,
};

type Z = X | Y;

function print(w: Z & { d: string }) {
  console.log(w);
}

/**
 * Resposta:
 *
 * O tipo do parâmetro é (X | Y) & { d: string }, que é equivalente a
 * distribuir a interseção sobre a união:
 *
 *     (X & { d: string }) | (Y & { d: string })
 *
 * Ou seja: o objeto precisa ter d: string E precisa satisfazer
 * INTEGRALMENTE X (a e b) ou INTEGRALMENTE Y (c).
 *
 * 1) print({ a: 1, b: 2, d: "oi" }) -> CORRETO
 *    Satisfaz X por completo (a e b) e possui d.
 *
 * 2) print({ c: 1, d: "oi" }) -> CORRETO
 *    Satisfaz Y por completo (c) e possui d.
 *
 * 3) print({ a: 1, d: "oi" }) -> INCORRETO
 *    Não satisfaz X, porque falta b; e não satisfaz Y, porque falta c.
 *    Em uma união não basta atender "parte" de um dos lados: é preciso
 *    atender a pelo menos um dos tipos por inteiro.
 *
 * 4) print({ d: "oi" }) -> INCORRETO
 *    Atende apenas ao { d: string } da interseção, mas não atende nem a
 *    X (faltam a e b) nem a Y (falta c).
 */

print({ a: 1, b: 2, d: "oi" }); // correto
print({ c: 1, d: "oi" });       // correto

// @ts-expect-error incorreto: não satisfaz X (falta b) nem Y (falta c)
print({ a: 1, d: "oi" });

// @ts-expect-error incorreto: não satisfaz nem X nem Y
print({ d: "oi" });
