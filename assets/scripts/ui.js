// ui.js — TELA: formulário, mensagens e cards
const $ = (seletor) => document.querySelector(seletor);

const formatarSalario = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// evita injeção de código malicioso
const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function lerFormulario(form) {
  const dados = new FormData(form);
  return {
    nome: dados.get("nome").trim(),
    area: dados.get("area"),
    habilidades: dados
      .get("habilidades")
      .split(",")
      .map((h) => h.trim())
      .filter((h) => h !== ""),
    experiencia: dados.get("experiencia"),
  };
}

export function validar(perfil) {
  const erros = {};
  if (perfil.nome.length < 2) erros.nome = "Informe seu nome (mínimo 2 letras).";
  if (!perfil.area) erros.area = "Selecione uma área de interesse.";
  if (perfil.habilidades.length < 2) erros.habilidades = "Informe pelo menos 2 habilidades separadas por vírgula.";
  const exp = Number(perfil.experiencia);
  if (perfil.experiencia === "" || !Number.isInteger(exp) || exp < 0 || exp > 600)
    erros.experiencia = "Informe os meses de experiência (número inteiro de 0 a 600).";
  return erros;
}

export function mostrarErros(form, erros) {
  ["nome", "area", "habilidades", "experiencia"].forEach((campo) => {
    const input = form.elements[campo];
    const msg = $(`#erro-${campo}`);
    if (msg) msg.textContent = erros[campo] ?? "";
    if (input) {
      input.setAttribute("aria-invalid", erros[campo] ? "true" : "false");
      input.classList.toggle("invalido", Boolean(erros[campo]));
    }
  });
  const primeiro = Object.keys(erros)[0];
  if (primeiro && form.elements[primeiro]) form.elements[primeiro].focus();
}

export function preencherFormulario(form, perfil) {
  form.elements.nome.value = perfil.nome;
  form.elements.area.value = perfil.area;
  form.elements.habilidades.value = perfil.habilidades.join(", ");
  form.elements.experiencia.value = perfil.experienciaMeses;
}

export function renderPerfil(candidato) {
  const el = $("#cartao-perfil");
  if (!el) return;
  if (!candidato) {
    el.hidden = true;
    el.innerHTML = "";
    return;
  }
  el.hidden = false;
  el.innerHTML = `
    <h3>${escapar(candidato.nome)}</h3>
    <p>${escapar(candidato.area)} · ${escapar(candidato.descreverExperiencia())}</p>
    <ul class="tags">${candidato.habilidades.map((h) => `<li class="tag">${escapar(h)}</li>`).join("")}</ul>`;
}

export function mostrarStatus(tipo, mensagem) {
  const el = $("#status");
  if (!el) return;
  el.className = `status status--${tipo}`;
  el.textContent = mensagem;
  if (tipo === "erro") el.setAttribute("role", "alert");
  else el.setAttribute("role", "status");
}

export const limparStatus = () => mostrarStatus("oculto", "");

export function renderContador(total) {
  const el = $("#contador");
  if (el) el.textContent = total > 0 ? `Análises feitas nesta sessão: ${total}` : "";
}

function criarCard(resultado, ehMelhor) {
  const { vaga, percentual, classificacao, encontradas, faltantes } = resultado;
  const card = document.createElement("article");
  card.classList.add("card", `card--${classificacao === "Média" ? "media" : classificacao.toLowerCase()}`);
  if (ehMelhor) card.classList.add("card--melhor");
  card.innerHTML = `
    <header class="card__topo">
      <p class="card__empresa">${escapar(vaga.empresa)}</p>
      <h3 class="card__cargo">${escapar(vaga.cargo)}</h3>
      <p class="card__meta">${escapar(vaga.rotulo())} · ${formatarSalario(vaga.salario)}</p>
    </header>
    <div class="card__placar">
      <span class="card__percentual">${percentual}%</span>
      <span class="selo selo--${classificacao === "Média" ? "media" : classificacao.toLowerCase()}">${classificacao}</span>
    </div>
    <div class="barra" role="progressbar" aria-valuenow="${percentual}" aria-valuemin="0" aria-valuemax="100" aria-label="Compatibilidade com ${escapar(vaga.cargo)}">
      <span style="width:${percentual}%"></span>
    </div>
    <h4>Você já tem</h4>
    <ul class="tags">${encontradas.length ? encontradas.map((h) => `<li class="tag tag--ok">${escapar(h)}</li>`).join("") : '<li class="tag">Nenhuma ainda</li>'}</ul>
    <h4>Falta aprender</h4>
    <ul class="tags">${faltantes.length ? faltantes.map((h) => `<li class="tag tag--falta">${escapar(h)}</li>`).join("") : '<li class="tag tag--ok">Nada! 🎉</li>'}</ul>`;
  return card;
}

export function renderResultados(resultados, melhor, recomendacao) {
  const lista = $("#lista-vagas");
  if (!lista) return;
  lista.innerHTML = "";
  const destaque = $("#destaque");

  if (resultados.length === 0) {
    if (destaque) destaque.hidden = true;
    mostrarStatus("vazio", "Nada encontrado: nenhuma vaga corresponde a esse filtro.");
    return;
  }
  limparStatus();
  resultados.forEach((r) => lista.appendChild(criarCard(r, melhor && r.vaga.id === melhor.vaga.id)));

  if (destaque) {
    destaque.hidden = !melhor;
    if (melhor) {
      destaque.innerHTML = `
        <h3>⭐ Vaga mais compatível: ${escapar(melhor.vaga.cargo)} na ${escapar(melhor.vaga.empresa)} (${melhor.percentual}%)</h3>
        <p><strong>Recomendação de estudo:</strong> ${escapar(recomendacao)}</p>`;
    }
  }
}

export function aplicarTema(tema) {
  const escuro = tema === "escuro";
  document.documentElement.classList.toggle("tema-escuro", escuro);
  const botao = $("#botao-tema");
  if (botao) {
    botao.setAttribute("aria-pressed", String(escuro));
    botao.textContent = escuro ? "☀️ Tema claro" : "🌙 Tema escuro";
  }
}
