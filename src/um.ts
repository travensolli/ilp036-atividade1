/**
 * Exercício 1 - Interseção de Tipos em TypeScript
 *
 * O operador & cria um intersection type: o valor precisa satisfazer
 * TODOS os tipos combinados ao mesmo tempo.
 */

type X = {
  a: number,
  b: number,
};

type Y = {
  c: number,
};

function cadastro(w: X & Y & { d: string }) {
  console.log(w);
}

/**
 * Resposta:
 * X & Y & { d: string } exige a união de todas as propriedades:
 *   a: number e b: number (vindos de X)
 *   c: number            (vindo de Y)
 *   d: string            (vindo do tipo literal)
 * Faltando qualquer uma delas o objeto deixa de ser compatível.
 */
cadastro({ a: 1, b: 2, c: 3, d: "oi" });

// Exemplos de objetos INCOMPATÍVEIS (erro de compilação):

// @ts-expect-error falta a propriedade c (exigida por Y)
cadastro({ a: 1, b: 2, d: "oi" });

// @ts-expect-error falta a propriedade d
cadastro({ a: 1, b: 2, c: 3 });
