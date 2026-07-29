# Podcast Manager

### Descrição

Um app ao estilo Netflix, aonde possa centralizar diferentes podcasts separados por categoria

### Domínio

Podcasts feitos em vídeo

### Features

- Listar os episódios dos podcasts em sessões de categorias
- [Saúde, Fitness, Mentalidade, Humor]
- Filtrar episódios por nome de Podcasts

## Como

#### Feature:

- Listar os episódios dos podcasts em sessões de categorias

### Como será implementado:

Será retornado em uma api rest (json) o nome do podcast, nome do episódio, imagem de capa, categoria e o link.

```js
[
  {
    podcastName: "flow",
    episodeName: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30&pp=0gcJCaMLAYcqIYzv",
    category: ["Saúde", "Bodybuilder"],
  },
];
```
