# Como editar o site oficial Arcanjo Tênis

O projeto já integra **toda a identidade oficial** do pacote `Arcanjo-Tenis-PACOTE-COMPLETO-COMPARTILHAR.zip` (Monograma A, Bola Alada, Raquete Alada, Coach Arcanjo 3D recortado em PNG transparente, Pranchas 2D de biomecânica e a página completa do E-book Mestre).

---

## 1. Estrutura de arquivos

- `index.html` — Loja de achados estilo Madeireira Tênis (estética verde e preto + links de afiliado do Mercado Livre + Guias 2D com modal contendo GIFs em looping + Vitrine de Animações + Banner dos E-books).
- `ebook.html` — Página oficial de vendas do **E-book Mestre Arcanjo Tênis** (linkada no botão amarelo-lima **`E-book`** do menu e no banner final), já integrada aos GIFs em looping e aos 2 PDFs oficiais.
- `ebook-vol1-interativo.html` — **E-book 01 reformulado** (13 páginas com Monograma A, Raquete Alada, Bola Alada, Coach 3D e página final com 4 GIFs em looping!).
- `ebook-vol2-interativo.html` — **E-book 02 reformulado** (7 páginas — Guia do Professor com 6 aulas prontas de 60 min + página final com 4 GIFs em looping!).
- `assets/pdfs/Ebook-01-Arcanjo-Tenis-OFICIAL.pdf` e `assets/pdfs/Ebook-02-Arcanjo-Tenis-OFICIAL.pdf` — **PDFs prontos para venda** compilados diretamente dos HTMLs acima em Clean A4.
- `assets/gifs/` — Os 4 GIFs animados em looping oficial (`coach-saque-loop.gif`, `coach-forehand-loop.gif`, `coach-dois-cones-loop.gif`, `coach-footwork-loop.gif`).
- `styles.css` — Cores, espaçamentos e responsividade (variáveis `:root` no topo).
- `script.js` — Filtros por categoria, busca em tempo real, modo escuro/claro e modal com as pranchas 2D.
- `assets/marca/logos/` — Todas as 5 logos oficiais (PNG + SVG) + `logo-monograma-icone.svg`.
- `assets/marca/coach/` — Personagem oficial 3D recortado em fundo transparente (`coach-hero-cutout.png`, `coach-forehand-cutout.png`, `coach-saque-cutout.png`).
- `assets/marca/guias/` — As 6 pranchas 2D oficiais (Forehand, Saque, Dois Cones, Semáforo, Footwork e 3 Zonas).
- `assets/produtos/` — Fotos dos produtos de exemplo.

---

## 2. Como trocar os links de afiliado do Mercado Livre

No `index.html`, procure `SEU-LINK-AFILIADO-` ou `SEU-LINK-OFERTA-` e cole o seu link curto de afiliado do Mercado Livre (`https://mercadolivre.com/sec/...`) nos 3 `href` do card (foto, título e botão **"Ver no Mercado Livre"**).

---

## 3. Como trocar a pose do Coach Arcanjo 3D no Hero

No `index.html`, na seção `<section class="hero">`, você pode alternar `src` da imagem `.hero-arte` entre:
- `assets/marca/coach/coach-hero-cutout.png` *(Coach com Prancheta + Bola Alada — padrão)*
- `assets/marca/coach/coach-forehand-cutout.png` *(Coach Forehand Contato)*
- `assets/marca/coach/coach-saque-cutout.png` *(Coach Saque Troféu)*

---

## 4. Como colocar seus links de checkout no E-book (`ebook.html`)

Abra `ebook.html` e substitua `#checkout-basico`, `#checkout-premium` e `#checkout-vip` pelos seus links reais da Hotmart, Kiwify ou Cakto.

---

## 5. Como subir novamente na rede local

```powershell
python -m http.server 8080 --bind 0.0.0.0
```

Acesse `http://localhost:8080` no computador ou `http://<IP-DO-PC>:8080` no celular conectado ao mesmo Wi-Fi.
