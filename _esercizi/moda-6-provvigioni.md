---
titolo: "Lezione 6 - La funzione SE: provvigioni e premi di una boutique"
sezione: TIC
sottosezione: "Classi Prime - Fogli di calcolo"
tipo: Esercizio
classe: Prime
argomento: Moda
strumento: Google Fogli o LibreOffice Calc
durata: 1 ora
data: 2026-12-21
ordine: 6
---

Ricopia la tabella dell'immagine in un nuovo foglio di calcolo, **nelle stesse righe e colonne** (le lettere e i numeri ai bordi dell'immagine ti indicano le celle), con la stessa formattazione. Poi completala svolgendo la consegna: tutti i risultati vanno ottenuti con le **formule**, usando i riferimenti alle celle.

## Situazione

Nella Boutique Trend ogni addetto alle vendite riceve, oltre allo stipendio, una provvigione: una percentuale dell'incasso delle sue vendite del mese, uguale per tutti (cella `K3`).

Chi raggiunge **almeno** l'obiettivo di vendita del mese (cella `K2`) riceve anche un premio, di un importo fisso (cella `K4`). Chi non raggiunge l'obiettivo non riceve il premio.

## Tabella da ricopiare

[![Tabella di partenza dell'esercizio](../../assets/img/prime/moda-6-provvigioni.png)](../../assets/img/prime/moda-6-provvigioni.png)

*Su telefono scorri l'immagine verso destra; tocca o clicca per aprirla a schermo intero.*

## Consegna

Completa la tabella determinando, per ogni addetto alle vendite:

- se ha raggiunto l'obiettivo: nella colonna deve comparire la scritta "Sì" oppure "No";
- la provvigione;
- il premio obiettivo, che per chi non ha raggiunto l'obiettivo deve essere zero;
- il totale da pagare, cioè la provvigione più il premio.

Le colonne "Obiettivo raggiunto" e "Premio obiettivo" vanno calcolate con la funzione **SE**.

Scrivi ogni formula **solo nella prima riga** (riga 3) e copiala nelle righe sotto trascinandola: i risultati devono essere corretti in tutte le righe.

Nella riga del totale calcola il totale delle colonne, tranne nella cella grigia.

Prova infine a cambiare l'obiettivo in `K2` (per esempio 11.000 €): le scritte "Sì" e "No" e i premi devono aggiornarsi da soli. Poi rimetti il valore iniziale.

Formatta gli importi in valuta e la percentuale in percentuale.
