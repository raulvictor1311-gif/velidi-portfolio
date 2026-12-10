# VELEADS · peças de marketing

- `src/video.html`: Reels/Story 9:16, 22 s. Abra no navegador para ver em loop.
- `src/banner.html`: feed 4:5 (1080 × 1350) e story 9:16 (1080 × 1920).
- `src/img/`: telas reais do VELEADS (prévia de site e painel de demonstração, com empresas fictícias).

Gerar tudo (na raiz do repositório, com Playwright e ffmpeg):

    node marketing/veleads/render.js

Saída em `marketing/veleads/out/`. O vídeo sai sem áudio: escolha a música no próprio Instagram.
