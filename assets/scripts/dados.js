// dados.js — fetch das vagas + localStorage
import { criarVaga } from "./motor.js";

const CHAVE_PERFIL = "skillmatch:perfil";
const CHAVE_TEMA = "skillmatch:tema";

// caminho relativo à PÁGINA (index.html), tratando os 3 estados
export async function carregarVagas(url = "./assets/data/vagas.json") {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Falha ao carregar vagas (HTTP ${resposta.status})`);
  const lista = await resposta.json();
  if (!Array.isArray(lista)) throw new Error("Formato de vagas inválido");
  return lista.map(criarVaga); // JSON -> instâncias de Vaga/VagaFrontEnd
}

// localStorage: guardamos apenas dados não sensíveis
export function salvarPerfil(perfil) {
  localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
}

export function lerPerfil() {
  const bruto = localStorage.getItem(CHAVE_PERFIL);
  if (bruto === null) return null; // trata primeira visita sem quebrar
  try {
    return JSON.parse(bruto);
  } catch {
    localStorage.removeItem(CHAVE_PERFIL);
    return null;
  }
}

export const apagarPerfil = () => localStorage.removeItem(CHAVE_PERFIL);
export const lerTema = () => localStorage.getItem(CHAVE_TEMA) ?? "claro";
export const salvarTema = (tema) => localStorage.setItem(CHAVE_TEMA, tema);
