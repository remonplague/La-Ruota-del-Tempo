# Relicarium GDR

Skin e motore del forum **Relicarium GDR** (questa cartella ospitava prima la versione Ruota del Tempo dello stesso forum) (relicariumprove.forumfree.it): gioco di ruolo play by forum ispirato a Huntik, ambientato nell'Europa di oggi. Cercatori, reliquie e i Numi sigillati dentro.

Codice di Skylark. Tutti i diritti riservati.

## I file

| File | Cosa fa |
| --- | --- |
| `rel-boot.js` | Si carica per primo: tema (Giorno o Notte) e copertina chiusa per chi non ha un account. |
| `rel.js` | Il motore: testata con l'astrolabio e i medaglioni, bacheca del caso aperto, Lumiscopio, carta dei Cercatori, le sette chiavi, registro dei Cercatori, fascicolo, compendio, capitoli del Manuale, tiri Forged in the Dark, orologi, glossario delle Formule, taccuino dei turni, archivio, bollettino. |
| `rel-data.js` | Il compendio: Numi, Formule, vocazioni, fazioni, reliquie, equipaggiamento. Si carica solo quando serve. |
| `rel.css` | La grafica v2 "Arcana". Notte: l'archivio a mezzanotte, ottone e ceralacca. Giorno: pergamena e noce. |
| `forumfree/` | I riquadri HTML da incollare in ForumFree (in cima, sotto il logo, homepage, in fondo) e la base di emergenza di Colori e stili. |
| `content/` | I testi dei capitoli del Manuale di Campo e delle pagine del compendio. |

## Aggiornare

1. Caricare i file nuovi su GitHub.
2. Nel riquadro "in cima" di ForumFree sostituire il codice del commit nei tre indirizzi jsDelivr.

## Nei post

```
[tira 2d Sondare]                    tiro d'azione
[tira 3d Combattere disperata]       con la posizione
[tira 0d Decifrare]                  zero punti: due dadi, conta il più basso
[resisti 2d Corpo]                   resistenza
[fortuna 1d]  [ingaggio 2d]          fortuna e ingaggio
[orologio 3/6 Le guardie]            un orologio
```

Il risultato dipende dal numero del messaggio: è uguale per tutti e non cambia se il messaggio viene modificato.

## Crediti

- Ispirato a *Huntik: Secrets & Seekers* (Rainbow), senza personaggi, nomi o incantesimi della serie.
- Sistema basato su *Blades in the Dark* di John Harper (One Seven Design), licenza [Creative Commons Attribuzione 3.0](https://creativecommons.org/licenses/by/3.0/).
- Confini della carta d'Europa: Natural Earth (pubblico dominio).
- Foto: Unsplash.
