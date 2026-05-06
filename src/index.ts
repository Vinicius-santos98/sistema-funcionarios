import { Funcionario } from "./models/Funcionario";
import { Empresa } from "./services/Empresa";

function cadastrarFuncionarios(empresa: Empresa): void {
  const funcionario1: Funcionario = new Funcionario(
    101,
    "Carlos Silva",
    "Analista de Sistemas",
    3500
  );

  const funcionario2: Funcionario = new Funcionario(
    102,
    "Mariana Souza",
    "Assistente Administrativo",
    2500
  );

  const funcionario3: Funcionario = new Funcionario(
    103,
    "João Pereira",
    "Gerente de Projetos",
    6000
  );

  empresa.adicionarFuncionario(funcionario1);
  empresa.adicionarFuncionario(funcionario2);
  empresa.adicionarFuncionario(funcionario3);
}

function atualizarSalarioDeTeste(empresa: Empresa): void {
  const matricula: number = 102;
  const novoSalario: number = 3000;

  empresa.atualizarSalario(matricula, novoSalario);
}

function consultarFuncionarioDeTeste(
  empresa: Empresa,
  matricula: number
): void {
  const funcionario: Funcionario | undefined =
    empresa.consultarFuncionario(matricula);

  if (funcionario === undefined) {
    throw new Error(
      `Não foi encontrado nenhum funcionário com a matrícula ${matricula}.`
    );
  }

  console.log("\n===== FUNCIONÁRIO CONSULTADO =====");
  console.log(`Matrícula: ${funcionario.matricula}`);
  console.log(`Nome: ${funcionario.nome}`);
  console.log(`Cargo: ${funcionario.cargo}`);
  console.log(`Salário: R$ ${funcionario.salario.toFixed(2)}`);
}

function executarSistema(): void {
  const empresa: Empresa = new Empresa();

  try {
    console.log("Sistema de Gerenciamento de Funcionários iniciado.\n");

    cadastrarFuncionarios(empresa);

    empresa.listarFuncionarios();

    console.log("\n===== ATUALIZANDO SALÁRIO =====");
    atualizarSalarioDeTeste(empresa);

    empresa.listarFuncionarios();

    consultarFuncionarioDeTeste(empresa, 102);

    console.log("\n===== TESTANDO ERRO COM FUNCIONÁRIO INEXISTENTE =====");
    consultarFuncionarioDeTeste(empresa, 999);
  } catch (erro: unknown) {
    if (erro instanceof Error) {
      console.log(`Erro: ${erro.message}`);
    } else {
      console.log("Ocorreu um erro desconhecido.");
    }
  }
}

executarSistema();