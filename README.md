# Fabio Liparoti — Portfolio

### 🔗 [Guarda il sito online →](https://fabiolipa.github.io/portfoliofabioliparoti/)

Sito portfolio per un fotografo di eventi, concerti, street photography e ritratti.
Dark editorial, animazioni curate, form contatti funzionante, tutto responsive.

**Stack:** React 19 + Vite, CSS puro (nessun framework UI), oxlint.
**Hosting:** GitHub Pages (branch `gh-pages`).

## Avvio in locale

```bash
npm install
npm run dev
```

Altri comandi:

```bash
npm run build    # build di produzione in dist/
npm run preview  # serve la build di produzione in locale, sullo stesso path di GitHub Pages
npm run lint     # oxlint
npm run deploy   # build + pubblicazione su GitHub Pages
```

## Pubblicazione

```bash
npm run deploy
```

Fa la build e pubblica il contenuto di `dist/` sul branch `gh-pages`. Dopo un
minuto circa il sito è aggiornato (se il browser mostra ancora la versione
vecchia è solo cache: `Cmd+Shift+R`).

Il sito non sta sulla radice del dominio ma in una sottocartella
(`fabiolipa.github.io/portfoliofabioliparoti/`). Tre dettagli fanno sì che
funzioni — **se saltano, online si vede una pagina bianca o senza foto**:

- **`base` in [`vite.config.js`](vite.config.js)** — deve corrispondere al nome del
  repository. Senza, l'`index.html` pubblicato cerca il JavaScript sulla radice
  del dominio, non lo trova e la pagina resta bianca.
- **Prefisso automatico sui percorsi delle foto** — in
  [`src/data/images.js`](src/data/images.js) i percorsi sono scritti come
  `/photos/nome.jpg`, ma a runtime vengono prefissati con
  `import.meta.env.BASE_URL` (che vale `/` in locale e
  `/portfoliofabioliparoti/` nella build). Senza, online tutte le foto darebbero 404.
- **[`public/.nojekyll`](public/.nojekyll)** — GitHub Pages passa i file per Jekyll,
  che **ignora tutto ciò che inizia con `_`**: senza questo file le foto tipo
  `_DSC4265.jpg` sparirebbero. Va pubblicato con il flag `-t` di `gh-pages`
  (già incluso nello script `deploy`), altrimenti i file nascosti non vengono caricati.

Per provare la build esattamente com'è online, prima di pubblicare:

```bash
npm run build && npm run preview
```

e apri l'indirizzo con il path completo (`http://localhost:4173/portfoliofabioliparoti/`).

## Inserire/aggiornare le foto

Tutte le foto del sito sono mappate in un unico file: [`src/data/images.js`](src/data/images.js).
Basta copiare il file dentro `public/photos/` e scrivere il percorso accanto
allo slot giusto (istruzioni dettagliate in testa al file). Il percorso si
scrive sempre come `/photos/nome-foto.jpg`: il prefisso per GitHub Pages viene
aggiunto in automatico. Finché uno slot resta vuoto, al suo posto compare un
riquadro grigio con scritto qual è la foto mancante, così è impossibile
dimenticarsene.

Le foto vengono servite in due versioni per restare leggere senza perdere
qualità dove conta:

- `public/photos/` — versione full-res (max 2560px, usata da hero, lightbox e foto a piena larghezza)
- `public/photos/thumb/` — versione compressa (max 1400px) usata dalle griglie del portfolio

Dopo aver aggiunto una foto nuova, rigenera la sua thumbnail con:

```bash
sips --resampleHeightWidthMax 1400 -s format jpeg -s formatOptions 80 \
  public/photos/NOME-FOTO.jpg --out public/photos/thumb/NOME-FOTO.jpg
```

(Se la thumbnail manca, il sito carica comunque la versione full-res: non si rompe mai, è solo più pesante.)

## Contatti

Email e numero WhatsApp stanno in [`src/data/config.js`](src/data/config.js): si
modificano lì una volta sola e si aggiornano ovunque compaiano (sezione
contatti, footer, menu mobile). Il link a Instagram è invece scritto
direttamente nei tre componenti che lo mostrano (`Contact.jsx`, `Footer.jsx`,
`Nav.jsx`).

## Form contatti (Web3Forms)

Il form invia le richieste via email senza bisogno di un backend, usando
[Web3Forms](https://web3forms.com) (gratuito, nessun account da creare).

1. Vai su [web3forms.com](https://web3forms.com), inserisci la tua email e crea la Access Key
2. Copia `.env.example` in un nuovo file `.env`
3. Incolla la chiave: `VITE_WEB3FORMS_ACCESS_KEY=la-tua-chiave`
4. Riavvia `npm run dev`

`.env` non viene mai caricato su git — la chiave resta privata. La build viene
fatta in locale da `npm run deploy`, quindi la chiave nel `.env` della tua
macchina finisce anche nella versione online: non serve configurare nulla su
GitHub. Se invece un giorno sposti il sito su Netlify/Vercel, che fanno la build
sui loro server, lì la variabile `VITE_WEB3FORMS_ACCESS_KEY` va reimpostata
nelle impostazioni del provider.

## Struttura del progetto

```
src/
├── components/     componenti React (Hero, Portfolio, Lightbox, Contact, ...)
├── context/        LightboxContext — stato globale della galleria a schermo intero
├── data/           config.js (contatti e link), images.js (foto), portfolio.js (categorie)
├── hooks/          useInView, useParallax, useScramble, useMagnetic
└── index.css       tutti gli stili del sito
```
