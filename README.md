# The Acordo

Jogo de mistério em 3D low-poly, visto de cima, com 5 capítulos e 3 finais. Tudo roda direto no navegador, sem instalar nada.

**Jogar:** abra `docs/index.html` publicado no GitHub Pages (o link fica no topo deste repositório).

---

## Como o projeto está organizado

```
src/                  código-fonte (é aqui que se edita)
  index.html          só a estrutura das telas
  css/game.css        todo o visual das telas
  js/01-audio.js      sons e músicas gerados no próprio navegador
  js/02-cena-lounge.js       câmera, luzes, o lounge e os personagens
  js/03-controles-dialogo.js clique, teclado, minimapa, falas e decisões
  js/04-fluxo-telas.js       salvamento, trailer, carregamento, inventário
  js/05-piano-creditos.js    piano, vista lateral e créditos
  js/10-capitulo2.js         capítulo 2 (timer, alarme, missão fracassada)
  js/20-capitulos-comum.js   peças usadas pelos capítulos 3, 4 e 5
  js/21-capitulo3.js  js/22-capitulo4.js  js/23-capitulo5.js
  js/30-finais-loop.js       os três finais e o laço principal do jogo
public/               artes, sons e a página de créditos (fim.html)
docs/                 o jogo pronto, gerado pelo build (é o que vai pro ar)
tests/                testes automáticos que jogam o jogo de ponta a ponta
tools/                ferramentas de limpeza (checagem e remoção de código morto)
build.py              junta tudo em docs/
```

## Como atualizar

1. Editar os arquivos em `src/` (ou trocar artes em `public/art/`).
2. Rodar `python3 build.py`. Ele junta os arquivos num único `docs/index.html` e para se houver erro de sintaxe.
3. Rodar os testes em `tests/` antes de publicar.
4. Fazer o commit. O GitHub Pages publica `docs/` sozinho.

---

## Limpeza feita em dezembro de 2026

| | Antes | Depois |
|---|---|---|
| Arquivo do jogo | 430 KB, um arquivo só | 217 KB publicados, código dividido em 11 arquivos |
| Sons dentro do código (texto base64) | 4 sons, cerca de 200 KB | 0, viraram arquivos em `public/snd/` |
| Funções e variáveis que nunca eram usadas | 8 funções e 6 variáveis | 0 |
| Problemas apontados pelo verificador de código | 17 (2 erros) | 0 |
| Artes e sons sem uso no pacote | 41 arquivos (versões antigas) | 0 |

O que foi removido: a cutscene descartada, telas antigas do capítulo 2 e 3, a música de abertura antiga, a primeira versão dos créditos, o gerador de retratos antigo, as fotos de cena que não eram mais usadas e variáveis soltas. Também corrigi os sons curtos, que eram baixados de novo a cada uso.

## Regras para não voltar a bagunçar

Essas regras vêm das referências listadas no fim.

1. **Um estado por vez.** O jogo guarda em `S.state` em que tela está (`play`, `inv`, `piano`, `phone`, `map`, `fail`...). Clique, teclado e saídas de capítulo só agem em `play` e sem fala aberta. Isso evita o bug de sair do capítulo no meio de uma conversa. Antes de criar um novo `S.algumaCoisa=true`, ver se não é um novo estado.
2. **Texto separado da lógica.** Falas e itens ficam em listas (`say([...])`, `ITEMS`). Mudar uma fala não deve exigir mexer na regra do jogo.
3. **Uma porta de entrada para ações.** Toda interação passa por `act()`. É lá que ficam as travas (ocupado, fala aberta) e o controle das setas que somem.
4. **Tempo medido pelo relógio do quadro.** Movimento e timers usam o tempo entre quadros (`dt`), com limite para não “teleportar” quando a aba volta do segundo plano.
5. **Nada de arquivo grande escondido no código.** Imagem e som ficam em `public/`.
6. **Testar jogando.** Cada mudança roda os três testes de `tests/` antes de ir pro ar.
7. **Rodar o verificador.** `npx eslint` com `tools/eslint.config.js` acusa variável indefinida e código morto.

## Referências usadas

- Robert Nystrom, *Game Programming Patterns* (capítulos State e Game Loop): gameprogrammingpatterns.com
- MDN Web Docs, *Anatomy of a video game*: developer.mozilla.org/en-US/docs/Games/Anatomy
- three.js manual, *How to dispose of objects* e *Cleanup*: threejs.org/manual
- Cornell University, CS 3152, aula *Data-Driven Design*
- Code inComplete, *Javascript Game Foundations: State Management*
