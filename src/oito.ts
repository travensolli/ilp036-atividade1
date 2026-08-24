/**
 * Exercício 8 - Substituindo Herança de Interfaces por Types
 *
 * Refatoração do Exercício 7: a herança múltipla (extends Pessoa, Funcionario)
 * é substituída pela interseção de tipos (&).
 */

type Pessoa = {
  nome: string;
};

type Funcionario = {
  matricula: number;
};

type Professor = Pessoa & Funcionario & {
  disciplina: string;
};

function cadastrarProfessor(professor: Professor) {
  console.log(professor);
}

/**
 * Resposta:
 * "interface Professor extends Pessoa, Funcionario { disciplina: string }"
 * equivale a "type Professor = Pessoa & Funcionario & { disciplina: string }":
 * nos dois casos o objeto precisa ter nome, matricula e disciplina.
 *
 * Diferenças de comportamento entre as duas formas:
 * - com extends, o compilador verifica na DECLARAÇÃO se o contrato é
 *   compatível com as interfaces herdadas (conflito de tipos vira erro);
 * - com &, os tipos são apenas combinados; um conflito não gera erro na
 *   declaração, mas produz um tipo impossível de satisfazer (never na
 *   propriedade conflitante);
 * - o type Professor não aceita declaration merging, enquanto a interface
 *   poderia ser reaberta em outra declaração.
 */
cadastrarProfessor({
  nome: "Ana Souza",
  matricula: 2026001,
  disciplina: "Técnicas de Programação I",
});

// @ts-expect-error falta matricula, exigida por Funcionario
cadastrarProfessor({ nome: "Ana Souza", disciplina: "Técnicas de Programação I" });
