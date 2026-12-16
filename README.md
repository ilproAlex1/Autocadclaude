# Misure Forme

App web per disegnare forme col dito (o col mouse), inserire le misure e calcolare automaticamente **aree**, **perimetri** e **volumi**, con computo metrico in PDF.

**Apri l'app:** https://ilproalex1.github.io/Autocadclaude/

## Cosa fa

- **Ditte, clienti e lavori:** in alto a sinistra si sceglie la ditta (**Pavimass** o **CEB**): ognuna ha i suoi clienti. Dentro un cliente si creano i lavori, dentro un lavoro i **Sal** (si numerano da soli, Sal N1, Sal N2…, con la data di creazione; nome e data si cambiano toccando il titolo della tabella). Il Sal si apre direttamente sulla tabella degli appartamenti. Con ⋯ e **Sposta in…** si sposta un appartamento, un disegno, un lavoro o un cliente in qualsiasi altra cartella o ditta; le cartelle create prima della versione 13 sono di Pavimass.
- **Appartamenti (tabelle senza disegno):** quanti ne vuoi, uno sotto l'altro nella stessa pagina, ognuno di un solo colore (dal numero nel nome) e con il suo piano: interrato, terra, 1°, 2°, 3° o scritto da te (“5” o “5 piano” diventa “5° piano”). In ogni riga si scrive il luogo e si sceglie il tipo:
  - **Pav.** (pavimento): area in m² e formato della mattonella (20x20, 30x30, 60x60, 30x60, 20x120, 60x120 o uno tuo).
  - **Riv.** (rivestimento): lunghezza × altezza, in metri.
  - **Batt.** (battiscopa) e **Scale**: metri lineari (ml) o pezzi (pz).
  - **Imp.** (impermeabilizzazione) e **Mass.** (massetto): area in m².

  Sotto la tabella: **+** aggiunge una riga, **−** ne aggiunge una che si sottrae (porte, finestre), **Disegno** apre il disegno e alla conferma lo mette come riga con la sua area. Tipo, unità (m², ml, pz) e formato si possono anche scrivere a mano: restano salvati nell’elenco (su quel dispositivo, e su tutti finché una tabella li usa) e si tolgono tenendo premuto sulla voce; i formati vanno da soli tra quadrati e rettangolari. Nelle caselle si possono scrivere anche conti (es. `2,5+1,2` o `3x2`). **Calcola totali** mostra le somme per tipologia, di ogni appartamento e di tutti insieme; nel totale generale i pavimenti sono divisi anche per formato.
