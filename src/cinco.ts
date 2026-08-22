/**
 * Exercício 5 - Diferenças entre type e interface no TypeScript
 */

type PessoaType = {
  nome: string;
  idade: number;
};

interface PessoaInterface {
  nome: string;
  idade: number;
}

/**
 * a) Cite duas diferenças entre type e interface.
 *
 * 1) Declaration merging (fusão de declarações):
 *    uma interface pode ser declarada várias vezes e o TypeScript junta
 *    todas as declarações em um único contrato. Um type alias não pode
 *    ser redeclarado - o compilador acusa "Duplicate identifier".
 *
 * 2) Abrangência do que pode ser representado:
 *    interface descreve apenas a estrutura de objetos (e funções/classes).
 *    type é um apelido para QUALQUER tipo: primitivos, uniões (|),
 *    interseções (&), tuplas, tipos literais, tipos condicionais,
 *    mapeados e template literal types.
 *
 * (Diferença extra: a herança de interface usa extends e é verificada
 *  na declaração; a "herança" com type é feita por interseção com &,
 *  que apenas combina os tipos, sem checar conflitos na declaração.)
 *
 * b) Quando usar interface:
 *    - ao modelar objetos e contratos em POO, principalmente quando
 *      classes vão usar "implements";
 *    - quando existe hierarquia de contratos (extends, herança múltipla);
 *    - em bibliotecas/APIs públicas, em que a possibilidade de estender
 *      a declaração (declaration merging) é desejável;
 *    - as mensagens de erro costumam ser mais legíveis, pois a interface
 *      tem nome próprio.
 *
 * c) Quando usar type:
 *    - para uniões e tipos literais (ex.: "ativo" | "inativo");
 *    - para dar nome a primitivos, tuplas e funções (type ID = number);
 *    - para composições com & e para tipos utilitários/avançados
 *      (Pick, Omit, Partial, mapeados, condicionais, keyof/typeof);
 *    - quando o tipo NÃO deve poder ser reaberto/alterado por outra
 *      declaração.
 */

// --- Demonstração 1: declaration merging só existe em interface ---
interface Animal {
  nome: string;
}

interface Animal {
  patas: number; // esta declaração é FUNDIDA com a anterior
}

const cachorro: Animal = { nome: "Rex", patas: 4 };

// type Animal2 = { nome: string };
// type Animal2 = { patas: number }; // Erro: Duplicate identifier 'Animal2'

// --- Demonstração 2: só type representa união/literal/tupla/primitivo ---
type Status = "ativo" | "inativo";
type Ponto = [number, number];
type Identificador = string | number;

// interface Status = "ativo" | "inativo"; // não existe sintaxe equivalente

const status: Status = "ativo";
const ponto: Ponto = [10, 20];
const id: Identificador = 123;

// --- Demonstração 3: ambos servem como contrato para objetos ---
const p1: PessoaType = { nome: "Ana", idade: 21 };
const p2: PessoaInterface = { nome: "Bruno", idade: 30 };

console.log(cachorro, status, ponto, id, p1, p2);
