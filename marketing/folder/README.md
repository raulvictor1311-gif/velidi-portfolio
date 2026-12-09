# Folder VELIDI.AI — A4 três dobras (feira de empreendedores)

Arquivo para a gráfica: `out/folder-velidi-a4-3dobras.pdf` (2 páginas: lado externo e lado interno).

## Especificação para a gráfica
- **Formato aberto:** A4 deitado, 297 × 210 mm. **Fechado:** ~100 × 210 mm.
- **Sangria:** 3 mm em todos os lados (o PDF tem 303 × 216 mm).
- **Dobras:** três dobras (tríptico / "carta"), painéis de 97 · 100 · 100 mm.
  A aba de 97 mm é a que dobra para dentro.
- **Frente e verso:** página 1 = lado externo (aba · verso · capa); página 2 = lado interno.
- **Papel sugerido:** couché 150 g ou 170 g, com laminação fosca (fica premium e não marca o preto).
- O fundo é escuro: peça à gráfica **preto calçado** (preto rico) para o preto ficar profundo.
- O PDF é RGB; a gráfica converte para CMYK. Peça uma **prova** antes da tiragem, principalmente do dourado.

## QR codes
- WhatsApp: abre conversa com a mensagem "Olá Raul! Vi seu folder da VELIDI.AI."
- Portfólio: https://velidi-portfolio.vercel.app
Os dois foram testados lendo a imagem gerada. Teste também com o celular na prova impressa.

## Como editar
Textos, cores e a lista de projetos ficam em `src/folder.html`. Depois de editar, gere de novo na raiz do repositório:

```bash
node marketing/folder/render.js
```
