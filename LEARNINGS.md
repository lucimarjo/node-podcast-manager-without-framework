# 🧠 Aprendizados e Conceitos Aplicados / _Learnings & Concepts Applied_

---

## 🌐 1. Módulo HTTP Nativo / _Native HTTP Module_

### Configuração do Servidor / _Server Setup_

Em aplicações Node.js sem frameworks, o servidor é instanciado através do método `http.createServer()`. Ele recebe uma função de _callback_ com os objetos de requisição (`request`) e resposta (`response`).

_In Node.js applications without frameworks, the server is instantiated via `http.createServer()`. It receives a callback function containing the `request` and `response` objects._

```typescript
import http from "node.js:http";

// Tipagem explícita dos objetos nativos
// Explicit typing for native objects
const server = http.createServer(
  (request: http.IncomingMessage, response: http.ServerResponse) => {
    ...// Lógica do servidor / Server logic
  }
);

```

### Roteamento e Métodos HTTP / _Routing & HTTP Methods_

O roteamento manual é feito inspecionando as propriedades `request.method` e `request.url`:

_Manual routing is achieved by inspecting the `request.method` and `request.url` properties:_

```typescript
if (request.method === "GET" && request.url === "/api/list") {
  await getListEpisodes(request, response);
} else if (
  request.method === "GET" &&
  request.url?.startsWith("/api/episode")
) {
  await getFilterEpisodes(request, response);
}
```

---

## 🎛️ 2. Controller & Respostas HTTP / _Controller & HTTP Responses_

### Cabeçalhos e Status Code / _Headers & Status Code_

O método `response.writeHead()` define o **Status Code** e os **Headers** da resposta (como o tipo de conteúdo devolvido):

_The `response.writeHead()` method sets the response **Status Code** and **Headers** (such as the content type being delivered):_

```typescript
// Define o status 200 (OK) e o formato JSON
// Sets status 200 (OK) and JSON format
response.writeHead(StatusCode.OK, {
  [Property.CONTENT_TYPE]: ContentType.JSON,
});
```

### Corpo da Resposta / _Response Body_

O método `response.end()` finaliza a transmissão da resposta. Como o protocolo HTTP trafega dados em formato de texto/buffer, dados em JSON precisam ser serializados com `JSON.stringify()` antes do envio:

_The `response.end()` method finalizes the response transmission. Since HTTP transmits data as text/buffers, JSON objects must be serialized with `JSON.stringify()` before sending:_

```typescript
// O método end() aguarda uma string ou Buffer, não um objeto direto
// The end() method expects a string or Buffer, not a raw object
response.end(JSON.stringify(content));
```

---

## 📂 3. Manipulação de Arquivos e Caminhos / _File System & Path Modules_

### `fs` (File System)

Utilizado para ler e escrever arquivos no sistema operacional. Para a leitura síncrona do banco de dados em JSON, utiliza-se `fs.readFileSync()` informando o _encoding_ (ex: `"utf-8"` para suporte a caracteres universais/acentuação):

_Used to read and write files in the operating system. For synchronous database reading, `fs.readFileSync()` is used with explicit encoding (e.g., `"utf-8"` for universal character support):_

```typescript
import fs from "fs";
const rawData = fs.readFileSync(filePath, "utf-8");
```

### `path`

Garante que o caminho até o arquivo de dados seja resolvido de forma absoluta e independente do sistema operacional (Windows/Linux/macOS):

_Ensures file paths are resolved absolutely and cross-platform across operating systems (Windows/Linux/macOS)._

---

## 🔄 4. Serialização de Dados / _Data Serialization_

- **`JSON.stringify(data)`**: Serializa objetos/arrays do JavaScript em uma `string` formatada em JSON para envio via HTTP ou gravação em disco.
  _(Converts JavaScript objects/arrays into a JSON-formatted string for HTTP transmission or disk storage)._
- **`JSON.parse(string)`**: Desserializa um texto formatado em JSON convertendo-o de volta para estruturas de dados tratáveis do JavaScript.
  _(Parses a JSON-formatted string back into usable JavaScript data structures)._

---

## 🔷 5. TypeScript: Interfaces e Parâmetros Opcionais / _Interfaces & Optional Parameters_

### Interfaces

Definem o contrato (a "forma") que um objeto deve seguir, garantindo **Type Safety** (segurança de tipos) e _autocompletion_ na IDE durante o desenvolvimento:

_Define the contract (shape) an object must follow, ensuring type safety and IDE autocompletion during development:_

```typescript
export interface PodcastModel {
  podcastName: string;
  episode: string;
  videoId: string;
  cover: string;
  link: string;
  category: string[];
}
```

### Parâmetros Opcionais (`?`) / _Optional Parameters (`?`)_

O operador `?` indica que um parâmetro da função ou propriedade do modelo não é obrigatório:

_The `?` operator marks a function parameter or model property as optional:_

```typescript
// O parâmetro 'podcastName' pode ser uma string ou undefined
// The 'podcastName' parameter can be a string or undefined
async function filterEpisodes(podcastName?: string): Promise<PodcastModel[]> {
  // Logic...
}
```

---

## ⚙️ 6. Variáveis de Ambiente Nativa / _Native Environment Variables_

Utilização do suporte nativo do Node.js (sem a necessidade da biblioteca `dotenv`) para ler configurações do ambiente via objeto global `process.env`:

_Leveraging Node.js native support (without third-party libraries like `dotenv`) to access environment configurations via the global `process.env` object:_

```typescript
const PORT = process.env.PORT || 3000;
```
