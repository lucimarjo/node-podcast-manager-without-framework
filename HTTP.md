## HTTP

Ao criar um projeto deve-se primeiro configurar o Request e Response

Cria uma variável com valor igual a

```js
http.createServer();
```

Como parâmetro passa o request e response

```js
http.createServer((request, response) => {});
```

É necessário passar o tipo dos dois

```js
http.createServer((request: http.IncomingMessage, response: http.ServerResponse)=> {})

```

##### GET

Quando um método retorna um valor, deve ser usado o método GET. Caso o método a ser usado seja GET irá retornar o valor pedido. Dentro da chaves na configuração do createServer escreve-se

```js

if (request.method === "GET"){

&#x20;  nomeFunção(request, response)

}

```

.env

Para utilizar alguma variável ambiente, deve dar o valor a uma constante

```js

process.env.(nome-variavel)

```

## Controller

Primeiro deve-se importar o Request e Response usando os tipos dados a eles quando foram configurados

```js
import { IncomingMessage, ServerResponse } from "htttp";
```

cria-se então uma função para exportar a resposta do http response

```js

export const get=(request:IncomingMessage, response: ServerResponse) =>{

```

##### HEAD

Após as chaves começa a configurar o header e o contente

```js
response.writeHead(200, { "content-type": "text" });
```

Nesse caso foi 200 pois deu certo. Logo após coloca mensagens, existem várias, essa diz o tipo do conteúdo que será retorando

##### CONTENT

Na próxima linha vamos já escrever no contente, colocando o conteúdo em si que será exportado

```js

response.end({

&#x20;  name: "Lucas"

});

```

.end pois não terá nada após isso, é o fim do response

### ROTAS

Para criar vários GETs com funções diferentes (um vai pra X e outro pra Y) usamos as rotas. Elas definem o caminho que o serviço vai, dizendo qual GET usar

No Controller cria-se as funções que vão levar a diferentes caminhos, e no arquivo principal diferenciamos os GETs a serem utilizados

```js

if(request.method==="GET" \&\& request.url==="/api/list"){

&#x20;  getListEpisodes()

}

else if(request.method==="GET" \&\& request.url==="/api/filter){

&#x20;  getFilterEpisodes()

}
```

O que diferencia os dois GETs é a rota que vão a depender da URL que o site levar. Se a URL for "localhost:porta/api/list" levará a função "getListEpisodes()". Diferente da "localhost:porta/api/filter" que levará para "getFilterEpisodes()"

## FS

Função que já vem no Node.js, tem várias funções, entre elas, a que usei foi a de ler um arquivo JSON.

Entre os . de leitura(read), escolhi o .readFileSync() por só terminar de executar quando acabar a leitura.

Ele pede dois parâmetros, o arquivo a ser lido, e o encoder, no caso do português brasileiro é "utf-8"

## PATH

Lê um diretório especifico

## Stringfy

Transforma um JSON em um texto

## Parse

Transforma um texto em um JSON

## Interface

```js

Interface podcast{

...

}

```

Cria uma "forma" que o arquivo passado deve seguir

Exemplo de Interface passada:

```js

async function repositoryPodcast(): Promise<podcast>{

&#x20;  const rawData = fs.readFileSync(pathData, "utf-8");

&#x20;  const jsonFile = JSON.parse(rawData);

```

## ? como parâmetro

em typescript ao passar

```js

async function nomeFunção(parâmetro?:formato)
```

O ? diz que esse parâmetro é opcional, ao chamar essa função poderá ou não utilizar desse parâmetro
