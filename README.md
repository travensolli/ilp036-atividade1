# Atividade 1 — Types e interfaces em TypeScript

Dez exercícios sobre as duas formas de nomear tipos em TypeScript, `type` e `interface`: união (`|`), interseção (`&`), herança entre interfaces, propriedades opcionais e verificação de excesso de propriedades. Cada arquivo traz o código do enunciado, a resposta escrita em comentário e chamadas executáveis que demonstram os casos válidos e os inválidos.

## O que foi praticado

- Interseção de tipos (`&`): o valor precisa atender a todos os tipos combinados ao mesmo tempo.
- União de tipos (`|`) e a forma como a interseção se distribui sobre ela: `(X | Y) & D` equivale a `(X & D) | (Y & D)`.
- Conversão de `type` para `interface` e o limite dessa troca: uniões, literais, primitivos e tuplas só podem ser nomeados com `type`.
- Herança múltipla de interfaces com `extends` e a mesma composição escrita com `&`, incluindo a diferença no tratamento de conflitos (erro na declaração × propriedade `never`).
- Declaration merging, aceito por `interface` e recusado por `type`.
- Propriedades opcionais (`?`) e verificação de excesso de propriedades em objetos literais.
- Compilação em modo estrito (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).

## Exercícios

| # | Tema | Executar |
| --- | --- | --- |
| 1 | Objeto compatível com a interseção `X & Y & { d: string }` | `npm run um` |
| 2 | Por que duas chamadas de `print((X \| Y) & { d: string })` compilam e duas não | `npm run dois` |
| 3 | Exercício 2 reescrito com interfaces, com a união levada para a assinatura | `npm run tres` |
| 4 | Exercício 1 refatorado com herança múltipla (`interface W extends X, Y, D`) | `npm run quatro` |
| 5 | Diferenças entre `type` e `interface` e quando usar cada um | `npm run cinco` |
| 6 | Alias complexos: união de literais (`Status`) e interseção com propriedade opcional | `npm run seis` |
| 7 | Cadastro de professor com `Professor extends Pessoa, Funcionario` | `npm run sete` |
| 8 | Exercício 7 com a herança trocada por interseção de types | `npm run oito` |
| 9 | Propriedades opcionais em interfaces e types | `npm run nove` |
| 10 | Objetos com propriedades a mais, sem alterar a interface, o type nem os objetos | `npm run dez` |

## Como as respostas são verificadas

O projeto compila sem nenhum erro, e isso faz parte da resposta. As linhas que o enunciado considera inválidas estão marcadas com `// @ts-expect-error`: se alguma delas passasse a compilar, o próprio TypeScript acusaria erro. Assim o compilador prova que aquelas chamadas são de fato inválidas.

Como a verificação de tipos só existe na compilação, essas linhas continuam executando e aparecem na saída do terminal.

## Como executar

Requisitos: Node.js 18 ou superior e npm.

```bash
npm install
npm run um
```

Cada script compila o projeto e executa o arquivo correspondente a partir de `dist/`. Troque `um` pelo número do exercício por extenso (`um`, `dois`, `tres`, `quatro`, `cinco`, `seis`, `sete`, `oito`, `nove`, `dez`). Para apenas verificar a tipagem, use `npm run build`.

## Estrutura

```
.
├── src/
│   ├── um.ts       interseção de tipos
│   ├── dois.ts     união e interseção
│   ├── tres.ts     types convertidos em interfaces
│   ├── quatro.ts   interseção refatorada com extends
│   ├── cinco.ts    type × interface
│   ├── seis.ts     alias complexos
│   ├── sete.ts     herança múltipla de interfaces
│   ├── oito.ts     herança trocada por interseção
│   ├── nove.ts     propriedades opcionais
│   └── dez.ts      propriedades adicionais
├── package.json
├── tsconfig.json
└── README.md
```

## Contexto

Atividade 1 da disciplina Técnicas de Programação I (ILP-036), do 2º semestre do curso de Desenvolvimento de Software Multiplataforma da Fatec Jacareí.
