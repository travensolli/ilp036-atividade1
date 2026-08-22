/**
 * Exercício 4 - Refatoração de Types para Interfaces
 *
 * Refatoração do Exercício 1: no lugar da interseção (X & Y & { d: string })
 * usamos herança múltipla entre interfaces com a palavra-chave extends.
 */

interface X {
  a: number;
  b: number;
}

interface Y {
  c: number;
}

interface D {
  d: string;
}

// W herda de X, Y e D: passa a exigir a, b, c e d.
interface W extends X, Y, D {}

function cadastro(w: W) {
  console.log(w);
}

/**
 * Resposta:
 * "interface W extends X, Y, D" produz o mesmo contrato de
 * "type W = X & Y & { d: string }": todas as propriedades são obrigatórias.
 * A diferença é conceitual - com interfaces o relacionamento é de herança
 * (contrato especializado), o que combina melhor com POO e permite que
 * classes usem "implements W".
 */
cadastro({ a: 1, b: 2, c: 3, d: "oi" });

// @ts-expect-error falta a propriedade c herdada de Y
cadastro({ a: 1, b: 2, d: "oi" });

// Uma classe pode implementar o contrato herdado:
class Registro implements W {
  constructor(
    public a: number,
    public b: number,
    public c: number,
    public d: string,
  ) {}
}

cadastro(new Registro(10, 20, 30, "tudo certo"));
