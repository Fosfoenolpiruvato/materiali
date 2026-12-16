---
titolo: "Centro diurno per anziani: trasporto, contributo del Comune e conto del mese"
sezione: TIC
sottosezione: Esercizi
tipo: Esercizio
argomento: Fogli di calcolo
strumento: Excel o Google Fogli
data: 2026-12-16
ordine: 18
---

Ricopia la tabella dell'immagine in un nuovo foglio di calcolo, **nelle stesse righe e colonne** (le lettere e i numeri ai bordi dell'immagine ti indicano le celle), con la stessa formattazione. Poi completala svolgendo la consegna: tutti i risultati vanno ottenuti con le **formule**, usando i riferimenti alle celle.

## Situazione

Il centro diurno "Il Glicine" accoglie durante il giorno persone anziane che la sera tornano a casa. A fine mese la segreteria prepara il conto di ogni ospite.

Le regole sono queste:

- ogni giorno di frequenza costa la stessa cifra per tutti (cella `M2`);
- il trasporto con il pulmino del centro si paga **solo** da chi lo usa (colonna "Trasporto" uguale a "Sì"): costa una cifra fissa per ogni giorno di frequenza (cella `M3`);
- il Comune dà un contributo solo agli ospiti che hanno **contemporaneamente** almeno l'età indicata in `M4` **e** un ISEE non superiore a quello indicato in `M5`;
- il contributo è una percentuale del totale del mese (cella `M6`); chi non ne ha diritto riceve un contributo di 0 €.

L'ISEE è un indicatore della situazione economica della famiglia: più è basso, più la famiglia ha bisogno di aiuto.

## Tabella da ricopiare

[![Tabella di partenza dell'esercizio](../../assets/img/seconde/centro-diurno-anziani.png)](../../assets/img/seconde/centro-diurno-anziani.png)

*Su telefono scorri l'immagine verso destra; tocca o clicca per aprirla a schermo intero.*

## Consegna

Crea la tabella con gli **stessi bordi** dell'immagine. Il titolo deve stare in un'**unica cella**, ottenuta unendo le celle da `A1` a `K1`, con il testo centrato; unisci allo stesso modo le celle da `A13` a `E13` per la scritta "TOTALE".

Completa la tabella determinando, per ogni ospite:

- la retta del mese;
- il costo del trasporto;
- il totale del mese;
- se ha diritto al contributo del Comune: nella colonna deve comparire "Sì" oppure "No";
- l'importo del contributo;
- l'importo da pagare.

Scrivi ogni formula **solo nella prima riga** (riga 3) e copiala nelle righe sotto trascinandola: i risultati devono essere corretti in tutte le righe.

Nella riga del totale calcola il totale delle colonne "Retta", "Costo trasporto", "Totale", "Importo contributo" e "Da pagare".

Applica la **formattazione condizionale**:

- nella colonna "Diritto al contributo", sfondo verde per le celle "Sì" e sfondo rosso chiaro per le celle "No";
- nella colonna "Da pagare", testo rosso e grassetto per gli importi superiori a 600 €.

Prova infine a cambiare i valori nelle celle da `M2` a `M6` (per esempio l'età minima o l'ISEE massimo): tutti i risultati e i colori devono aggiornarsi da soli.

Formatta gli importi in valuta e le percentuali in percentuale.
