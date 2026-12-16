# Mettere online l'archivio in comune

Si fa una volta sola, dal computer, e servono circa 10 minuti. Il piano gratuito di Firebase (Spark) non chiede la carta.
I nomi dei menu possono cambiare leggermente, perché Google li aggiorna ogni tanto.

## 1. Crea il progetto
1. Vai su https://console.firebase.google.com e accedi con il tuo account Google.
2. Premi **Crea un progetto**, chiamalo per esempio `misure-forme` e disattiva Google Analytics (non serve).

## 2. Attiva gli account
1. Nel menu apri **Authentication** e premi **Inizia**.
2. In **Metodo di accesso** scegli **Email/password**, attiva la prima voce e salva.

## 3. Crea l'archivio
1. Nel menu apri **Firestore Database** e premi **Crea database**.
2. Scegli una località in Europa (per esempio `eur3`) e la **modalità di produzione**.

## 4. Scegli il codice del gruppo
1. In Firestore, scheda **Dati**, premi **Avvia raccolta** e scrivi l'ID `config`.
2. Come ID documento scrivi `accesso`.
3. Aggiungi un campo: nome `codice`, tipo `string`, valore = il codice che darai alle persone.
   Usane uno lungo e difficile da indovinare, almeno 12 caratteri. Chi ha il codice entra nel gruppo.

## 5. Incolla le regole di sicurezza
1. In Firestore apri la scheda **Regole**.
2. Cancella tutto, incolla il contenuto del file `firestore.rules` e premi **Pubblica**.

## 6. Collega l'app
1. Premi l'ingranaggio, poi **Impostazioni progetto**. In basso, in **Le tue app**, premi l'icona web `</>`.
2. Dai un nome all'app e registrala, senza attivare Hosting.
3. Compare un blocco `const firebaseConfig = { ... }`: va messo in `index.html` al posto di `null` nella riga `const FIREBASE_CONFIG = null;`.
   Questi dati non sono una password e possono stare in una pagina pubblica: l'archivio è protetto dalle regole e dal codice.

## Dopo
- **Invitare qualcuno:** mandagli il link dell'app e il codice. Si registra con nome, email e password.
- **Togliere qualcuno:** in Firestore elimina il suo documento nella raccolta `membri`, poi cambia il codice in `config/accesso`. Chi è già dentro non deve fare niente.
- **Copia di sicurezza:** dal tasto 💾 scegli una cartella del computer per il backup automatico di ogni giorno, oppure usa “Salva backup adesso”. Tutti possono modificare ed eliminare, e un'eliminazione non si annulla.
