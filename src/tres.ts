/**
 * Exercício 3 - Conversão de Types para Interfaces
 *
 * Reescrita do Exercício 2 usando interface no lugar de type.
 */

interface X {
  a: number;
  b: number;
}

interface Y {
  c: number;
}

// O tipo literal { d: string } também vira uma interface.
interface D {
  d: string;
}

/**
 * LIMITAÇÃO ENCONTRADA:
 *
 * A definição "type Z = X | Y" NÃO pode ser convertida diretamente em
 * interface. Uma interface descreve sempre a estrutura de UM objeto
 * (um contrato); ela não consegue representar um tipo que é "um ou
 * outro". União (|), interseção nomeada (&), tipos literais, tuplas e
 * tipos primitivos só podem ser nomeados por meio de um type alias.
 *
 * ALTERNATIVA (mantendo o mesmo comportamento):
 * escrever a união diretamente na assinatura do parâmetro, combinando
 * as interfaces com & e |. Assim todas as *declarações de estrutura*
 * continuam sendo interfaces e o relacionamento entre os tipos é
 * preservado.
 */
function print(w: (X | Y) & D) {
  console.log(w);
}

print({ a: 1, b: 2, d: "oi" }); // correto - satisfaz X e D
print({ c: 1, d: "oi" });       // correto - satisfaz Y e D

// @ts-expect-error incorreto: não satisfaz X (falta b) nem Y (falta c)
print({ a: 1, d: "oi" });

// @ts-expect-error incorreto: não satisfaz nem X nem Y
print({ d: "oi" });

/**
 * Outra alternativa possível: criar uma interface para cada "lado" da
 * união (herdando de X/D e de Y/D) e unir as duas na assinatura.
 *
 *   interface XD extends X, D {}
 *   interface YD extends Y, D {}
 *   function print(w: XD | YD) { ... }
 *
 * Mesmo nesse caso a união em si continua não sendo uma interface:
 * ela só existe como combinação na assinatura ou em um type alias
 * (type Z = XD | YD).
 */
