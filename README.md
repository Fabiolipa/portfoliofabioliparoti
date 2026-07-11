# Fabio Liparoti — Portfolio

Sito portfolio per un fotografo di eventi, concerti, street photography e ritratti.
Dark editorial, animazioni curate, form contatti funzionante, tutto responsive.

**Stack:** React 19 + Vite, CSS puro (nessun framework UI), oxlint.

## Avvio in locale

```bash
npm install
npm run dev
```

Altri comandi:

```bash
npm run build    # build di produzione in dist/
npm run preview  # serve la build di produzione in locale
npm run lint      # oxlint
```

## Inserire/aggiornare le foto

Tutte le foto del sito sono mappate in un unico file: [`src/data/images.js`](src/data/images.js).
Basta copiare il file dentro `public/photos/` e scrivere il percorso accanto
allo slot giusto (istruzioni dettagliate in testa al file). Finché uno slot
resta vuoto, al suo posto compare un riquadro grigio con scritto qual è la
foto mancante, così è impossibile dimenticarsene.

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

## Form contatti (Web3Forms)

Il form invia le richieste via email senza bisogno di un backend, usando
[Web3Forms](https://web3forms.com) (gratuito, nessun account da creare).

1. Vai su [web3forms.com](https://web3forms.com), inserisci la tua email e crea la Access Key
2. Copia `.env.example` in un nuovo file `.env`
3. Incolla la chiave: `VITE_WEB3FORMS_ACCESS_KEY=la-tua-chiave`
4. Riavvia `npm run dev`

`.env` non viene mai caricato su git — la chiave resta privata. Se pubblichi
il sito su Netlify/Vercel/GitHub Pages o simili, ricordati di impostare la
stessa variabile d'ambiente (`VITE_WEB3FORMS_ACCESS_KEY`) nelle impostazioni
del provider di hosting, altrimenti la build di produzione non avrà la chiave.

## Struttura del progetto

```
src/
├── components/     componenti React (Hero, Portfolio, Lightbox, Contact, ...)
├── context/        LightboxContext — stato globale della galleria a schermo intero
├── data/           config.js (contatti), images.js (foto), portfolio.js (categorie)
├── hooks/          useInView, useParallax, useScramble, useMagnetic
└── index.css       tutti gli stili del sito
```
