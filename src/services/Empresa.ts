import { Funcionario } from "../models/Funcionario";

export class Empresa {
  private funcionarios: Funcionario[];

  constructor() {
    this.funcionarios = [];
  }

  public adicionarFuncionario(funcionario: Funcionario): void {
    const funcionarioExistente: Funcionario | undefined =
      this.consultarFuncionario(funcionario.matricula);

    if (funcionarioExistente !== undefined) {
      throw new Error(
        `Já existe um funcionário cadastrado com a matrícula ${funcionario.matricula}.`
      );
    }

    this.funcionarios.push(funcionario);

    console.log(`Funcionário "${funcionario.nome}" cadastrado com sucesso.`);
  }

  public atualizarSalario(matricula: number, salario: number): void {
    const funcionario: Funcionario | undefined =
      this.consultarFuncionario(matricula);

    if (funcionario === undefined) {
      throw new Error(
        `Não foi encontrado nenhum funcionário com a matrícula ${matricula}.`
      );
    }

    if (salario <= 0) {
      throw new Error("O salário deve ser maior que zero.");
    }

    funcionario.salario = salario;

    console.log(
      `Salário do funcionário "${funcionario.nome}" atualizado para R$ ${salario.toFixed(2)}.`
    );
  }

  public consultarFuncionario(matricula: number): Funcionario | undefined {
    return this.funcionarios.find(
      (funcionario: Funcionario): boolean =>
        funcionario.matricula === matricula
    );
  }

  public listarFuncionarios(): void {
    console.log("\n===== LISTA DE FUNCIONÁRIOS =====");

    if (this.funcionarios.length === 0) {
      console.log("Nenhum funcionário cadastrado.");
      return;
    }

    this.funcionarios.forEach((funcionario: Funcionario): void => {
      console.log(
        `Matrícula: ${funcionario.matricula} | Nome: ${funcionario.nome} | Cargo: ${funcionario.cargo} | Salário: R$ ${funcionario.salario.toFixed(2)}`
      );
    });
  }
}