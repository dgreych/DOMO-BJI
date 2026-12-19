# Domo — estúdio de software

- [Domo](https://domo-estudio.pages.dev/)
- [Sistema de gestão](https://domo-estudio.pages.dev/sistemas/)
- [Projetos](https://domo-estudio.pages.dev/portfolio/)

O painel simula vendas, estoque e financeiro em centavos no navegador. A simulação não realiza cobranças. Os onze trabalhos do catálogo incluem dez criações autorais.

## Execução e qualidade

Use um servidor HTTP estático na raiz. Os testes rodam com `node --test tests/*.test.mjs`. Para conferir uma página no aparelho, acrescente `?diagnostico=1` ao endereço. As medidas ficam no navegador e só são salvas se você baixar o relatório. Créditos de imagem e licenças estão em `assets/estudio/`.

A publicação do GitHub Pages usa o prefixo `/DOMO-BJI/`. A cópia do estúdio na Cloudflare usa a raiz do domínio e URLs canônicas próprias.
