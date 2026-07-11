// ============================================================================
//  COME ATTIVARE L'INVIO EMAIL DEL FORM CONTATTI (2 minuti, nessun sito da
//  programmare)
//
//  1) Vai su https://web3forms.com
//  2) Inserisci la tua email e premi il pulsante per creare la chiave
//     (non serve creare nessun account/password)
//  3) Controlla la posta: ti arriva una "Access Key", tipo:
//        a1b2c3d4-e5f6-7890-abcd-ef1234567890
//  4) Copia il file ".env.example" in un nuovo file chiamato ".env" (stessa
//     cartella) e incolla la chiave dopo l'uguale:
//        VITE_WEB3FORMS_ACCESS_KEY=a1b2c3d4-e5f6-7890-abcd-ef1234567890
//  5) Riavvia "npm run dev" — il file .env non viene mai caricato su GitHub,
//     quindi la tua chiave resta privata.
//
//  Finché manca la chiave, il form mostra un avviso invece di inviare — così
//  sai subito se manca questo passaggio.
// ============================================================================

export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

export const CONTACT_EMAIL = 'fabioliparotii@gmail.com';

// Numero WhatsApp in formato internazionale, senza spazi, +, o altri simboli.
export const WHATSAPP_NUMBER = '393472692298';
