<div align="center">

# 🔎 Dossiê QA · Portfólio

**Portfólio interativo de QA, Testes Automatizados e Gestão Ágil — José Rian (`jsrian`)**

Site estático com estética de dossiê de investigação para apresentar projetos de qualidade de software, habilidades técnicas em uma bolsa de campo interativa, próximos passos e contato.

![Status](https://img.shields.io/badge/status-ativo-2ea44f)
![Stack](https://img.shields.io/badge/stack-HTML5%20%7C%20CSS3%20%7C%20JS-0969da)

</div>

---

## 📑 Sumário

- [Sobre](#-sobre)
- [Como funciona](#-como-funciona)
- [Funcionalidades](#-funcionalidades)
- [Requisitos](#-requisitos)
- [Execução local](#-execução-local)
- [Status do projeto](#-status-do-projeto)
- [Roadmap](#-roadmap)
- [Suporte](#-suporte)

---

## 📖 Sobre

O **Dossiê QA** apresenta a trajetória e os projetos de **José Rian** (estudante de Ciência da Computação na UFPB, com foco em QA, testes automatizados, Scrum e gestão ágil) em formato de investigação interativa.

---

## 🔄 Como funciona

```mermaid
flowchart TD
    A["1️⃣ Ficha do Investigador"] --> B["2️⃣ Projetos Analisados"]
    B --> C["3️⃣ Bolsa de Campo"]
    C --> D["4️⃣ Próximas Expedições"]
    D --> E["5️⃣ Mural de Suspeitos"]
    E --> F["6️⃣ Enviar um Sinal (Contato)"]
```

1. **Ficha do Investigador** — Apresentação principal, acesso direto ao GitHub e modo lanterna.
2. **Projetos Analisados** — Projetos reais (`SauceDemo` e `GestFlux`) com botões para abrir ou arquivar todos os casos.
3. **Bolsa de Campo** — Ferramentas com ícones SVG reais, filtro por compartimentos e painel inspetor detalhado.
4. **Próximas Expedições** — Lista de evoluções e estudos planejados em QA.
5. **Mural de Suspeitos** — Interação lúdica com desafios clássicos de QA e seus métodos de investigação.
6. **Enviar um Sinal** — Contato por e-mail, LinkedIn e GitHub.

---

## ✨ Funcionalidades

- 🔦 **Modo lanterna interativo**, com rastreamento do ponteiro e atalho `Esc` para desligar.
- 📂 **Controle de casos**, permitindo expandir ou arquivar todos os projetos de uma só vez.
- 🎒 **Bolsa de Campo**, com 11 ferramentas em ícones SVG reais, abas de compartimento (*Todos*, *Testes & CI*, *Linguagens*, *Gestão*) e painel inspetor acessível.
- 🕵️ **Mural de suspeitos**, exibindo o laudo técnico de cada tipo de falha (*Bug intermitente*, *Regressão*, *Caso de borda*, *Requisito ambíguo*).
- ♿ **Acessibilidade**, com suporte a navegação por teclado, regiões `aria-live` e `prefers-reduced-motion`.

---

## 💻 Requisitos

| Item | Requisito |
|---|---|
| **Navegador** | Qualquer navegador moderno (Chrome, Edge, Firefox, Safari) |
| **Servidor local (opcional)** | Node.js, Python ou extensão Live Server |

---

## 📥 Execução local

### 1. Abertura direta

Abra o arquivo `index.html` diretamente no navegador.

### 2. Via servidor estático (recomendado)

Na raiz do projeto, execute um servidor estático local de sua preferência (por exemplo, `npx serve .` ou `Live Server` no VS Code) e acesse `http://localhost:8080` (ou a porta exibida no terminal).

---

## 🚧 Status do projeto

| Área | Status |
|---|---|
| Estrutura HTML5 semântica | Concluído |
| Identidade visual e responsividade CSS | Concluído |
| Bolsa de Campo com ícones SVG reais | Concluído |
| Suíte de testes automatizados (E2E/unidade) | Planejado |

---

## 🧭 Roadmap

O que vem a seguir, como na seção **Próximas Expedições** do site:

- Testes de APIs REST e schemas
- Testes de regressão e smoke do GestFlux (E2E)
- Testes de unidade e integração com JUnit 5 e Pytest

---

## 💬 Suporte

Encontrou algum problema visual ou sugestão de melhoria? Entre em contato pelo [GitHub (@jsrian)](https://github.com/jsrian).

---

<div align="center">

Desenvolvido por **José Rian (`jsrian`)**

</div>
