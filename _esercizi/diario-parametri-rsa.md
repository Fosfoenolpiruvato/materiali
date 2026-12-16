---
titolo: "RSA: diario settimanale dei parametri di un ospite"
sezione: TIC
sottosezione: Esercizi
tipo: Esercizio
argomento: Fogli di calcolo
strumento: Excel o Google Fogli
data: 2026-12-16
ordine: 19
---

Ricopia la tabella dell'immagine in un nuovo foglio di calcolo, **nelle stesse righe e colonne** (le lettere e i numeri ai bordi dell'immagine ti indicano le celle), con la stessa formattazione. Poi completala svolgendo la consegna: tutti i risultati vanno ottenuti con le **formule**, usando i riferimenti alle celle.

## Situazione

In una RSA (residenza sanitaria assistenziale) gli operatori rilevano ogni mattina i parametri vitali degli ospiti e annotano quanto hanno mangiato a pranzo. I dati di una settimana del signor Bruno Fontana sono nella parte **Rilevazioni**: ogni colonna è un giorno.

Nella parte **Controlli** il foglio deve dire da solo, giorno per giorno, se c'è qualcosa che non va, confrontando i dati con i **valori di riferimento** (celle da `K3` a `K9`):

- **Febbre:** "Sì" se la temperatura arriva almeno al valore indicato, altrimenti "No";
- **Pressione:** "Nella norma" solo se la massima **e** la minima sono entrambe dentro i loro limiti (non meno di "almeno", non più di "non oltre"), altrimenti "Fuori norma";
- **Saturazione:** "Buona" se arriva almeno al valore indicato, altrimenti "Bassa";
- **Mangia poco:** "Sì" se il pasto consumato è meno del valore indicato, altrimenti "No";
- **Avvisare l'infermiere:** "Sì" solo nei giorni in cui l'ospite ha **contemporaneamente** la febbre e la saturazione bassa, altrimenti "No".

I valori di riferimento sono semplificati per l'esercizio.

## Tabella da ricopiare

[![Tabella di partenza dell'esercizio](../../assets/img/seconde/diario-parametri-rsa.png)](../../assets/img/seconde/diario-parametri-rsa.png)

*Su telefono scorri l'immagine verso destra; tocca o clicca per aprirla a schermo intero.*

## Consegna

Crea la tabella con gli **stessi bordi** dell'immagine. Il titolo deve stare in un'**unica cella**, ottenuta unendo le celle da `A1` a `H1`, con il testo centrato; unisci allo stesso modo le celle `J2` e `K2`.

Completa la parte **Controlli** (righe da 11 a 15) seguendo le regole della situazione.

Attenzione: questa volta i giorni sono nelle **colonne**. Scrivi ogni formula **solo nella colonna del lunedì** (colonna `B`) e copiala **verso destra** trascinandola fino alla domenica: i risultati devono essere corretti in tutti i giorni.

Applica la **formattazione condizionale**:

- nella riga della temperatura, sfondo arancione chiaro per i valori da 37,5 in su;
- nelle righe da 11 a 14, sfondo giallo per le celle che segnalano un problema ("Sì", "Fuori norma", "Bassa");
- nella riga "Avvisare l'infermiere", sfondo rosso e testo bianco in grassetto per le celle "Sì".

Prova infine a cambiare alcuni valori di riferimento (per esempio porta la febbre a 37 °C o la saturazione minima a 96%): i controlli devono aggiornarsi da soli.

Rispondi poi, sotto la tabella, a queste domande:

1. In quale giorno bisognava avvisare l'infermiere?
2. In quali giorni la pressione era fuori norma, e quale dei due valori era fuori dai limiti?
3. Venerdì la temperatura era 37,5 °C: il foglio segnala la febbre? Perché?
