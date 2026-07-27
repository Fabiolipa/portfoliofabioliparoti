// ============================================================================
//  COME INSERIRE LE TUE FOTO (nessun codice da scrivere, solo 2 passaggi)
//
//  1) Copia i file delle foto dentro la cartella:  public/photos/
//     (creala se non esiste già; puoi usare qualsiasi nome file, es. bar-milano.jpg)
//
//  2) Qui sotto, su ogni riga "INSERISCI FOTO QUI", scrivi il percorso tra le
//     virgolette, sempre a partire da /photos/ — esempio:
//
//        'hero-bg-1': '/photos/concerto-1.jpg', // INSERISCI FOTO QUI
//
//     Salva il file: se il sito è aperto con "npm run dev" la foto compare
//     subito, senza altre modifiche.
//
//  Finché una riga resta null, al suo posto il sito mostra un riquadro grigio
//  con scritto qual è quella foto — così sai sempre cosa manca.
// ============================================================================

const paths = {
  // ---- HERO: sfondo che ruota ogni 3 secondi (4 foto, formato orizzontale) ----
  'hero-bg-1': '/photos/bianca%20atzei_61.jpg',
  'hero-bg-2': '/photos/Spettacolo%20fuoco.jpg',
  'hero-bg-3': '/photos/Noemi1.jpg',
  'hero-bg-4': '/photos/Il%20principe_51.jpg',

  // ---- PORTFOLIO → tab "Eventi" (4 foto) ----
  'evt-1': '/photos/Herclues.jpg', // INSERISCI FOTO QUI — Gala Aziendale
  'evt-2': '/photos/_DSC3896.JPG', // INSERISCI FOTO QUI — Conferenza Annuale
  'evt-3': '/photos/tanka2024_6.jpg', // INSERISCI FOTO QUI — Lancio Prodotto
  'evt-4': '/photos/Brignano_8.jpg', // INSERISCI FOTO QUI — Business Summit

  // ---- PORTFOLIO → tab "Concerti" (4 foto) ----
  'con-1': '/photos/bianca%20atzei_8.jpg', // INSERISCI FOTO QUI — Palco Principale
  'con-2': '/photos/gabbani_128.jpg', // INSERISCI FOTO QUI — Sotto i Riflettori
  'con-3': '/photos/Noemi1.jpg', // INSERISCI FOTO QUI — Il Bis
  'con-4': '/photos/bianca%20atzei_60.jpg', // INSERISCI FOTO QUI — Backstage

  // ---- PORTFOLIO → tab "Street Photography" (4 foto) ----
  'str-1': '/photos/Phucket.jpg', // INSERISCI FOTO QUI — Ombre di Milano
  'str-2': '/photos/skate.jpg', // INSERISCI FOTO QUI — Luce di Mezzogiorno
  'str-3': '/photos/_DSC5026.JPG', // INSERISCI FOTO QUI — Il Pendolare
  'str-4': '/photos/writer.jpg', // INSERISCI FOTO QUI — Solitudine Urbana

  // ---- PORTFOLIO → tab "Ritratti" (4 foto) ----
  'por-1': '/photos/_DSC4265.jpg', // INSERISCI FOTO QUI — Luce del Mattino
  'por-2': '/photos/_DSC6387.jpg', // INSERISCI FOTO QUI — Ritratto d'Artista
  'por-3': '/photos/_DSC0517.jpg', // INSERISCI FOTO QUI — Naturale
  'por-4': '/photos/_DSC4587.jpg', // INSERISCI FOTO QUI — Lo Sguardo

  // ---- Foto a tutta larghezza tra "Portfolio" e "Chi sono" (1 foto, panoramica) ----
  'divider-1': '/photos/Brignano.jpg', // INSERISCI FOTO QUI

  // ---- Il tuo ritratto nella sezione "Chi sono" (1 foto, verticale o quadrata) ----
  'about-portrait': '/photos/io.JPG', // INSERISCI FOTO QUI

  // ---- SELECTED SHOTS: galleria editoriale in fondo al portfolio (6 foto) ----
  'sw-1': '/photos/Il%20principe_51.jpg', // INSERISCI FOTO QUI
  'sw-2': '/photos/Rosevillain_93.jpg', // INSERISCI FOTO QUI
  'sw-3': '/photos/Boomdabash_5.jpg', // INSERISCI FOTO QUI
  'sw-4': '/photos/italy%20pop_31.jpg', // INSERISCI FOTO QUI
  'sw-5': '/photos/h-4.jpg', // INSERISCI FOTO QUI
  'sw-6': '/photos/_DSC7961.jpg', // INSERISCI FOTO QUI
};

// In locale il sito sta su "/", online su "/portfoliofabioliparoti/": senza
// questo prefisso i percorsi qui sopra punterebbero alla radice del dominio e
// online tutte le foto darebbero 404. import.meta.env.BASE_URL vale "/" con
// "npm run dev" e "/portfoliofabioliparoti/" nella build, quindi funziona in
// entrambi i casi senza toccare le righe qui sopra.
export const images = Object.fromEntries(
  Object.entries(paths).map(([id, path]) => [id, import.meta.env.BASE_URL + path.replace(/^\//, '')]),
);
