/**
 * Exercício 6 - Alias Complexos com type no TypeScript
 */

type Status = "ativo" | "inativo" | "bloqueado";

type Usuario = {
  id: number;
  nome: string;
};

type UsuarioSistema = Usuario & {
  status: Status;
  ultimoAcesso?: Date;
};

/**
 * a) O que representa o tipo Status?
 *    É uma união de tipos literais de string: um valor do tipo Status só
 *    pode ser exatamente "ativo", "inativo" ou "bloqueado". Funciona como
 *    um conjunto fechado de valores permitidos (semelhante a um enum),
 *    verificado em tempo de compilação. Qualquer outra string é rejeitada.
 *
 * b) O que representa o tipo UsuarioSistema?
 *    É a interseção (&) do tipo Usuario com um tipo literal de objeto.
 *    Ou seja, um UsuarioSistema tem TODAS as propriedades de Usuario
 *    (id e nome) mais status (obrigatória, restrita aos valores de Status)
 *    e ultimoAcesso (opcional, por causa do operador ?, podendo estar
 *    ausente no objeto).
 *
 * c) Por que Status não poderia ser substituído diretamente por interface?
 *    Porque uma interface só descreve a ESTRUTURA de um objeto (suas
 *    propriedades e métodos). Status não é um objeto: é uma união de
 *    valores literais de string. Não existe sintaxe de interface para
 *    representar união, tipo literal ou primitivo - isso só é possível
 *    com type alias.
 *    (Já Usuario e a parte adicional de UsuarioSistema poderiam virar
 *     interfaces, com "interface UsuarioSistema extends Usuario { ... }",
 *     mas o campo status continuaria dependendo do type Status.)
 */

function exibir(u: UsuarioSistema) {
  console.log(u);
}

// ultimoAcesso é opcional: pode ser omitido...
exibir({ id: 1, nome: "Ana", status: "ativo" });

// ...ou informado.
exibir({ id: 2, nome: "Bruno", status: "bloqueado", ultimoAcesso: new Date("2026-08-24") });

// @ts-expect-error "removido" não pertence à união Status
exibir({ id: 3, nome: "Carla", status: "removido" });

// @ts-expect-error falta a propriedade obrigatória nome (herdada de Usuario)
exibir({ id: 4, status: "inativo" });
