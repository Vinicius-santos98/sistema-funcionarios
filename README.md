# Sistema de Gerenciamento de Funcionários

Este projeto foi desenvolvido em TypeScript para simular o gerenciamento de funcionários de uma empresa.

## Funcionalidades

- Cadastrar funcionários.
- Atualizar salário de funcionários existentes.
- Consultar informações de um funcionário pela matrícula.
- Tratar erros, como:
  - Cadastrar funcionário com matrícula repetida.
  - Atualizar salário de funcionário inexistente.
  - Consultar funcionário inexistente.
  - Informar salário inválido.

## Estrutura do Projeto

```txt
sistema-funcionarios/
│
├── src/
│   ├── models/
│   │   └── Funcionario.ts
│   │
│   ├── services/
│   │   └── Empresa.ts
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore  