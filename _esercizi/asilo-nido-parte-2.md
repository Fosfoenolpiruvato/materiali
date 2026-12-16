---
titolo: "Asilo nido parte 2"
sezione: TIC
sottosezione: Esercizi
tipo: Esercizio
argomento: Fogli di calcolo
strumento: Excel o Google Fogli
data: 2026-12-16
ordine: 17.5
---

Questo esercizio è la continuazione di [Asilo nido: rette mensili, agevolazioni e aumenti](../asilo-nido-rette/): prima di iniziare devi averlo completato.

## Situazione

L'asilo nido ha deciso due nuove regole per le famiglie:

- **Rimborso per malattia:** se un bambino nel mese è stato presente al massimo il numero di giorni indicato nella cella `Q4` **e** ha portato il certificato medico, l'asilo rimborsa una percentuale della **retta mensile** (cella `Q5`). Chi non rispetta entrambe le condizioni ha un rimborso di 0 €.
- **Pagamento a rate:** se la retta finale supera l'importo indicato nella cella `Q6`, la famiglia può pagarla "In due rate", altrimenti paga in "Unica rata".

## Tabella da completare

[![Tabella della seconda parte](../../assets/img/seconde/asilo-nido-rette-aggiunta.png)](../../assets/img/seconde/asilo-nido-rette-aggiunta.png)

*Su telefono scorri l'immagine verso destra; tocca o clicca per aprirla a schermo intero.*

## Consegna

Riapri il foglio con l'esercizio già svolto.

1. Fai clic con il tasto destro sull'intestazione della colonna `L` e inserisci **4 colonne a sinistra**: i dati del costo del pasto e dell'aumento si spostano nelle colonne `P` e `Q`. Controlla che i risultati della prima parte non siano cambiati.
2. Aggiungi le nuove intestazioni da `L2` a `O2` e i nuovi valori di riferimento da `P4` a `Q6`, come nell'immagine. Estendi il titolo unito fino alla cella `O1` e completa i bordi.
3. Inserisci nella colonna "Certificato medico" i dati dell'immagine.
4. Calcola, per ogni bambino:
   - il rimborso per malattia;
   - la retta finale, cioè la retta da pagare meno il rimborso;
   - il tipo di pagamento: "In due rate" oppure "Unica rata".
5. Nella riga del totale calcola il totale dei rimborsi e delle rette finali.

Scrivi ogni formula **solo nella riga 3** e copiala nelle righe sotto trascinandola.

## Formattazione condizionale

- Colonna "Giorni di presenza": sfondo giallo se i giorni sono 15 o meno.
- Colonna "Rimborso malattia": sfondo verde se il rimborso è maggiore di 0.
- Colonna "Pagamento": testo rosso e grassetto per le celle "In due rate".

Prova infine a cambiare i valori nelle celle da `Q4` a `Q6`: i risultati e i colori devono aggiornarsi da soli.
