# Pacchetti di lezioni

Ogni file `.json` qui è un pacchetto da mandare e aprire nell'app: Profilo → Lezioni → Aggiungi.

Formato:

```json
{
  "formato": "pillole-lezioni",
  "versione": 1,
  "argomenti": { "spa": { "n": "Spazio", "c": "#2c3f8f", "d": "Descrizione breve" } },
  "lezioni": [
    { "id": "spa1", "t": "spa", "ti": "Titolo", "s": "Sottotitolo",
      "c": ["scheda 1", "scheda 2", "scheda 3", "scheda 4"],
      "k": "Da ricordare",
      "q": [["Domanda", ["risposta A", "risposta B", "risposta C"], 1, "Spiegazione"]] }
  ]
}
```

- `id` unico (lettere, cifre, `-`, `_`): reimportare lo stesso id aggiorna la lezione.
- `t` è un argomento di base (psi, sto, sci, fin, fil, com) oppure uno definito in `argomenti`.
- Nelle domande il numero è la posizione della risposta giusta, contando da 0.

Pacchetti:
- `spazio.json`: argomento Spazio, 4 lezioni
- `animali-e-scienza.json`: argomento Animali (5 lezioni) + 3 lezioni di Scienza
- `biologia.json`: argomento Biologia, 5 lezioni
- `cleopatra.json`: 4 lezioni di Storia sulla vita di Cleopatra
