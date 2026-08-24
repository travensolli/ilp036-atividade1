/**
 * Exercício 7 - Herança Múltipla de Interfaces em TypeScript
 */

interface Pessoa {
  nome: string;
}

interface Funcionario {
  matricula: number;
}

interface Professor extends Pessoa, Funcionario {
  disciplina: string;
}

function cadastrarProfessor(professor: Professor) {
  console.log(professor);
}

/**
 * Resposta:
 * Professor herda de Pessoa e de Funcionario, portanto o objeto precisa
 * reunir as propriedades das três interfaces:
 *   nome: string       (de Pessoa)
 *   matricula: number  (de Funcionario)
 *   disciplina: string (da própria Professor)
 */
cadastrarProfessor({
  nome: "Ana Souza",
  matricula: 2026001,
  disciplina: "Técnicas de Programação I",
});

// @ts-expect-error falta matricula, herdada de Funcionario
cadastrarProfessor({ nome: "Ana Souza", disciplina: "Técnicas de Programação I" });
