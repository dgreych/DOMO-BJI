# Domo — estúdio de software

Sites e sistemas sob medida em Bom Jesus do Itabapoana e região.

- [Estúdio](https://domo-estudio.pages.dev/)
- [Portfólio](https://domo-estudio.pages.dev/portfolio/)
- [Predador Lab](https://domo-estudio.pages.dev/portfolio/predador-lab/)
- [Beleza Leal](https://domo-estudio.pages.dev/beleza-leal/)

## Publicação

A raiz é servida pelo GitHub Pages em `/DOMO-BJI/`. Os links internos funcionam também na raiz da publicação independente da Domo na Cloudflare. O pacote para a Cloudflare inclui apenas a vitrine, o jurídico, a Beleza Leal, as rotas do portfólio e seus arquivos públicos. A cópia da Cloudflare substitui o prefixo canônico pelo domínio próprio do estúdio.

Os dez sites autorais usam marcas fictícias. As interações ocorrem no navegador, sem reservas ou pedidos externos. O Predador Lab guarda o progresso por origem do navegador. As fontes e os créditos fotográficos estão em `assets/estudio/`.

## Desenvolvimento

Use `python3 -m http.server 8080` na raiz e abra `http://localhost:8080/`. Para validar os testes, execute `node --test tests/*.test.mjs` com Node.js 22 ou posterior.
