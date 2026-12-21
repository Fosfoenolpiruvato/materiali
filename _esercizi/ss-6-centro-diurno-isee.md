---
titolo: "Lezione 6 - La funzione SE: rette e agevolazioni di un centro diurno"
sezione: TIC
sottosezione: "Classi Prime - Fogli di calcolo"
tipo: Esercizio
classe: Prime
argomento: Servizi socio-sanitari
strumento: Google Fogli o LibreOffice Calc
durata: 1 ora
data: 2026-12-21
ordine: 6
---

Ricopia la tabella dell'immagine in un nuovo foglio di calcolo, **nelle stesse righe e colonne** (le lettere e i numeri ai bordi dell'immagine ti indicano le celle), con la stessa formattazione. Poi completala svolgendo la consegna: tutti i risultati vanno ottenuti con le **formule**, usando i riferimenti alle celle.

## Situazione

Il Centro Diurno Arcobaleno accoglie durante il giorno persone con disabilità, che partecipano ad attività educative, di laboratorio e di socializzazione. Ogni famiglia paga una retta in base ai giorni di frequenza del mese; il costo di un giorno è uguale per tutti (cella `K2`).

Le famiglie con un ISEE (l'indicatore della situazione economica) **fino a** quello indicato nella cella `K3` hanno diritto a un'agevolazione: uno sconto sul costo della frequenza, con la percentuale indicata nella cella `K4`. Le altre famiglie pagano la retta intera.

## Tabella da ricopiare

[![Tabella di partenza dell'esercizio](../../assets/img/prime/ss-6-centro-diurno-isee.png)](../../assets/img/prime/ss-6-centro-diurno-isee.png)

*Su telefono scorri l'immagine verso destra; tocca o clicca per aprirla a schermo intero.*

## Consegna

Completa la tabella determinando, per ogni utente:

- il costo della frequenza del mese;
- se la famiglia ha diritto all'agevolazione: nella colonna deve comparire la scritta "Sì" oppure "No";
- l'importo dell'agevolazione, che per chi non ne ha diritto deve essere zero;
- la retta da pagare.

Le colonne "Diritto all'agevolazione" e "Importo agevolazione" vanno calcolate con la funzione **SE**.

Scrivi ogni formula **solo nella prima riga** (riga 3) e copiala nelle righe sotto trascinandola: i risultati devono essere corretti in tutte le righe.

Nella riga del totale calcola il totale delle colonne, tranne nelle celle grigie.

Prova infine a cambiare l'ISEE massimo in `K3` (per esempio 20.000 €): le scritte "Sì" e "No" e gli importi devono aggiornarsi da soli. Poi rimetti il valore iniziale.

Formatta gli importi in valuta.
