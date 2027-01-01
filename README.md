# Com a Minha Cara

Kit escolar para imprimir em casa. A família coloca uma foto e o nome da criança; o rosto entra em uma de 27 molduras (dino, sereia, astronauta, bombeiro...) e saem até 12 folhas A4 em PDF. Tudo roda no aparelho: a foto não é enviada a ninguém.

**Situação atual e próximos passos:** [ESTADO.md](ESTADO.md) · **Regras para IAs:** [AGENTS.md](AGENTS.md)

| Pasta | Conteúdo |
| --- | --- |
| `pronto/app-etiquetas`, `pronto/app-completo` | os aplicativos dos dois planos |
| `pronto/pagina` | página de vendas, com teste grátis da foto |
| `pronto/anuncios` | dois vídeos e duas imagens |
| `site/` | pronta para publicar, com os aplicativos instaláveis |
| `exemplos/` | um kit completo em PDF e a folha dos 27 personagens |
| `fonte/` | `temas.js` (personagens), `motor.js` (folhas e PDF), `app.html`, `pagina.html` |
| `vendas.md` | textos de anúncio e e-mail de entrega |

## Refazer
Precisa de Node com Playwright e de Python com Playwright:

    node fonte/construir.js            # refaz pronto/
    python ferramentas/publicar.py     # refaz site/

Personagem novo: acrescente em `T`, dentro de `fonte/temas.js`, e o nome dele em `ORD`. Folha nova: acrescente em `FOLHAS`, dentro de `fonte/motor.js`.

Fontes Baloo 2 e Nunito: licença OFL. Desenhos e trilha sonora: próprios.
