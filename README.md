# Pillole

App web di microlearning quotidiano: brevi lezioni a schede, quiz, serie di giorni, ripasso a intervalli.
Si usa da Safari o Chrome e si aggiunge alla schermata Home come un'app; funziona anche offline.

## Aggiungere lezioni nuove
1. Mettere il pacchetto `.json` in `lezioni/` (formato descritto in `lezioni/LEGGIMI.md`).
2. Aggiungerlo a `lezioni/indice.json` con `f` (file), `n` (nome), `d` (descrizione) e `ids` (gli id delle lezioni).

All'apertura successiva l'app mostra «Nuove lezioni disponibili» e le aggiunge con un tocco.

La pagina `index.html` è la stessa di `pillole/index.html` nel repository giochi-volo.
