# Charisma — Logo "Vertice" · Codice sorgente

> File di riferimento portatile. Se chiudi il programma, incollami questo file
> (o anche solo la sezione che ti serve) e rigenero il logo identico.
> Standard corrente: **Punto 1 + 2** (figura in simmetria esatta + anello allargato).

---

## 1. Colori (token)

| Ruolo | Hex |
|---|---|
| Calm presence (teal)        | `#0EA5A0` |
| Clear communication (viola) | `#7C3AED` |
| Real connection (arancio)   | `#E05A2B` |
| Utente / base (navy)        | `#13213F` |
| Bianco                      | `#FFFFFF` |

---

## 2. Geometria (viewBox `0 0 100 100`)

Costanti che definiscono il marchio. Non cambiarle: garantiscono la riproducibilità.

```
ARCHI (stroke, linecap round)
  viola  (alto):        M26.67 26.67 A33 33 0 0 1 73.33 26.67
  arancio(basso-dx):    M81.87 41.46 A33 33 0 0 1 58.54 81.87
  teal   (basso-sx):    M41.46 81.87 A33 33 0 0 1 18.13 41.46

TESTE PERSONE (cerchi r=6.5)
  viola   cx=50    cy=17
  arancio cx=78.58 cy=66.5
  teal    cx=21.42 cy=66.5

UTENTE CENTRALE
  testa:  cerchio cx=50 cy=34 r=6.5
  corpo:  M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z

SPESSORE TRATTO ARCHI
  lockup a colori : 5.5
  lockup mono     : 6.5
```

> **Nota stampa/PDF:** metti sempre `stroke-linecap="round"` sul singolo `<path>`
> (non solo sul `<g>`): in stampa Chrome non eredita il linecap dal gruppo ai figli,
> e le braccia uscirebbero a taglio netto invece che arrotondate. Gli SVG qui sotto
> sono già corretti.

---

## 3. Lockup ufficiali (SVG pronti)

### 3.1 PRIMARIO — tri-color, figura bianca (per fondo navy `#13213F`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="none" stroke-width="5.5" stroke-linecap="round">
    <path d="M26.67 26.67 A33 33 0 0 1 73.33 26.67" stroke-linecap="round" stroke="#7C3AED"/>
    <path d="M81.87 41.46 A33 33 0 0 1 58.54 81.87" stroke-linecap="round" stroke="#E05A2B"/>
    <path d="M41.46 81.87 A33 33 0 0 1 18.13 41.46" stroke-linecap="round" stroke="#0EA5A0"/>
  </g>
  <circle cx="50" cy="17" r="6.5" fill="#7C3AED"/>
  <circle cx="78.58" cy="66.5" r="6.5" fill="#E05A2B"/>
  <circle cx="21.42" cy="66.5" r="6.5" fill="#0EA5A0"/>
  <circle cx="50" cy="34" r="6.5" fill="#FFFFFF"/>
  <path d="M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z" fill="#FFFFFF"/>
</svg>
```

### 3.2 CHIARO — tri-color, figura navy (per fondo bianco)

Identico al primario ma l'ultimo `circle` e il `path` della figura sono `fill="#13213F"`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="none" stroke-width="5.5" stroke-linecap="round">
    <path d="M26.67 26.67 A33 33 0 0 1 73.33 26.67" stroke-linecap="round" stroke="#7C3AED"/>
    <path d="M81.87 41.46 A33 33 0 0 1 58.54 81.87" stroke-linecap="round" stroke="#E05A2B"/>
    <path d="M41.46 81.87 A33 33 0 0 1 18.13 41.46" stroke-linecap="round" stroke="#0EA5A0"/>
  </g>
  <circle cx="50" cy="17" r="6.5" fill="#7C3AED"/>
  <circle cx="78.58" cy="66.5" r="6.5" fill="#E05A2B"/>
  <circle cx="21.42" cy="66.5" r="6.5" fill="#0EA5A0"/>
  <circle cx="50" cy="34" r="6.5" fill="#13213F"/>
  <path d="M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z" fill="#13213F"/>
</svg>
```

### 3.3 MONO — un solo colore, tratti rinforzati (sotto i 48px, stampa, watermark)

Sostituisci `COLORE` con `#13213F` (inchiostro), `#FFFFFF` (su fondo scuro) o `#7C3AED` (tinta unita).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="none" stroke="COLORE" stroke-width="6.5" stroke-linecap="round">
    <path d="M26.67 26.67 A33 33 0 0 1 73.33 26.67" stroke-linecap="round"/>
    <path d="M81.87 41.46 A33 33 0 0 1 58.54 81.87" stroke-linecap="round"/>
    <path d="M41.46 81.87 A33 33 0 0 1 18.13 41.46" stroke-linecap="round"/>
  </g>
  <g fill="COLORE">
    <circle cx="50" cy="17" r="6.5"/>
    <circle cx="78.58" cy="66.5" r="6.5"/>
    <circle cx="21.42" cy="66.5" r="6.5"/>
    <circle cx="50" cy="34" r="6.5"/>
    <path d="M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z"/>
  </g>
