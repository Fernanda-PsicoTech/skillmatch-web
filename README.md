# SkillMatch Web — Compatibilidade com Vagas Front-End Júnior

Aplicação web desenvolvida como projeto avaliativo do **Módulo 01: Front-End** da trilha de Desenvolvimento de Software Profissionalizante do programa **Carreira Tech / SCTEC**.

---

## 🎯 Sobre o Projeto

O **SkillMatch Web** é uma Single Page Application (SPA) que analisa as habilidades técnicas informadas por um candidato a desenvolvedor Front-End Júnior e calcula o percentual de compatibilidade com vagas reais do mercado.

A aplicação calcula:
- **Percentual de compatibilidade** exato para cada vaga.
- **Habilidades encontradas** (que o candidato já possui) e **faltantes** (que precisa estudar).
- **Classificação automática** da compatibilidade em **Alta** (≥70%), **Média** (40%–69%) ou **Baixa** (<40%).
- **Destaque da vaga ideal** com **recomendação personalizada de estudos** baseada na principal lacuna técnica.

---

## 🚀 Tecnologias e Técnicas Utilizadas

- **HTML5 Semântico & Acessibilidade (WCAG):** tags estruturais (`header`, `main`, `section`, `article`, `footer`), formulário com rótulos `label for` associados a `input id`, atributos `aria-invalid`, `role="alert"` e contraste adequado.
- **SEO On-Page:** meta tags de descrição, título descritivo e tag de idioma (`pt-BR`).
- **CSS3 Moderno & Responsivo (Mobile-First):** variáveis CSS (Custom Properties), Flexbox, suporte a tema Claro e Escuro, e media queries para telas móveis, tablets e desktops.
- **JavaScript Puro (ES6+):**
  - Modularização via **ES Modules** (`motor.js`, `dados.js`, `ui.js` e `main.js`).
  - **Programação Orientada a Objetos (POO):** classe `Vaga` e classe derivada `VagaFrontEnd` com herança (`extends`, `super` e método `rotulo`).
  - **Métodos Funcionais de Array:** `map`, `filter`, `reduce`, `some` e `find`.
  - **Closures e Callbacks:** contador de análises da sessão e função de orquestração de análise.
  - **Persistência Local:** `localStorage` para manter os dados do perfil e a preferência de tema.
  - **Consumo de Dados Assíncrono:** `fetch` com `async/await` consumindo `vagas.json` com tratamento de estados (carregando, vazio e erro).

---

## 📁 Estrutura de Pastas

```text
skillmatch-web/
├── assets/
│   ├── data/
│   │   └── vagas.json
│   ├── img/
│   │   └── logo.svg
│   ├── scripts/
│   │   ├── dados.js
│   │   ├── main.js
│   │   ├── motor.js
│   │   └── ui.js
│   └── styles/
│       └── index.style.css
├── index.html
└── README.md
```

---

## 🔗 Links do Projeto

- **Deploy (Aplicação no ar):** [SkillMatch Web no GitHub Pages](https://fernanda-psicotech.github.io/skillmatch-web/)
- **Quadro Kanban no Trello:** [SkillMatch Web - Gestão de Desenvolvimento](https://trello.com/b/0aQpu0pq/skillmatch-web-gestão-de-desenvolvimento)
- **Vídeo de Apresentação:** *(Link do Google Drive após a gravação)*

---

## 👩‍💻 Autora

- **Nome:** Fernanda Marques Pacheco
- **Trilha:** Desenvolvedor de Software Profissionalizante — Carreira Tech / SCTEC
- **Módulo:** 01 — Front-End
