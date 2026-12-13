// motor.js — REGRAS do SkillMatch (reaproveitado do miniprojeto)

// normaliza uma habilidade para comparar sem diferenciar maiúsculas/espaços
export const normalizar = (texto) => texto.trim().toLowerCase();

export class Candidato {
  constructor(nome, area, habilidades, experienciaMeses) {
    this.nome = nome;
    this.area = area;
    this.habilidades = habilidades; // array de strings
    this.experienciaMeses = experienciaMeses;
  }

  possui(habilidade) {
    return this.habilidades.some((h) => normalizar(h) === normalizar(habilidade));
  }

  descreverExperiencia() {
    const anos = Math.floor(this.experienciaMeses / 12);
    const meses = this.experienciaMeses % 12;
    if (this.experienciaMeses === 0) return "Sem experiência profissional ainda";
    if (anos === 0) return `${meses} ${meses === 1 ? "mês" : "meses"} de experiência`;
    return `${anos} ${anos === 1 ? "ano" : "anos"}${meses ? ` e ${meses} ${meses === 1 ? "mês" : "meses"}` : ""} de experiência`;
  }
}

export class Vaga {
  constructor({ id, empresa, cargo, requisitos, salario, modalidade }) {
    this.id = id;
    this.empresa = empresa;
    this.cargo = cargo;
    this.requisitos = requisitos;
    this.salario = salario;
    this.modalidade = modalidade;
  }

  // peso de cada requisito (vaga genérica: todos valem 1)
  pesoDe(_requisito) {
    return 1;
  }

  calcularCompatibilidade(candidato) {
    const encontradas = this.requisitos.filter((r) => candidato.possui(r));
    const faltantes = this.requisitos.filter((r) => !candidato.possui(r));

    let pesoTotal = 0;
    let pesoObtido = 0;
    for (const requisito of this.requisitos) {
      const peso = this.pesoDe(requisito);
      pesoTotal += peso;
      if (candidato.possui(requisito)) pesoObtido += peso;
    }

    const percentual = pesoTotal === 0 ? 0 : Math.round((pesoObtido / pesoTotal) * 100);
    return { vaga: this, percentual, classificacao: classificar(percentual), encontradas, faltantes };
  }

  rotulo() {
    return this.modalidade;
  }
}

// Herança: vagas de front-end têm stack/senioridade e dão PESO 2 aos fundamentos (HTML, CSS, JS)
export class VagaFrontEnd extends Vaga {
  static FUNDAMENTOS = ["html", "css", "javascript"];

  constructor(dados) {
    super(dados);
    this.stack = dados.stack;
    this.senioridade = dados.senioridade;
  }

  pesoDe(requisito) {
    return VagaFrontEnd.FUNDAMENTOS.includes(normalizar(requisito)) ? 2 : 1;
  }

  rotulo() {
    return `${this.modalidade} · ${this.senioridade} · ${this.stack}`;
  }
}

export function classificar(percentual) {
  if (percentual >= 80) return "Alta";
  if (percentual >= 50) return "Média";
  return "Baixa";
}

// fábrica: transforma o objeto do JSON na classe certa
export const criarVaga = (dados) => (dados.tipo === "frontend" ? new VagaFrontEnd(dados) : new Vaga(dados));

export function analisarVagas(vagas, candidato) {
  return vagas.map((vaga) => vaga.calcularCompatibilidade(candidato));
}

export function melhorVaga(resultados) {
  if (resultados.length === 0) return null;
  return resultados.reduce((melhor, atual) => {
    if (atual.percentual > melhor.percentual) return atual;
    if (atual.percentual === melhor.percentual && atual.vaga.salario > melhor.vaga.salario) return atual;
    return melhor;
  });
}

// recomendação: habilidades que mais faltam no conjunto de vagas
export function gerarRecomendacao(resultados, candidato) {
  const contagem = resultados
    .flatMap((r) => r.faltantes)
    .reduce((acc, hab) => {
      acc[hab] = (acc[hab] || 0) + 1;
      return acc;
    }, {});

  const ranking = Object.entries(contagem).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (ranking.length === 0) {
    return `Parabéns, ${candidato.nome}! Você cobre todos os requisitos. Foque em projetos de portfólio.`;
  }
  const lista = ranking.map(([hab, qtd]) => `${hab} (pedido em ${qtd} ${qtd === 1 ? "vaga" : "vagas"})`).join(", ");
  const prazo = candidato.experienciaMeses < 6 ? "Comece pelos fundamentos e" : "Com sua bagagem,";
  return `${prazo} priorize estudar: ${lista}.`;
}

// callback: executa a análise e entrega o resultado para quem chamou
export function executarAnalise(vagas, candidato, aoConcluir) {
  const resultados = analisarVagas(vagas, candidato);
  aoConcluir(resultados, melhorVaga(resultados), gerarRecomendacao(resultados, candidato));
}

// closure: contador de análises da sessão
export function criarContador() {
  let total = 0;
  return {
    incrementar: () => ++total,
    valor: () => total,
  };
}