</svg>
```

### 3.4 BICOLOR — persone in un colore, utente nell'altro (solo navy/viola/bianco)

Persone = `COL_A`, utente centrale = `COL_B`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="none" stroke="COL_A" stroke-width="6.5" stroke-linecap="round">
    <path d="M26.67 26.67 A33 33 0 0 1 73.33 26.67" stroke-linecap="round"/>
    <path d="M81.87 41.46 A33 33 0 0 1 58.54 81.87" stroke-linecap="round"/>
    <path d="M41.46 81.87 A33 33 0 0 1 18.13 41.46" stroke-linecap="round"/>
  </g>
  <g fill="COL_A">
    <circle cx="50" cy="17" r="6.5"/>
    <circle cx="78.58" cy="66.5" r="6.5"/>
    <circle cx="21.42" cy="66.5" r="6.5"/>
  </g>
  <circle cx="50" cy="34" r="6.5" fill="COL_B"/>
  <path d="M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z" fill="COL_B"/>
</svg>
```

---

## 4. Generatore PNG (canvas, 1024×1024)

Funzione usata per esportare i PNG. `arcCols` = `[viola, arancio, teal]` (usa lo stesso colore 3× per il mono); `userCol` = colore figura; `lw` = spessore archi (5.5 colore / 6.5 mono).

```js
const SIZE = 1024;
const ARCS = [
  "M26.67 26.67 A33 33 0 0 1 73.33 26.67",
  "M81.87 41.46 A33 33 0 0 1 58.54 81.87",
  "M41.46 81.87 A33 33 0 0 1 18.13 41.46",
];
const HEADS = [[50,17],[78.58,66.5],[21.42,66.5]];
const FIGURE = "M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z";

function drawCharisma(ctx, arcCols, userCol, lw, bg) {
  const inner = SIZE * 0.62, off = (SIZE - inner) / 2, s = inner / 100;
  if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, SIZE, SIZE); }
  ctx.save(); ctx.translate(off, off); ctx.scale(s, s);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = lw;
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = arcCols[i]; ctx.stroke(new Path2D(ARCS[i])); }
  for (let i = 0; i < 3; i++) { ctx.fillStyle = arcCols[i]; ctx.beginPath(); ctx.arc(HEADS[i][0], HEADS[i][1], 6.5, 0, 2*Math.PI); ctx.fill(); }
  ctx.fillStyle = userCol;
  ctx.beginPath(); ctx.arc(50, 34, 6.5, 0, 2*Math.PI); ctx.fill();
  ctx.fill(new Path2D(FIGURE));
  ctx.restore();
}

// Esempio — primario navy + figura bianca:
// drawCharisma(ctx, ["#7C3AED","#E05A2B","#0EA5A0"], "#FFFFFF", 5.5, "#13213F");
```

---

## 5. Significato (per memoria)

Tre persone (i moduli **calm presence** / **clear communication** / **real connection**)
circondano l'**utente in power pose** al centro. Crescita, comunità, padronanza di sé.


---

## 6. Sistema finale a 3 marchi

Il logo vive in **tre livelli di dettaglio**, coerenti per costruzione (la figura e gli archi sono gli stessi):

| Marchio | Ruolo | Uso |
|---|---|---|
| **Completo** | Primario | marketing, brand sheet, feature graphic, sito |
| **Solo archi** | Icona app | app icon, Play Store, Instagram, PWA |
| **Solo figura** | Glifo | splash, loading, avatar, favicon, animazione |

### 6.1 Solo archi (icona app)
Identico al Completo ma **senza le 3 teste persone**, archi a **stroke-width 6.5**.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g fill="none" stroke-width="6.5" stroke-linecap="round">
    <path d="M26.67 26.67 A33 33 0 0 1 73.33 26.67" stroke-linecap="round" stroke="#7C3AED"/>
    <path d="M81.87 41.46 A33 33 0 0 1 58.54 81.87" stroke-linecap="round" stroke="#E05A2B"/>
    <path d="M41.46 81.87 A33 33 0 0 1 18.13 41.46" stroke-linecap="round" stroke="#0EA5A0"/>
  </g>
  <circle cx="50" cy="34" r="6.5" fill="#FFFFFF"/>
  <path d="M30 33 Q43 41 50 49 Q57 41 70 33 Q62 45 54 57 Q53 70 50 81 Q47 70 46 57 Q38 45 30 33 Z" fill="#FFFFFF"/>
</svg>
```
(su fondo bianco: figura `#13213F`)

### 6.2 Solo figura (glifo)
Figura più grande e centrata. `COLORE` = `#FFFFFF` su navy, `#13213F` su bianco.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="24" r="9" fill="COLORE"/>
  <path d="M26 31 Q44 42 50 51 Q56 42 74 31 Q62 47 56 58 Q55 72 50 85 Q45 72 44 58 Q38 47 26 31 Z" fill="COLORE"/>
</svg>
```

### 6.3 Formati esportati (cartella export-finale/)
Per ogni marchio: `master-1024-trasparente`, `1024-bianco`, `1024-navy`,
`playstore-512-navy`, `ios-1024-navy`, `instagram-320-navy`,
`android-adaptive-fg-432-trasparente`, `192-navy`, `favicon-32`, `*-animato.png` (APNG loop).
Più `play-store-feature-graphic-1024x500.png`.

**Sfondo icona app:** navy `#13213F` a pieno (lo store applica la maschera). Figura/archi bianchi su navy.

**Riempimento:** il marchio occupa ~82% del riquadro icona (region 0.82 nel generatore), con margine sicuro per la maschera. L'adaptive Android resta a ~62% perché la sua maschera taglia di più.
