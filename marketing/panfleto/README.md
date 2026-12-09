# Panfleto VELIDI.AI — A5 frente e verso

Arquivo para a gráfica: `out/panfleto-velidi-a5.pdf` (página 1 = frente, página 2 = verso).

## Especificação para a gráfica
- **Formato final:** A5, 148 × 210 mm, frente e verso (4x4 cores).
- **Sangria:** 3 mm em todos os lados (o PDF tem 154 × 216 mm). Margem de segurança: 7 mm.
- **Papel sugerido:** couché 115 g ou 150 g (brilho ou fosco). Para algo mais firme, 250 g com laminação fosca.
- O fundo é escuro: peça **preto calçado** (preto rico) e uma **prova** antes da tiragem, principalmente do dourado.
- O PDF é RGB; a gráfica converte para CMYK.

## QR codes
- WhatsApp (frente e verso): abre conversa com "Olá Raul! Vi seu panfleto da VELIDI.AI." — diferente do folder,
  para você saber de qual material o contato veio.
- Portfólio (verso): https://velidi-portfolio.vercel.app
Testados lendo a imagem gerada; teste também com o celular na prova impressa.

## Como editar
Textos e cores ficam em `src/panfleto.html`. Depois de editar, gere de novo na raiz do repositório:

```bash
node marketing/panfleto/render.js
```
