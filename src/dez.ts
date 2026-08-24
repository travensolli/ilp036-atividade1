/**
 * Exercício 10 - Interfaces, Types e Objetos com Propriedades Adicionais
 *
 * Regras: não alterar a interface, o type, nem os objetos atribuídos.
 * Apenas a DECLARAÇÃO das variáveis pessoa e carro foi reescrita.
 */

interface Pessoa {
  nome: string;
  idade: number;
}

type Carro = {
  modelo: string;
  ano: number;
};

/**
 * Por que o código original falha?
 *
 * Ao atribuir um OBJETO LITERAL diretamente a uma variável tipada, o
 * TypeScript aplica a verificação de excesso de propriedades (excess
 * property check): qualquer propriedade que não exista no tipo declarado
 * é considerada erro ("peso" em Pessoa e "marca" em Carro).
 *
 * Solução: ampliar o tipo da variável com uma interseção (&) que declara
 * as propriedades adicionais. Assim o contrato original (Pessoa/Carro)
 * continua sendo respeitado e as propriedades extras passam a ser
 * conhecidas e tipadas.
 */

const pessoa: Pessoa & { peso: number } = {
  nome: "Ana",
  idade: 21,
  peso: 61.23
};

const carro: Carro & { marca: string } = {
  modelo: "Gol",
  ano: 2010,
  marca: "VW"
};

console.log(pessoa, carro);
console.log(pessoa.peso, carro.marca); // as propriedades extras são tipadas

// Os objetos continuam compatíveis com os contratos originais:
const contratoPessoa: Pessoa = pessoa;
const contratoCarro: Carro = carro;
console.log(contratoPessoa, contratoCarro);

/**
 * Alternativas possíveis (mesma ideia, formas diferentes):
 *
 * 1) Deixar o tipo ser inferido e conferir o contrato em outro ponto:
 *      const pessoa = { nome: "Ana", idade: 21, peso: 61.23 };
 *      const p: Pessoa = pessoa; // sem literal, não há excess property check
 *
 * 2) Criar um tipo/interface derivado, sem alterar os originais:
 *      interface PessoaComPeso extends Pessoa { peso: number }
 *      type CarroComMarca = Carro & { marca: string };
 *
 * Não é possível usar "satisfies Pessoa" nem o objeto literal puro,
 * porque ambos mantêm a verificação de excesso de propriedades.
 */