- **Annulla:** la freccia ↶ in alto (cartelle e Sal) toglie l’ultima azione fatta: una riga, un numero scritto, una cartella, un disegno… Toccandola più volte si torna sempre più indietro (fino a 60 azioni, finché l’app resta aperta). Annulla solo quello che hai fatto tu, non le modifiche arrivate dagli altri.
- **Eliminare una riga del Sal:** trascinala a destra: si ferma a un terzo e compare il cestino rosso; si elimina solo toccando il cestino.
- **Modalità scura o chiara:** luna o sole in alto nella schermata iniziale; la scelta vale per quel dispositivo. Il PDF resta sempre chiaro.
- **Novità:** la prima volta che apri l'app dopo un aggiornamento compare il resoconto di quello che è cambiato (elenco `NEWS` in `index.html`, da completare a ogni versione).
- **Strumenti 2D:** linee, mano libera e **Forme**: rettangolo, quadrato, cerchio, ellisse, ovale, semicerchio, quarto di cerchio, settore, segmento circolare, semiluna, corona circolare, mezza corona, triangoli (3 lati, equilatero, isoscele, rettangolo), trapezi, parallelogramma, rombo, pentagono, esagono, ottagono, poligono regolare, stella, forme a L, T e U.
- **Misure:** tocca un lato (o una forma) e scrivi la misura in mm, cm, m o km. Cambiare unità cambia solo l'etichetta: i numeri restano quelli (4 cm → 4 m) e il disegno resta identico.
- **Forme composte:** se due forme si toccano lungo un lato, tocca quel lato e scegli “Elimina questa linea e unisci” (oppure seleziona una forma → “Unisci con un’altra forma”): diventano un’unica forma con la sua area.
- **Selezione:** tocca un lato per selezionare solo quel lato (arancione) e scriverne la misura; tocca dentro la forma per selezionarla tutta. Con un lato selezionato, “Elimina” toglie solo quel lato.
- **Ruota forma:** seleziona una forma e premi “⟳ Ruota”: la giri dell'angolo che vuoi (cursore, gradi scritti a mano o pulsanti ±1°, ±15°, ±90°) attorno al suo centro; le misure restano uguali. “Annulla” la rimette com'era.
- **Calamita:** spostando una forma vicino a un’altra, si attacca da sola agli angoli e ai lati (anche i punti che disegni si attaccano ai lati).
- **Stessa forma con qualsiasi misura:** se scrivi la prima misura (5 cm, 5 m o 5 km) la forma sullo schermo resta identica; cambia solo la scala. La prima misura di ogni nuova forma la ingrandisce o rimpicciolisce tutta insieme, senza deformarla.
- **Disegno sempre visibile:** qualunque misura scrivi (anche 25 km) il disegno resta della stessa grandezza sullo schermo; cambiano solo le proporzioni.
- **Misure solo tue:** l'app non propone le misure degli altri lati; i lati senza misura mostrano “?” finché non le scrivi.
- **Solidi uniti (3D):** tocca un solido, premi “Unisci”, tocca il secondo e scegli dove attaccarlo: diventano un unico solido senza parete interna.
- **Linee riprese:** ripartendo dall’estremo di una linea aperta la si continua; collegando i due estremi la forma si chiude.
- **Zoom illimitato** con due dita, rotella o pulsanti.
- **3D:** solidi (parallelepipedo, cubo, cilindro, tubo, cono, tronco di cono, sfera, semisfera, calotta, ellissoide, piramide, tronco di piramide, prismi, toro) ed **estrusione** di una forma del disegno 2D. Volume in m³ e litri.
- **Computo metrico PDF:** descrizione per ogni voce, disegno in scala, tabella di superfici e volumi con i totali.
- **Account:** aperta da claude.ai, ogni persona salva i propri disegni nel proprio account (privati) e li ritrova su tutti i dispositivi.
- **Backup (tasto 💾 in alto nella schermata iniziale):** salva il backup in .json quando vuoi e importa un altro backup (aggiungendo solo quello che manca o rimettendo com’era il giorno del backup; non si cancella mai niente). Sul computer con Chrome o Edge si sceglie una cartella (finché manca, in alto compare una barra per sceglierla) dove l’app salva da sola un file al giorno (`misure-forme-backup-AAAA-MM-GG.json`), riscritto un minuto dopo ogni modifica; se il browser chiede di nuovo il permesso compare una barra con **Salva**. In più ogni dispositivo tiene da solo una copia al giorno degli ultimi 14 giorni, anche questa aggiornata dopo ogni modifica (💾 → Copie automatiche). Se il backup si ferma compare un avviso giallo in alto: con l’account dopo 3 giorni di modifiche non arrivate online, con la cartella dopo 3 giorni senza file, senza account dopo 7 giorni senza un backup salvato. L’app chiede anche al browser di non cancellare da solo i suoi dati (in 💾 si vede 🔒 se è attivo).
- **Archivio in comune** (come è stato configurato: `GUIDA-ONLINE.md`)**:** ognuno entra col proprio account (nome, email, password) e il codice del gruppo; tutti vedono e modificano le stesse cartelle, tabelle e disegni. Due persone nella stessa tabella: le modifiche si uniscono. Nello stesso disegno nello stesso momento: si tengono entrambe le versioni. Toccando il pulsante col proprio nome si vede quanto spazio usa l’archivio online (stima dell’app su 1 GB gratuito di Firebase, `FB_SPACE` in `index.html`); all’80% compare un avviso giallo una volta al giorno.

## Note

- L'app è tutta in `index.html`. Senza archivio in comune non ha dipendenze e funziona anche aprendola con doppio clic. La cartella `icone` e `manifest.webmanifest` servono per l’icona; `sw.js` tiene una copia dell’app e dei file di Firebase, così l’app si apre anche senza internet (dopo una prima apertura online). Se cambi i file che salva, cambia il nome di `CACHE` in `sw.js`. Se cambi icona dai ai file nomi nuovi: Chrome aggiorna l’icona delle app già installate solo se cambia l’indirizzo.
- Senza account i disegni restano nel browser del dispositivo (usa il backup per spostarli).
