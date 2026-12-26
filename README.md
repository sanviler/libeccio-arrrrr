# Libeccio - Arrrrr!!

Gioco originale di pirati e congiure nei Caraibi del 1560, con duelli di spada, inseguimenti a vela e tesori sepolti.

**Gioca:** https://sanviler.github.io/libeccio-arrrrr/ (si può aggiungere alla schermata Home e funziona senza rete)  
**Senza internet:** scaricare [Arrrrr.html](https://sanviler.github.io/libeccio-arrrrr/Arrrrr.html) e aprirlo con un browser su PC.

## Sorgenti
| Percorso | Contenuto |
|---|---|
| `gioco.json`, `testi.js`, `mondo.js` | nomi, testi, città, campagna |
| `a_` ... `o_*.js` | coste, disegni, vela, lanterne, mercato, musica, morale, duello, scavo |
| `font/` | Pirata One |
| `stile.css`, `icone/` | aspetto |
| `prove/` | prove automatiche del gioco |
| `motore/` | copia numerata di Libeccio Engine. Non si modifica qui: `python3 motore/build.py` avvisa se è stata cambiata |
| `docs/` | il sito, prodotto dalla costruzione |

Costruire: `python3 motore/build.py` (basta Python 3). Istruzioni complete in `motore/GUIDA.md`.

## Materiali di altri
Coste: Natural Earth (pubblico dominio). Font Bodoni Moda e Barlow, licenza SIL OFL (`motore/fonts/`). Font Pirata One, licenza SIL OFL (`font/`).
