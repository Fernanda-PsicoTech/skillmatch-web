// main.js — ponto de entrada: orquestra dados × regras × tela
import { Candidato, executarAnalise, criarContador } from "./motor.js";
import { carregarVagas, salvarPerfil, lerPerfil, apagarPerfil, lerTema, salvarTema } from "./dados.js";
import * as ui from "./ui.js";

const form = document.querySelector("#form-perfil");
const filtroModalidade = document.querySelector("#filtro-modalidade");
const ordenacao = document.querySelector("#ordenacao");
const contador = criarContador();

let vagas = [];
let candidato = null;

const paraCandidato = (p) => new Candidato(p.nome, p.area, p.habilidades, Number(p.experienciaMeses ?? p.experiencia ?? 0));

function atualizarTela() {
  if (!candidato) {
    ui.mostrarStatus("vazio", "Preencha seu perfil para ver sua compatibilidade com as vagas.");
    return;
  }
  const modalidade = filtroModalidade ? filtroModalidade.value : "todas";
  const filtradas = vagas.filter((v) => modalidade === "todas" || v.modalidade === modalidade);

  executarAnalise(filtradas, candidato, (resultados, melhor, recomendacao) => {
    const criterio = ordenacao ? ordenacao.value : "compatibilidade";
    const ordenados = [...resultados].sort((a, b) =>
      criterio === "salario" ? b.vaga.salario - a.vaga.salario : b.percentual - a.percentual || b.vaga.salario - a.vaga.salario
    );
    ui.renderResultados(ordenados, melhor, recomendacao);
  });
}

async function iniciar() {
  ui.aplicarTema(lerTema());

  const salvo = lerPerfil();
  if (salvo && form) {
    candidato = paraCandidato(salvo);
    ui.preencherFormulario(form, candidato);
    ui.renderPerfil(candidato);
  }

  ui.mostrarStatus("carregando", "Carregando vagas…");
  try {
    vagas = await carregarVagas();
    if (vagas.length === 0) {
      ui.mostrarStatus("vazio", "Nada encontrado: o catálogo de vagas está vazio.");
      return;
    }
    atualizarTela();
  } catch (erro) {
    console.error(erro);
    ui.mostrarStatus("erro", "Não foi possível carregar as vagas. Verifique sua conexão e recarregue a página.");
  }
}

if (form) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const dados = ui.lerFormulario(form);
    const erros = ui.validar(dados);
    ui.mostrarErros(form, erros);
    if (Object.keys(erros).length > 0) return;

    candidato = new Candidato(dados.nome, dados.area, dados.habilidades, Number(dados.experiencia));
    salvarPerfil(candidato);
    ui.renderPerfil(candidato);
    ui.renderContador(contador.incrementar());
    if (vagas.length) {
      atualizarTela();
      const secaoResultados = document.querySelector("#resultados");
      if (secaoResultados) secaoResultados.scrollIntoView({ behavior: "smooth" });
    }
  });
}

const botaoLimpar = document.querySelector("#botao-limpar");
if (botaoLimpar) {
  botaoLimpar.addEventListener("click", () => {
    apagarPerfil();
    candidato = null;
    if (form) form.reset();
    ui.mostrarErros(form, {});
    ui.renderPerfil(null);
    const lista = document.querySelector("#lista-vagas");
    if (lista) lista.innerHTML = "";
    const destaque = document.querySelector("#destaque");
    if (destaque) destaque.hidden = true;
    atualizarTela();
  });
}

if (filtroModalidade) filtroModalidade.addEventListener("change", atualizarTela);
if (ordenacao) ordenacao.addEventListener("change", atualizarTela);

const botaoTema = document.querySelector("#botao-tema");
if (botaoTema) {
  botaoTema.addEventListener("click", () => {
    const novo = document.documentElement.classList.contains("tema-escuro") ? "claro" : "escuro";
    salvarTema(novo);
    ui.aplicarTema(novo);
  });
}

iniciar();
