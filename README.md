# La Ruota del Tempo GDR

Skin e script del forum **La Ruota del Tempo GDR** (tentativimarvelz.forumfree.it), gioco di ruolo play by forum
nel mondo della Ruota del Tempo, anno **979 della Nuova Era**: la Guerra Aiel è appena finita, sotto le Mura Splendenti
qualcuno ha pronunciato una Profezia e la Torre Bianca cerca un bambino nato sulle pendici del Monte del Drago.
Personaggi originali, il canone sullo sfondo. Sistema: *La Ruota del Tempo, gioco di ruolo* (d20, Wizards of the Coast, 2001),
semplificato e riscritto per il forum. Codice di Skylark, tutti i diritti riservati.

## v1 "Il Disegno"

Due vesti: **Notte** (l'indaco di Tar Valon dopo il tramonto, fili di saidar color oro pallido, predefinita) e **Luce**
(il marmo bianco della Torre, inchiostro d'indaco). Si cambia con il simbolo antico delle Aes Sedai nella testata.
Ovunque la **Ruota a sette raggi** (gira piano) e la **stola dell'Amyrlin**: sette strisce, una per Ajah.

- **Testata**: la Ruota, il titolo in Marcellus, la stola, la data in Nuova Era (il 2026 è il 979 NE), luna vera,
  tempo vero su Tar Valon (un'isola sul Danubio fa da Erinin), la prossima festa (Bel Tine, Sunday, Raccolto, Festa delle Luci).
- **Homepage**: la testata con il Monte del Drago, la notizia e l'almanacco; Avvisi, la locanda (tagboard) e le ultime
  attività; **le sette Ajah** (passandoci sopra si legge lo scopo, il numero conta i personaggi) con i fili per ruolo;
  **le Terre** (Tar Valon, Terre dell'Ovest, Confini del Mondo, Fili Sciolti); la biblioteca (fuori gioco) e il bollettino.
- **Il Disegno** (manuale): i capitoli sono discussioni con descrizione `Capitolo N · sottotitolo` e il segno `#capitolo`
  nel primo messaggio; diventano pagine di libro con indice, schede, note e strumenti. Sopra, il Compendio.
- **Il Compendio**: flussi (con affinità e talenti, filtri), talenti e doni, classi, popoli e origini, l'Ombra, il mercato.
  Sono discussioni del Disegno con il segno `#compendio:nome`; i dati stanno in `rdt-data.js`.
- **Il Registro dei Fili**: registro dei personaggi con filtri per Ajah, ruolo e stato; panoramica; galleria delle approvate.
- **Con chi entri?**: entrando in un luogo di gioco si sceglie il personaggio; i post di gioco cominciano con `[pg:NUMERO]`.
- **Tiri**: `[tira 1d20+5 cd 15 Percezione]` nel testo diventa un dado legato al numero del messaggio, uguale per tutti.
  Sul d20 il 20 naturale è un critico, l'1 un disastro; riesce chi raggiunge la CD.
- **Antico Idioma**: le parole dell'Antico Idioma nei post si accendono al passaggio con la traduzione.
- Barra, segnalibri, taccuino con i turni (*Tocca a te*), archivio (ricerca, tasto `/`), bollettino, profilo, posta.
- **Ingresso riservato**: chi non ha un account vede solo i ponti chiusi di Tar Valon.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `rdt-boot.js` | Avvio: tema Notte/Luce e ingresso riservato | Riquadro "in cima", per primo |
| `rdt.css` | Tutta la grafica | Riquadro "in cima" |
| `rdt.js` | Il motore | Riquadro "in cima" |
| `rdt-data.js` | Il compendio e l'Antico Idioma | Caricato da `rdt.js` quando serve |
| `forumfree/` | I riquadri HTML di ForumFree e la base di emergenza di "Colori e stili" | — |

Nel riquadro "in cima" l'oggetto `window.RDT` indica le discussioni del compendio (`COMP`) e il modello di scheda (`MODELLO`);
`YEAR` forza l'anno di gioco. Il riquadro della homepage contiene la notizia, gli avvisi e gli eventi.

## La scheda

Il primo messaggio di una discussione in *Schede in revisione* o *Schede approvate*, con righe `Campo: valore` e parti del
racconto in grassetto su righe proprie (`[b]Aspetto[/b]`, `[b]Carattere[/b]`, `[b]Storia[/b]`, `[b]Legami[/b]`).
Campi letti: Nome, Ritratto, Soprannome, Nazione, Ruolo, Ajah, Classe, Classe di prestigio, Occupazione, Casata, Clan,
Società, Legame, Età, Nascita, Residenza, Incanala, Potere, Affinità, Talenti, Flussi, Blocco, Doni, Livello, PF, Difesa,
Reputazione, Forza, Destrezza, Costituzione, Intelligenza, Saggezza, Carisma, Abilità, Doti, Armi, Borsellino, Inventario,
Cavallo, Citazione, Volto, Interpretato da, Moodboard.

## Aggiornare

1. Caricare `rdt.css`, `rdt.js`, `rdt-boot.js`, `rdt-data.js` su GitHub.
2. Scrivere il codice del nuovo commit nel riquadro "in cima" (tre volte).

La Ruota del Tempo è un'opera di Robert Jordan: gioco amatoriale senza scopo di lucro. Le descrizioni del compendio sono
scritte per il forum. Foto dei luoghi: Unsplash (licenza Unsplash).
