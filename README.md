# Fragranza

Prototipo web statico in italiano per esplorare profumi in base all’umore desiderato,
all’occasione, alle note e agli ingredienti.

## Avvio

Non servono installazioni o account. Da questa cartella esegui:

```sh
npm start
```

Poi apri `http://localhost:4173` (in Codespaces, inoltra la porta 4173 dal pannello “Ports”).
In alternativa puoi aprire `index.html` direttamente in un browser.

## Installazione sul telefono

Dopo la pubblicazione su GitHub Pages, apri il link HTTPS dal telefono:

- **Android/Chrome:** menu del browser → “Installa app” o “Aggiungi a schermata Home”.
- **iPhone/Safari:** Condividi → “Aggiungi alla schermata Home”.

La prima apertura richiede una connessione; dopo il caricamento iniziale la pagina e le sue
risorse statiche sono disponibili anche offline. I dati della collezione restano sul singolo
dispositivo e non vengono sincronizzati.

## Cosa puoi provare

- Selezionare un’atmosfera e un’occasione per ordinare i suggerimenti.
- Cercare note, ingredienti, nomi e famiglie olfattive.
- Escludere ingredienti dichiarati, indicando più termini separati da virgola o punto e virgola.
- Aprire la scheda di un profumo e consultare note, ingredienti demo e occasioni suggerite.
- Salvare un profumo come “Ce l’ho” o “Da provare”; la collezione resta nel `localStorage` del browser.
- Filtrare la collezione per stato.

## Limiti intenzionali della demo

Il catalogo è inventato e serve solo a provare l’interfaccia. Ingredienti, note, abbinamenti
con emozioni e occasioni non descrivono prodotti reali né costituiscono indicazioni mediche.
Le esclusioni confrontano solo i dati dimostrativi presenti nel catalogo: non certificano
l’assenza di allergeni. Per prodotti reali, controlla sempre l’etichetta e chiedi consiglio
a un professionista qualificato in caso di allergie o sensibilità.

La collezione è conservata solo nel browser e non è sincronizzata tra dispositivi.
