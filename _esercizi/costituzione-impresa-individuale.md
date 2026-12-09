---
titolo: "Verifica di laboratorio - La costituzione di un'impresa individuale"
sezione: TPSC
tipo: Verifica
classe: "3ª Servizi commerciali"
argomento: "La costituzione di un'impresa individuale (foglio di calcolo)"
strumento: Google Fogli
durata: 2 ore
data: 2026-12-09
allegati: []
---

## Situazione operativa

> In data **02/12** Elena Rossi costituisce un'impresa individuale con l'apporto di:
>
> - denaro contante per **2.500 euro**;
> - un fabbricato valutato **160.000 euro**;
> - attrezzature valutate **12.000 euro**;
> - un assegno circolare di **25.000 euro**.
>
> Successivamente si effettuano le seguenti operazioni:
>
> 1. **03/12** - versato l'assegno circolare nel c/c bancario;
> 2. **04/12** - versato in contanti un deposito cauzionale di **90 euro** per l'allacciamento alla rete elettrica;
> 3. **05/12** - versati in contanti oneri tributari di costituzione per **80 euro**;
> 4. **10/12** - ricevuta la parcella n. 52 del dottore commercialista Paolo Martini, che ha collaborato alle pratiche di costituzione, nella quale sono esposti **2.200 euro** a titolo di onorario, il contributo **4%** alla Cassa di previdenza dei dottori commercialisti, il rimborso di costi documentati di **350 euro** e il recupero dell'imposta di bollo di **2 euro**. Il giorno successivo (**11/12**) si effettua un bonifico bancario a saldo della parcella, al netto della ritenuta fiscale **20%**; commissione bancaria **2,50 euro**;
> 5. **16/01** - versata a mezzo banca la ritenuta fiscale.

Rileva nel libro giornale e nei mastrini le operazioni descritte, e presenta la parcella del commercialista.

**Conti da utilizzare:** Costi di impianto - Fabbricati - Attrezzature - IVA a credito - Crediti per cauzioni - Assegni - Denaro in cassa - Patrimonio netto - Debiti verso fornitori - Debiti per ritenute da versare - Banca X c/c - Commissioni bancarie.

## Consegne

Crea un nuovo file di Google Fogli. Il file deve contenere tre fogli: **LIBRO_GIORNALE**, **MASTRINI**, **PARCELLA**. Usa la stessa impostazione del modello utilizzato nelle esercitazioni in classe.

### 1. Libro giornale (foglio LIBRO_GIORNALE)

1. Rinomina il primo foglio in **LIBRO_GIORNALE**.
2. Nella cella A1 inserisci il titolo `LIBRO GIORNALE`, in grassetto, sottolineato, con sfondo colorato e bordo.
3. Nella riga 3 inserisci le intestazioni: `DATA` - `VARIAZIONE` - `DENOMINAZIONE DEL CONTO` - `DESCRIZIONE OPERAZIONE` - `DARE` - `AVERE`. Formattale in grassetto, centrate, con sfondo colorato e bordi.
4. Imposta la colonna DATA in formato **data** (gg/mm/aaaa) e le colonne DARE e AVERE in formato **valuta** in euro con due decimali.
5. Registra in partita doppia tutte le operazioni, indicando per ogni conto il tipo di variazione: **VFA**, **VFP**, **VEN**, **VEP**. Aggiungi i bordi alle celle ed evidenzia con uno sfondo alternato ogni articolo.
6. Sotto l'ultima registrazione calcola con la funzione **SOMMA** il totale DARE e il totale AVERE; nella riga successiva calcola con una formula la differenza tra i due totali (deve essere zero).

### 2. Parcella del commercialista (foglio PARCELLA)

1. Aggiungi il foglio **PARCELLA** e copia al suo interno il **template della parcella** utilizzato in classe (voci nella colonna A, percentuali nella colonna B).
2. Inserisci nella colonna C i dati della situazione operativa: onorario, costi documentati e imposta di bollo. Verifica che le percentuali della colonna B (contributo 4%, IVA 22%, ritenuta 20%) corrispondano a quelle indicate.
3. Calcola con **formule** nella colonna C tutti gli altri importi, utilizzando i riferimenti alle celle (non digitare i numeri nelle formule):
    - contributo Cassa di previdenza = onorario x percentuale del contributo;
    - imponibile IVA = onorario + contributo;
    - IVA = imponibile x aliquota IVA;
    - totale parcella = imponibile + IVA + costi documentati + imposta di bollo (puoi usare la funzione **SOMMA**);
    - ritenuta fiscale = onorario x percentuale della ritenuta;
    - netto da pagare = totale parcella - ritenuta fiscale.
4. Applica alla colonna C il formato **valuta** in euro con due decimali e alla colonna B il formato **percentuale**.
5. Utilizza gli importi calcolati nella parcella per registrare nel libro giornale il ricevimento e il pagamento della parcella.

### 3. Mastrini (foglio MASTRINI)

1. Aggiungi il foglio **MASTRINI** e nella cella A1 inserisci il titolo `MASTRINI`, formattato come il titolo del libro giornale.
2. Costruisci i mastrini a sezioni contrapposte di **tutti i conti** utilizzati, due per riga (colonne B-C e colonne E-F), come nel modello:
    - il nome del conto in una cella unita sopra le due colonne, con sfondo grigio;
    - le intestazioni `DARE` e `AVERE` con sfondo giallo e bordo;
    - una linea verticale che separa la sezione Dare dalla sezione Avere.
3. Riporta in ogni mastrino gli importi dei movimenti del conto ricavandoli dal libro giornale, un movimento per riga.
4. Accanto a ogni movimento, nella **cella rosa** (colonna A per i mastrini di sinistra, colonna G per quelli di destra), indica la **variazione** corrispondente (VFA, VFP, VEN, VEP).
5. Sotto i movimenti calcola con **SOMMA** il totale Dare e il totale Avere.
6. Nella riga sotto i totali, in una **cella unita** sotto le colonne DARE e AVERE, calcola con una formula (sottrazione) il **saldo** del conto, indicando se è saldo Dare, saldo Avere o conto spento.

> **Al termine consegna il file su Classroom.**
