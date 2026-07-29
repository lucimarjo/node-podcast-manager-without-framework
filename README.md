# 🎙️ Podcast API (Without Framework)

API RESTful desenvolvida em **Node.js** e **TypeScript** para gerenciamento e filtragem de episódios de podcasts. O objetivo principal deste projeto foi construir uma aplicação back-end sólida utilizando apenas os módulos nativos do Node.js, **sem o uso de frameworks**.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** (Módulo nativo `http`)
- **TypeScript**
- **JSON** (para persistência de dados simulada)

---

## 📐 Arquitetura da Aplicação

A aplicação foi estruturada seguindo o padrão de separação de responsabilidades (Layered Architecture):

[Imagem do fluxograma](https://github.com/lucimarjo/node-podcast-manager-without-framework/blob/main/docs/arch/arch.png?raw=true)

### Fluxo de Requisição:

1. **Porta (3333):** O servidor escuta as requisições HTTP de entrada.
2. **Podcast Controller:** Recebe a requisição (`IncomingMessage`), extrai parâmetros/módulos e define o cabeçalho/status code da resposta (`ServerResponse`).
3. **Services (`ListEpisodes` / `filterEpisodes`):** Contém a regra de negócio da aplicação (listar todos ou filtrar por nome do podcast).
4. **Data (`EpRepository`):** Camada de acesso aos dados que lê as informações do arquivo JSON.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** instalado (versão 18 ou superior recomendada)
- **npm** ou **yarn**

### Passo a Passo

1. **Clone o repositório:**

```bash
git clone https://github.com/lucimarjo/lucimarjo.git
```

2. **Acesse a pasta do projeto:**

```bash
cd node-podcast-manager-without-framework
```

3. **Instale as dependências:**

```bash
npm install

```

4. **Configure as Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz do projeto e defina a porta:

```env
PORT=3333
```

5. **Inicie o servidor:**

```bash
npm run start:dev

```

O servidor estará rodando na porta `3333`: `http://localhost:3333`

---

## 📍 Rotas da API

| Método | Endpoint               | Descrição                                            |
| ------ | ---------------------- | ---------------------------------------------------- |
| `GET`  | `/api/list`            | Retorna a lista completa de episódios de podcasts.   |
| `GET`  | `/api/filter?p={NOME}` | Retorna os episódios filtrados pelo nome do podcast. |

### Exemplo de Resposta (`200 OK`)

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow Podcast #300",
    "videoId": "pQ3m... ",
    "category": ["fitness", "bodybuilding"]
  }
]
```

---
